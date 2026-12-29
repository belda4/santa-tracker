#!/usr/bin/env python3
"""Offline Chromium smoke tests for the published Santa Tracker build.

Install Playwright and its Chromium browser first. No live analytics, Maps
API, Firebase, or other third-party requests are sent during the test.
"""
import contextlib
import functools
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


def main():
    with local_site() as base_url, sync_playwright() as playwright:
        executable = os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE')
        options = {'headless': True, 'args': ['--mute-audio']}
        if executable:
            options['executable_path'] = executable
        browser = playwright.chromium.launch(**options)
        try:
            run_case(browser, base_url, 'Village with blocked storage writes', 'index.html', 'modvil', BLOCK_STORAGE_WRITES)
            run_case(browser, base_url, 'Gumball with malformed query', 'gumball.html?x=%', 'gumball')
            run_case(browser, base_url, 'Snowbox without WebGL (IT)', 'snowbox.html', 'snowbox', BLOCK_WEBGL, 'Questo gioco ha bisogno di WebGL')
            run_case(browser, base_url, 'Snowbox without WebGL (EN)', 'en/snowbox.html', 'snowbox', BLOCK_WEBGL, 'This game needs WebGL')
        finally:
            browser.close()


if __name__ == '__main__':
    main()
