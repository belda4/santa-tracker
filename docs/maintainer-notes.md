# Maintainer notes

## Conservare tutte le versioni linguistiche

Il repository contiene 46 versioni linguistiche: l'italiano alla radice,
l'inglese in `en/` (con il percorso storico `intl/en/`) e le altre versioni
in `intl/`. Conservare anche gli entrypoint, le pagine delle scene e i
moduli localizzati sotto `static/app/`.

La pagina iniziale neutra (`/santa-tracker/`) usa la lingua del browser
oppure quella già scelta dal menu. I percorsi localizzati non cambiano
lingua; per un collegamento esplicitamente italiano usare
`/santa-tracker/?lang=it`. Mantenere `supportedLanguages` in `loader.js`
allineato agli entrypoint; il verificatore controlla questa corrispondenza.

Una build con `release.js --default-only` non contiene tutte le lingue.
Non sostituire l'albero pubblicato con il suo risultato.

Regole per i prossimi aggiornamenti:
1. Preferire modifiche piccole ai file già pubblicati (es. un solo
   `static/app/scenes/glider/0.js`, condiviso tra tutte le lingue).
2. Se serve una build completa, compilare tutte le lingue e confrontare
   pagine, risorse e moduli con `main`.
3. Prima del push, eseguire `python3 tools/verify-santa-tracker.py` e
   `node --test tools/*.test.mjs`.
4. GitHub Actions esegue gli stessi controlli e i test automatici in Chromium
   a ogni push e pull request. I test nel browser usano un server locale e
   bloccano le chiamate esterne, incluse le statistiche di visita.
   Non sostituiscono le prove dei sensori e dell'audio su iPhone fisico.

## GitHub Pages e app installata

- Il `robots.txt` in questa repository è pubblicato sotto `/santa-tracker/`.
  I crawler cercano quel file alla radice del dominio; le pagine ritirate
  includono quindi `noindex` e reindirizzano al villaggio.
- Il service worker upstream si registra solo su `santatracker.google.com`.
  L'app installata da GitHub Pages richiede una connessione.
- Il salvataggio delle immagini di Santa's Canvas, Elf Maker e Snowbox dalla
  schermata Home va verificato su iOS: si veda il
  [bug WebKit 275288](https://bugs.webkit.org/show_bug.cgi?id=275288).
