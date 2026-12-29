#!/usr/bin/env python3
"""Controlli di Santa Tracker, da eseguire prima di ogni push.

Richiede Python e Node.js. Può partire da qualsiasi directory.
"""
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import shutil
import subprocess
import sys
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "static/app"
SITE = "/santa-tracker/"
problems = []

def check_asset(owner, url):
    if not url or url.startswith("#") or url.startswith("data:"):
        return
    parsed = urlsplit(url)
    if parsed.netloc or parsed.scheme or not parsed.path:
        return
    name = unquote(parsed.path)
    if name.startswith(SITE):
        path = ROOT / name.removeprefix(SITE)
    elif name.startswith("/"):
        problems.append(f"{owner.relative_to(ROOT)}: percorso fuori dal sito: {url}")
        return
    else:
        path = owner.parent / name
    if not path.is_file() and not (path / "index.html").is_file():
        problems.append(f"{owner.relative_to(ROOT)}: risorsa mancante: {url}")


class Assets(HTMLParser):
    def __init__(self, owner):
        super().__init__()
        self.owner = owner

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        for name in ("src", "poster"):
            if name in attrs:
                check_asset(self.owner, attrs[name])
        if tag == "link" and set(attrs.get("rel", "").split()) & {
            "stylesheet", "manifest", "icon", "apple-touch-icon", "preload", "modulepreload"
        }:
            check_asset(self.owner, attrs.get("href"))
        if tag == "meta" and attrs.get("http-equiv", "").lower() == "refresh":
            match = re.search(r";\s*url=(.*)", attrs.get("content", ""), re.I)
            if match:
                check_asset(self.owner, match[1].strip())


entrypoints = sorted(APP.glob("entrypoint_*.js"))
if len(entrypoints) != 46:
    problems.append(f"entrypoint lingua: {len(entrypoints)}, attesi 46")
for p in entrypoints:
    t = p.read_text(encoding="utf-8", errors="ignore")
    if "  trackerOffset: null," not in t or "adjustSanta(ratio);" in t:
        problems.append(f"{p.name}: l'entrypoint imposta ancora un offset fisso")
    locale = p.stem.removeprefix("entrypoint_")
    scene = ROOT / "static/app/scenes/modvil" / f"0_{locale}.js"
    scene_text = scene.read_text(encoding="utf-8") if scene.is_file() else ""
    if not all(marker in scene_text for marker in (
        "countdownTo + trackerElapsed(now)", "trackerWaitUntilTakeoff(Date.now())"
    )):
        problems.append(f"{scene.relative_to(ROOT)}: orologio condiviso non utilizzato")
    if "iosTiltPermissionHandled" in t or "requestTiltPermission" not in t:
        problems.append(f"{p.name}: gestione permesso di inclinazione incompleta")
if not (ROOT / "static/app/tracker-clock.js").is_file():
    problems.append("static/app/tracker-clock.js mancante")

runtime_fixes = {
    "static/app/_43929e88.js": (
        "writes are blocked",
        "const memory = new Map()",
        "new Proxy({}, {",
    ),
    "static/app/_7108bf0d.js": (
        "function safeDecodeURIComponent(value)",
        "part.indexOf('=')",
    ),
    "static/app/scenes/snowbox/0.js": (
        "showWebGLFallback()",
        "if (!this.buildRender())",
        "if (!this.renderer) return;",
    ),
}
for relative_path, markers in runtime_fixes.items():
    path = ROOT / relative_path
    text = path.read_text(encoding="utf-8", errors="ignore") if path.is_file() else ""
    if not all(marker in text for marker in markers):
        problems.append(f"{relative_path}: correzione runtime mancante")

dirs = [ROOT, ROOT / "en"] + sorted(
    p for p in (ROOT / "intl").iterdir() if p.is_dir()) if (ROOT / "intl").is_dir() else [ROOT, ROOT / "en"]
locales = {"it", *(d.name for d in dirs[1:])}
if locales != {entrypoint.stem.removeprefix("entrypoint_") for entrypoint in entrypoints}:
    problems.append("Le directory delle lingue non corrispondono agli entrypoint")

loader = (ROOT / "loader.js").read_text(encoding="utf-8")
supported = re.search(r"const supportedLanguages = '([^']+)'\.split\(' '\)", loader)
if not supported or set(supported[1].split()) != locales or len(supported[1].split()) != len(locales):
    problems.append("Le lingue riconosciute dal browser non corrispondono alle directory")

pages_by_locale = {}
analytics = re.compile(r"googletagmanager|google-analytics\.com|G-S9MKN6FWD0", re.I)
remote_fonts = re.compile(r"fonts\.(?:googleapis|gstatic)\.com", re.I)
retired_pages = {"dashboard.html", "demoscene.html", "routedev.html", "speedsketch.html"}
for d in dirs:
    pages = sorted(d.glob("*.html"))
    pages_by_locale[d] = {page.name for page in pages}
    manifest_path = d / "manifest.json"
    try:
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        if manifest.get("scope") != SITE or manifest.get("related_applications"):
            problems.append(f"{manifest_path.relative_to(ROOT)}: scope o app associate errati")
        if d in {ROOT / "en", ROOT / "intl/en"} and "Babbo" in manifest.get("name", ""):
            problems.append(f"{manifest_path.relative_to(ROOT)}: nome ancora italiano")
        check_asset(manifest_path, manifest["start_url"])
        for icon in manifest["icons"]:
            check_asset(manifest_path, icon["src"])
    except (OSError, ValueError, KeyError) as err:
        problems.append(f"{manifest_path.relative_to(ROOT)}: {err}")
    for page in pages:
        t = page.read_text(encoding="utf-8", errors="ignore")
        if analytics.search(t):
            problems.append(f"{page.relative_to(ROOT)}: Google Analytics presente")
        if page.name in retired_pages and '<meta name="robots" content="noindex">' not in t:
            problems.append(f"{page.relative_to(ROOT)}: pagina ritirata indicizzabile")
        if d in {ROOT / "en", ROOT / "intl/en"} and 'href="./manifest.json" rel="manifest"' not in t:
            if 'rel="manifest"' in t:
                problems.append(f"{page.relative_to(ROOT)}: manifest della lingua errato")
        if "santa-api.appspot.com/info" in t:
            problems.append(f"{page.relative_to(ROOT)}: GeoIP presente")
        if re.search(r'(og:image|twitter:image)[^>]*santatracker\.google\.com', t) or \
           re.search(r'santatracker\.google\.com[^>]*"(?:[^>]*)(og:image|twitter:image)', t):
            problems.append(f"{page.relative_to(ROOT)}: foto condivisione ancora su Google")
        if 'content="@google" name="twitter:site"' in t:
            problems.append(f"{page.relative_to(ROOT)}: twitter:site @google presente")
        if page.name == "cast.html":
            icon = re.search(r'src="([^"]*images/icon-512\.png)"', t)
            if not icon or not (page.parent / icon[1]).is_file():
                problems.append(f"{page.relative_to(ROOT)}: icona di caricamento mancante")
for directory, pages in pages_by_locale.items():
    missing = sorted(pages_by_locale[ROOT] - pages)
    extra = sorted(pages - pages_by_locale[ROOT])
    if missing or extra:
        problems.append(f"{directory.relative_to(ROOT)}: pagine mancanti {missing}; in più {extra}")

for page in sorted(ROOT.rglob("*.html")):
    text = page.read_text(encoding="utf-8")
    Assets(page).feed(text)
    if page.parent not in pages_by_locale and analytics.search(text):
        problems.append(f"{page.relative_to(ROOT)}: Google Analytics presente")
    if remote_fonts.search(text):
        problems.append(f"{page.relative_to(ROOT)}: font remoti presenti")
    if page.is_relative_to(APP / "scenes") and page.stem.startswith("index_"):
        # Scene HTML assembles its module name in a small inline loader.
        lang = page.stem.removeprefix("index_")
        if "var all = [true]" in text:
            check_asset(page, f"0_{lang}.js")
        elif "var all = [false]" in text:
            check_asset(page, "0.js")

module_paths = re.compile(
    r"""(?:\bfrom\s*|\bimport\s*(?:\(\s*)?)['"](\.{1,2}/[^'"\s]+)['"]"""
)
css_urls = re.compile(r"""url\(['"]?([^)'"\s]+)['"]?\)""")
for stylesheet in sorted(APP.rglob("*.css")):
    for url in css_urls.findall(stylesheet.read_text(encoding="utf-8")):
        check_asset(stylesheet, url)

scripts = sorted([*ROOT.glob("*.js"), *APP.rglob("*.js"), *ROOT.glob("tools/*.mjs")])
for script in scripts:
    text = script.read_text(encoding="utf-8")
    if analytics.search(text) or "handwriting.googleapis.com" in text:
        problems.append(f"{script.relative_to(ROOT)}: Analytics o riconoscimento disegni presente")
    if remote_fonts.search(text):
        problems.append(f"{script.relative_to(ROOT)}: font remoti presenti")
    for url in set(module_paths.findall(text)):
        check_asset(script, url)

node = shutil.which("node")
if node:
    def check_syntax(script):
        return subprocess.run([node, "--check", str(script)], capture_output=True, text=True)

    with ThreadPoolExecutor(max_workers=8) as pool:
        for script, result in zip(scripts, pool.map(check_syntax, scripts)):
            if result.returncode:
                error = next((line for line in result.stderr.splitlines() if "Error:" in line), result.stderr)
                problems.append(f"{script.relative_to(ROOT)}: {error}")
else:
    problems.append("Node.js mancante: impossibile controllare la sintassi")

if problems:
    print(f"PROBLEMI ({len(problems)}):")
    for p in problems[:50]:
        print(" -", p)
    if len(problems) > 50:
        print(f" ... e altri {len(problems) - 50}")
    sys.exit(1)
print(f"TUTTO OK: {len(entrypoints)} lingue con orologio condiviso, "
      f"{sum(map(len, pages_by_locale.values()))} pagine in {len(pages_by_locale)} directory, "
      f"{len(scripts)} script controllati; risorse locali e manifest a posto.")
