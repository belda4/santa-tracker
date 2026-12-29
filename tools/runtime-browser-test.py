#!/usr/bin/env python3
"""Offline Chromium smoke tests for the published Santa Tracker build.

Install Playwright and its Chromium browser first. No live analytics, Maps
API, Firebase, or other third-party requests are sent during the test.
"""
import contextlib
import functools
import json
import os
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PREFIX = '/santa-tracker/'


class SiteHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        path = urlsplit(path).path
        if not path.startswith(PREFIX):
            return str(ROOT / '.nonexistent-test-path')
        return super().translate_path('/' + path[len(PREFIX):])

    def log_message(self, *_):
        pass


@contextlib.contextmanager
def local_site():
    handler = functools.partial(SiteHandler, directory=str(ROOT))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield f'http://127.0.0.1:{server.server_port}{PREFIX}'
        finally:
            server.shutdown()
            thread.join()


BLOCK_STORAGE_WRITES = '''
(() => {
  if (!['http:', 'https:'].includes(location.protocol)) return;
  let real;
  try { real = window.localStorage; } catch (_) { return; }
  function deny() { throw new DOMException('Storage writes blocked', 'QuotaExceededError'); }
  const blocked = new Proxy(real, {
    get(target, property) {
      if (['setItem', 'removeItem', 'clear'].includes(property)) return deny;
      const value = Reflect.get(target, property, target);
      return typeof value === 'function' ? value.bind(target) : value;
    },
    set: deny,
    deleteProperty: deny
  });
  Object.defineProperty(window, 'localStorage', { configurable: true, get: () => blocked });
})();
'''

BLOCK_WEBGL = '''
(() => {
  const getContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function(type, ...args) {
    return /webgl/i.test(type) ? null : getContext.call(this, type, ...args);
  };
})();
'''


def wait_for_scene(page, name):
    # The games are loaded in iframes, not on the top-level page.
    deadline = time.monotonic() + 45
    while True:
        frame = next((f for f in page.frames if f'/scenes/{name}/' in f.url), None)
        if frame:
            break
        if time.monotonic() >= deadline:
            raise AssertionError(f'No navigated scene iframe for {name}')
        page.wait_for_timeout(100)
    frame.wait_for_load_state('domcontentloaded', timeout=45_000)
    page.locator('body.loaded').wait_for(timeout=45_000)
    return frame


def run_case(browser, base_url, name, path, scene, injection=None, message=None):
    context = browser.new_context(viewport={'width': 1000, 'height': 750}, locale='it-IT', service_workers='block')
    origin = urlsplit(base_url).netloc

    def route(request_route):
        if urlsplit(request_route.request.url).netloc == origin:
            request_route.continue_()
        else:
            request_route.abort()

    try:
        context.route('**/*', route)
        if injection:
            context.add_init_script(injection)
        errors = []
        page = context.new_page()
        page.on('pageerror', lambda error: errors.append(str(error)))
        response = page.goto(base_url + path, wait_until='domcontentloaded', timeout=45_000)
        assert response is not None and response.ok, f'{name}: page request failed'
        try:
            frame = wait_for_scene(page, scene)
        except Exception as error:
            raise AssertionError(f'{name}: scene did not load; frames={[f.url for f in page.frames]}; errors={errors}') from error
        if message:
            alert = frame.get_by_role('alert').filter(has_text=message)
            alert.wait_for(state='visible', timeout=45_000)
        assert not errors, f'{name}: JavaScript errors: {errors}'
        print(f'PASS {name}', flush=True)
    finally:
        context.close()


BLOCK_LANGUAGE_STORAGE = """
(() => {
  for (const key of ['localStorage', 'sessionStorage']) {
    Object.defineProperty(window, key, {
      configurable: true, get() { throw new DOMException('Denied', 'SecurityError'); }
    });
  }
})();
"""


def language_case(browser, base_url, name, locale, path, expected, lang,
                  languages=None, saved=None, injection=None, manual=None, standalone=False):
    context = browser.new_context(locale=locale, service_workers='block')
    origin = urlsplit(base_url).netloc

    # Exercise the actual HTML and loader for routing, without loading every
    # game asset. The separate scene tests below exercise real entrypoints.
    def route(request_route):
        url = urlsplit(request_route.request.url)
        if url.netloc != origin:
            request_route.abort()
        elif '/static/app/entrypoint_' in url.path and url.path.endswith('.js'):
            request_route.fulfill(status=200, content_type='application/javascript', body='')
        elif request_route.request.resource_type == 'document' or url.path.endswith('/loader.js'):
            request_route.continue_()
        else:
            request_route.abort()

    try:
        context.route('**/*', route)
        if languages is not None:
            context.add_init_script(
                f"Object.defineProperty(navigator, 'languages', {{get: () => {json.dumps(languages)}}})")
        if standalone:
            context.add_init_script("Object.defineProperty(navigator, 'standalone', {get: () => true})")
        if saved:
            key = 'santa-standalone-language' if standalone else 'santa-tracker-language'
            context.add_init_script(f"localStorage.setItem({json.dumps(key)}, {json.dumps(saved)})")
        if injection:
            context.add_init_script(injection)
        page = context.new_page()
        errors = []
        navigations = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('framenavigated', lambda frame: navigations.append(frame.url) if frame == page.main_frame else None)

        def assert_landing(target, expected_lang):
            page.wait_for_url(base_url + target, wait_until='domcontentloaded', timeout=20_000)
            page.wait_for_function("typeof window.santaConfig?.changeLanguage === 'function'")
            assert page.locator('html').get_attribute('lang') == expected_lang, (name, page.url)
            assert page.url == base_url + target, (name, page.url)
            assert not errors, (name, errors)

        page.goto(base_url + path, wait_until='commit')
        assert_landing(expected, lang)
        assert len(navigations) <= 2, (name, navigations)
        if manual:
            selected, target, root_target = manual
            page.evaluate('(lang) => window.santaConfig.changeLanguage(lang)', selected)
            assert_landing(target, selected)
            if root_target is not None:
                page.goto(base_url, wait_until='commit')
                assert_landing(root_target, selected)
        print(f'PASS {name}', flush=True)
    finally:
        context.close()


def language_cases(browser, base_url):
    cases = [
        ('Italian browser', 'it-IT', '', '', 'it', {}),
        ('Canadian French browser', 'fr-CA', '?utm_source=story#play', 'intl/fr-CA/?utm_source=story#play', 'fr-CA', {}),
        ('Regional English browser', 'en-GB', 'index.html', 'intl/en-GB/', 'en-GB', {}),
        ('Latin American Spanish browser', 'es-MX', '', 'intl/es-419/', 'es-419', {}),
        ('Traditional Chinese browser', 'zh-Hant-TW', '', 'intl/zh-TW/', 'zh-TW', {}),
        ('Second browser preference', 'ar', '', 'intl/fr/', 'fr', {'languages': ['ar', 'fr-FR']}),
        ('Unsupported browser language', 'ar', '', 'en/', 'en', {'languages': ['ar', 'fa']}),
        ('Explicit English link', 'it-IT', 'en/', 'en/', 'en', {}),
        ('Explicit Italian link', 'fr-FR', '?lang=it', '?lang=it', 'it', {}),
        ('Explicit Italian game link', 'en-US', 'gumball.html', 'gumball.html', 'it', {}),
        ('Invalid saved preference', 'fr-FR', '', 'intl/fr/', 'fr', {'saved': 'zz-ZZ'}),
        ('Manual language is remembered', 'fr-FR', '', 'intl/fr/', 'fr', {'manual': ('it', '', '')}),
        ('Stored choice beats browser', 'it-IT', '', 'intl/de/', 'de', {'saved': 'de'}),
        ('Storage write-blocked choice', 'fr-FR', '', 'intl/fr/', 'fr', {
            'injection': BLOCK_STORAGE_WRITES, 'manual': ('it', '', '')}),
        ('Storage completely blocked', 'fr-FR', '', 'intl/fr/', 'fr', {
            'injection': BLOCK_LANGUAGE_STORAGE, 'manual': ('it', '?lang=it', None)}),
        ('Installed app language', 'it-IT', '?utm_source=web_app_manifest', 'intl/de/?utm_source=web_app_manifest', 'de', {
            'saved': 'de', 'standalone': True}),
        ('Invalid installed language', 'it-IT', '?utm_source=web_app_manifest', '?utm_source=web_app_manifest', 'it', {
            'saved': 'zz-ZZ', 'standalone': True}),
    ]
    for name, locale, path, expected, lang, kwargs in cases:
        language_case(browser, base_url, name, locale, path, expected, lang, **kwargs)


def main():
    with local_site() as base_url, sync_playwright() as playwright:
        executable = os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE')
        options = {'headless': True, 'args': ['--mute-audio']}
        if executable:
            options['executable_path'] = executable
        browser = playwright.chromium.launch(**options)
        try:
            language_cases(browser, base_url)
            run_case(browser, base_url, 'Village with blocked storage writes', 'index.html', 'modvil', BLOCK_STORAGE_WRITES)
            run_case(browser, base_url, 'Gumball with malformed query', 'gumball.html?x=%', 'gumball')
            run_case(browser, base_url, 'Snowbox without WebGL (IT)', 'snowbox.html', 'snowbox', BLOCK_WEBGL, 'Questo gioco ha bisogno di WebGL')
            run_case(browser, base_url, 'Snowbox without WebGL (EN)', 'en/snowbox.html', 'snowbox', BLOCK_WEBGL, 'This game needs WebGL')
        finally:
            browser.close()


if __name__ == '__main__':
    main()
