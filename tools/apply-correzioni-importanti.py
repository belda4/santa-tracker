#!/usr/bin/env python3
"""Correzioni importanti Santa Tracker (preparate 2026-12-27, HEAD 17269cb).

Da eseguire dalla radice di una copia fresca della repository:
    python3 tools/apply-correzioni-importanti.py

Fa tre cose, in modo idempotente (seconda esecuzione = zero cambi):
1. Foto di condivisione: og:image/twitter:image che puntano a
   santatracker.google.com vengono ripuntate alle copie locali gia'
   presenti in images/ (URL assoluti belda4.github.io/santa-tracker/...),
   solo se il file locale esiste davvero; twitter:site @google rimosso.
   Le immagini gia' locali non vengono toccate.
2. Manifest inglese: crea en/manifest.json se manca e fa usare alle
   pagine en/ ./manifest.json invece di ../manifest.json (italiano).
3. Tracker: rende esplicito il riallineamento annuale del filo globale
   25h nei 46 entrypoint (commento + anno UTC coerente). Comportamento:
   partenza esatta 24 dicembre 10:00 UTC, attesa al Polo Nord dalle
   00:00 UTC del 24, viaggio reale fino al 25 dicembre 11:00 UTC;
   fuori finestra ciclo continuo di 25 ore. Un ciclo continuo di 25h
   non puo' riallinearsi da solo ogni anno: il riallineamento avviene
   dichiaratamente alle 00:00 UTC del 24 dicembre, quando la posizione
   torna a 0 (attesa partenza). Nessuna scritta aggiunta nell'interfaccia.

Se un blocco atteso non corrisponde, si ferma segnalando il file senza
modificare quel file. Stampa conteggi finali.
"""
import pathlib, re, sys

ROOT = pathlib.Path.cwd()
if (ROOT / "static/app/tracker-clock.js").is_file():
    sys.exit("Migrazione storica gia' superata dall'orologio condiviso del tracker.")
BASE = "https://belda4.github.io/santa-tracker"
GOOGLE_OG = re.compile(r"https://santatracker\.google\.com/(images/og(?:/[\w.-]+)?\.png)")

def page_dirs():
    dirs = [ROOT, ROOT / "en"]
    intl = ROOT / "intl"
    if intl.is_dir():
        dirs += sorted(p for p in intl.iterdir() if p.is_dir())
    return [d for d in dirs if d.is_dir()]

changed = {"og": 0, "manifest_link": 0, "entrypoint": 0}
skipped_missing_image = set()

# --- 1+2: pagine HTML radice / en / intl/* ---
for d in page_dirs():
    for page in sorted(d.glob("*.html")):
        text = page.read_text(encoding="utf-8", errors="ignore")
        orig = text
        def repl(m):
            rel = m.group(1)
            if (ROOT / rel).is_file():
                return f"{BASE}/{rel}"
            skipped_missing_image.add(rel)
            return m.group(0)
        text = GOOGLE_OG.sub(repl, text)
        text = text.replace('<meta content="@google" name="twitter:site">', "")
        if d == ROOT / "en":
            text = text.replace('href="../manifest.json" rel="manifest"',
                                'href="./manifest.json" rel="manifest"')
            if text != orig and 'href="./manifest.json" rel="manifest"' in text:
                changed["manifest_link"] += 1
        if text != orig:
            page.write_text(text, encoding="utf-8")
            if GOOGLE_OG.search(orig) or "@google" in orig:
                changed["og"] += 1

# --- 2b: en/manifest.json ---
en_manifest = ROOT / "en" / "manifest.json"
if not en_manifest.exists():
    en_manifest.write_text(
        '{"name":"Google Santa Tracker","short_name":"Santa Tracker",'
        '"start_url":"./?utm_source=web_app_manifest&utm_medium=web_app_manifest",'
        '"scope":"./","display":"standalone","orientation":"any",'
        '"theme_color":"#416d98","background_color":"#3ec4f0",'
        '"icons":[{"src":"../images/favicon-32.png","sizes":"32x32","type":"image/png"},'
        '{"src":"../images/icon-192.png","sizes":"192x192","type":"image/png","purpose":"maskable any"},'
        '{"src":"../images/icon-256.png","sizes":"256x256","type":"image/png","purpose":"maskable any"},'
        '{"src":"../images/icon-512.png","sizes":"512x512","type":"image/png","purpose":"maskable any"}],'
        '"related_applications":[{"platform":"web"},'
        '{"platform":"play","url":"https://play.google.com/store/apps/details?id=com.google.android.apps.santatracker"}]}\n',
        encoding="utf-8")
    print("en/manifest.json creato")
else:
    print("en/manifest.json gia' presente, salto")

# --- 3: tracker riallineamento annuale esplicito, 46 entrypoint ---
OLD = """        const nowMs = Date.now();
        const year = new Date(nowMs).getFullYear();"""
NEW = """        const nowMs = Date.now();
        // Filo globale 25h, riferimento unico UTC per tutti i visitatori.
        // Riallineamento annuale esplicito: un ciclo continuo di 25 ore
        // non torna in fase da solo ogni anno, quindi alle 00:00 UTC del
        // 24 dicembre la posizione si riallinea a 0 (attesa al Polo Nord),
        // partenza esatta 10:00 UTC, viaggio reale fino alle 11:00 UTC
        // del 25 dicembre; fuori da questa finestra il ciclo di 25 ore
        // continua senza interruzioni.
        const year = new Date(nowMs).getUTCFullYear();"""
entrypoints = sorted((ROOT / "static/app").glob("entrypoint_*.js"))
if not entrypoints:
    sys.exit("nessun entrypoint in static/app: sei nella radice della repository?")
plan = []
for p in entrypoints:
    text = p.read_text(encoding="utf-8", errors="ignore")
    if NEW in text:
        plan.append((p, text, "gia' a posto"))
    elif text.count(OLD) == 1 and "eveStart" in text and "0.4925" not in text:
        plan.append((p, text, "da correggere"))
    else:
        sys.exit(f"{p.name}: blocco filo globale non riconosciuto, NON modifico nulla")
for p, text, state in plan:
    if state == "da correggere":
        p.write_text(text.replace(OLD, NEW, 1), encoding="utf-8")
        changed["entrypoint"] += 1

print(f"pagine con foto condivisione ripuntate: {changed['og']}")
print(f"pagine en/ collegate al manifest inglese: {changed['manifest_link']}")
print(f"entrypoint tracker aggiornati: {changed['entrypoint']}/{len(entrypoints)}")
if skipped_missing_image:
    print("immagini Google senza copia locale, lasciate come sono:",
          sorted(skipped_missing_image))
