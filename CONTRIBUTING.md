# Contributing

Thanks for your interest in this project! This is an unofficial build of
Google's Santa Tracker, fixed so the games work on iPhone and iPad.
Contributions are welcome, in English or Italian.

## Reporting a bug

Open an issue and tell me:

- which game or page has the problem (a link helps a lot);
- what you expected to happen and what happened instead;
- your device and browser (for example: iPhone 13, Safari);
- the exact steps to see the problem again.

Screenshots and short videos are very welcome.

## Suggesting a change

- Small fixes are welcome as pull requests.
- Please keep changes faithful to the original Google site: the goal is
  to fix what is broken, not to redesign the games.
- One change per pull request, with a clear title that describes what
  changed and why.
- Preserve all 46 localized versions, including Italian at the root,
  English in `en/` and its historical alias `intl/en/`, and the other
  versions under `intl/`. Do not replace the published site with a
  single-language build. See [maintainer notes](docs/maintainer-notes.md).
- For changes to the site code or localized pages, run both checks from
  the repository root before opening a pull request:

  ```sh
  python3 tools/verify-santa-tracker.py
  node --test tools/*.test.mjs
  ```

  GitHub Actions also checks the site and runs Chromium smoke tests on
  pushes and pull requests. To run the browser checks locally, install
  Playwright with `python3 -m pip install playwright==1.62.0` and
  `python3 -m playwright install chromium`, then run
  `python3 tools/runtime-browser-test.py`.

  If your change affects iPhone controls, audio or installation, test on
  Safari on a real iPhone when possible and describe what you tested.

## Security

Please do not open public issues for security problems. Use the private
reporting link in [SECURITY.md](SECURITY.md) instead.

## Code of conduct

By taking part you agree to follow our
[Code of Conduct](CODE_OF_CONDUCT.md).

---

# Contribuire

Grazie per l'interesse! Questa è una versione non ufficiale del Santa
Tracker di Google, corretta perché i giochi funzionino su iPhone e iPad.
I contributi sono benvenuti, in italiano o in inglese.

## Segnalare un problema

Apri una issue e dimmi:

- quale gioco o pagina ha il problema (un link aiuta moltissimo);
- cosa ti aspettavi e cosa è successo invece;
- dispositivo e browser (per esempio: iPhone 13, Safari);
- i passi esatti per rivedere il problema.

Schermate e video brevi sono molto graditi.

## Proporre una modifica

- Le piccole correzioni sono benvenute come pull request.
- Le modifiche devono restare fedeli al sito originale di Google:
  l'obiettivo è sistemare ciò che è rotto, non ridisegnare i giochi.
- Una modifica per pull request, con un titolo chiaro che descrive cosa
  è cambiato e perché.
- Conserva tutte le 46 versioni localizzate, compreso l'italiano nella
  radice, l'inglese in `en/` e il suo percorso storico `intl/en/`, e le
  altre versioni in `intl/`. Non sostituire il sito pubblicato con una
  versione in una sola lingua. Consulta le [note del manutentore](docs/maintainer-notes.md).
- Se modifichi il codice del sito o le pagine localizzate, esegui entrambi
  i controlli dalla radice della repository prima di aprire una pull request:

  ```sh
  python3 tools/verify-santa-tracker.py
  node --test tools/*.test.mjs
  ```

  GitHub Actions esegue anche le verifiche del sito e i test in Chromium
  a ogni push e pull request. Per eseguire i test del browser in locale,
  installa Playwright con `python3 -m pip install playwright==1.62.0` e
  `python3 -m playwright install chromium`, poi esegui
  `python3 tools/runtime-browser-test.py`.

  Se modifichi i comandi su iPhone, l'audio o l'installazione, prova su
  Safari su un iPhone reale quando possibile e indica cosa hai verificato.

## Sicurezza

Per i problemi di sicurezza non aprire issue pubbliche: usa la
segnalazione privata indicata in [SECURITY.md](SECURITY.md).

## Codice di condotta

Partecipando accetti il nostro [Codice di condotta](CODE_OF_CONDUCT.md).
