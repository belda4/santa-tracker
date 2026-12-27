# Maintainer notes

## ⚠️ Non ricostruire il sito solo in italiano

Il repository contiene anche la versione inglese: cartella `en/` e file inglesi
dentro `static/app/` (`entrypoint_en.js`, `scenes/*/index_en.html`, `0_en.js`,
chunk aggiuntivi).

Il vecchio metodo di deploy (`release.js --default-only` seguito da
`rm -rf static images && cp -a dist/prod/*`) CANCELLA la versione inglese.

Regole per i prossimi aggiornamenti:
1. Preferire modifiche piccole ai file già pubblicati (es. un solo
   `static/app/scenes/glider/0.js`, condiviso da italiano e inglese).
2. Se serve una rebuild completa, compila italiano E inglese e verifica che
   `en/index.html`, `static/app/entrypoint_en.js` e
   `static/app/scenes/glider/index_en.html` esistano prima del push.
3. Mai `rm -rf static` senza aver salvato e ripristinato i file inglesi.
