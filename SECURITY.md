# Security policy

This is an unofficial build based on
[google/santa-tracker-web](https://github.com/google/santa-tracker-web).
It is not made or endorsed by Google.

## Supported versions

Only the current published version — the `main` branch and the live site —
receives fixes. There are no older supported versions.

## Reporting a vulnerability

Please do not open a public issue for security problems.

Report them privately using GitHub's
[Report a vulnerability](https://github.com/belda4/santa-tracker/security/advisories/new)
form. Include the affected page or file, the impact, and the steps to
reproduce the problem.

If the problem is in Google's original code rather than in the changes made
here, please report it privately through
[Google Bug Hunters](https://bughunters.google.com/report). Do not open a
public issue in the original repository.

The Google API keys in the code are visible by design. The Firebase and
original Maps keys come from Google's Santa Tracker, as did the handwriting
key used by the retired Speed Sketch scene. The Maps key used on
`belda4.github.io` belongs to this project and is intended for this site
only. Please report it privately if you find it works from another domain.

The maintainer should verify in Google Cloud that the key only permits
`https://belda4.github.io/*` and the Maps JavaScript API, and confirm a
daily quota and a billing alert.

This project is maintained on a best-effort basis, in spare time, with no
guaranteed response times.

---

# Politica di sicurezza

Questa è una versione non ufficiale basata su
[google/santa-tracker-web](https://github.com/google/santa-tracker-web).
Non è fatta né approvata da Google.

## Versioni supportate

Solo la versione attuale pubblicata — il ramo `main` e il sito online —
riceve correzioni. Non ci sono versioni precedenti supportate.

## Segnalare un problema di sicurezza

Non aprire una segnalazione pubblica per problemi di sicurezza.

Segnalali in privato tramite il modulo GitHub
[Report a vulnerability](https://github.com/belda4/santa-tracker/security/advisories/new).
Indica la pagina o il file coinvolto, l'impatto del problema e i passi
per riprodurlo.

Se il problema è nel codice originale di Google e non nelle modifiche fatte
qui, segnalalo in privato tramite
[Google Bug Hunters](https://bughunters.google.com/report). Non aprire
segnalazioni pubbliche nella repository originale.

Le chiavi API Google nel codice sono visibili per natura. Quelle di Firebase
e la chiave Maps originale vengono dal Santa Tracker di Google, come quella
del riconoscimento dei disegni usata in passato da Speed Sketch. La chiave
Maps usata su `belda4.github.io` è di questo progetto ed è destinata solo a
questo sito. Se scopri che funziona da un altro dominio, segnalalo in privato.

Chi mantiene il sito deve verificare in Google Cloud che la chiave consenta
solo `https://belda4.github.io/*` e la Maps JavaScript API, con una quota
giornaliera e un avviso di spesa.

Questo progetto è mantenuto nel tempo libero, senza garanzie sui tempi di
risposta.
