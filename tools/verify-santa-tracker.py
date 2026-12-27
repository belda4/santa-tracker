#!/usr/bin/env python3
"""Controlli leggeri Santa Tracker, da eseguire prima di ogni push.

Dalla radice della repository:
    python3 tools/verify-santa-tracker.py
Esce con codice 1 e stampa cosa non va, oppure 0 con "TUTTO OK".
Niente GitHub Actions: solo questo script, in locale o da Antigravity.
Controlla: filo globale 25h in tutti gli entrypoint lingua, assenza di
Google Analytics e GeoIP nelle pagine, parita' pagine tra lingue,
manifest inglese, foto di condivisione locali (niente santatracker.google.com
in og:image/twitter:image, niente twitter:site @google).
"""
import pathlib, re, sys

ROOT = pathlib.Path.cwd()
problems = []

entrypoints = sorted((ROOT / "static/app").glob("entrypoint_*.js"))
if len(entrypoints) != 46:
    problems.append(f"entrypoint lingua: {len(entrypoints)}, attesi 46")
for p in entrypoints:
    t = p.read_text(encoding="utf-8", errors="ignore")
    if "eveStart" not in t or "0.4925" in t:
        problems.append(f"{p.name}: filo globale 25h assente o vecchia formula presente")

dirs = [ROOT, ROOT / "en"] + sorted(
    p for p in (ROOT / "intl").iterdir() if p.is_dir()) if (ROOT / "intl").is_dir() else [ROOT, ROOT / "en"]
counts = {}
for d in dirs:
    pages = sorted(d.glob("*.html"))
    counts["radice" if d == ROOT else d.name] = len(pages)
    for page in pages:
        t = page.read_text(encoding="utf-8", errors="ignore")
        if "googletagmanager" in t or "G-S9MKN6FWD0" in t:
            problems.append(f"{page.relative_to(ROOT)}: Google Analytics presente")
        if "santa-api.appspot.com/info" in t:
            problems.append(f"{page.relative_to(ROOT)}: GeoIP presente")
        if re.search(r'(og:image|twitter:image)[^>]*santatracker\.google\.com', t) or \
           re.search(r'santatracker\.google\.com[^>]*"(?:[^>]*)(og:image|twitter:image)', t):
            problems.append(f"{page.relative_to(ROOT)}: foto condivisione ancora su Google")
        if 'content="@google" name="twitter:site"' in t:
            problems.append(f"{page.relative_to(ROOT)}: twitter:site @google presente")
base = counts.get("radice", 0)
for name, n in counts.items():
    if abs(n - base) > 1:
        problems.append(f"parita' pagine: {name} ha {n} pagine, radice {base}")

en_manifest = ROOT / "en" / "manifest.json"
if not en_manifest.is_file():
    problems.append("en/manifest.json mancante")
else:
    import json
    try:
        m = json.loads(en_manifest.read_text(encoding="utf-8"))
        if "Babbo" in m.get("name", ""):
            problems.append("en/manifest.json: nome ancora italiano")
    except Exception as e:
        problems.append(f"en/manifest.json non valido: {e}")
for page in sorted((ROOT / "en").glob("*.html")):
    if 'href="../manifest.json" rel="manifest"' in page.read_text(encoding="utf-8", errors="ignore"):
        problems.append(f"en/{page.name}: usa ancora il manifest italiano")
        break

if problems:
    print(f"PROBLEMI ({len(problems)}):")
    for p in problems[:50]:
        print(" -", p)
    if len(problems) > 50:
        print(f" ... e altri {len(problems) - 50}")
    sys.exit(1)
print(f"TUTTO OK: {len(entrypoints)} entrypoint col filo globale, "
      f"{sum(counts.values())} pagine in {len(counts)} lingue, "
      "niente Analytics/GeoIP, manifest inglese e foto locali a posto.")
