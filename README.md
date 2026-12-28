# Santa Tracker — fixed for iPhone

**[▶ Play now](https://belda4.github.io/santa-tracker/en/)**

No account, no download: open the link and play in the browser.

![Santa's Village](images/og/village.png)

Google's Santa Tracker is a Christmas classic, but on iPhone and iPad its
tilt games never moved: Safari only delivers motion and orientation data
after the page asks for permission with
`DeviceOrientationEvent.requestPermission()`, and the official site never
calls it. This build asks for that permission, so tilting your iPhone
actually plays the game.

## What's added

This is an unofficial community build based on Google's open-source
[google/santa-tracker-web](https://github.com/google/santa-tracker-web):
all artwork, audio and original code are Google's. On top of the original,
this build adds and fixes the following.

**iPhone and iPad (iOS Safari)**

- **Tilt controls that actually work** — Safari only delivers motion and
  orientation data after the page asks for permission with
  `DeviceOrientationEvent.requestPermission()`, and the official site never
  calls it, so tilt games never moved on iPhone. This build asks: tap
  **Allow** and Gumball Tilt, Elf Glider and the other motion games respond
  to tilting, in portrait.
- **Audio, touch and orientation fixes** across the village, including a
  global Web Audio unlock so sounds start reliably on iOS, and a mute
  setting that is remembered across games and tabs.
- **In-game tutorial videos** — they play silently inside the game on
  iPhone Safari and can be dismissed with a tap.
- **Vertical scrolling on mobile** — in the village, a one-finger swipe
  scrolls the page vertically even when it starts on the tracker map.
- **Audio on tab close** — the site silences game audio immediately when
  Safari closes or leaves the page, rather than waiting for a fade to finish.

**Games fixed**

- **Scoreboard** — games with a timer or score show it in the top-right
  corner, keeping the center of the play area clear.
- **Elf Glider** — starts immediately with a wider view on phones and
  desktops. Steer with the arrow keys, by dragging, or by tilting your
  phone after allowing motion access; tap or press Space to drop a gift.
  Tilt is calibrated at the start of each run. Presents dropped into
  chimneys register reliably (swept collision against the
  visible chimney mouth), candy and time pickups match the elf you see,
  and audio stops cleanly when you close or switch tabs.
  The playfield starts below the toolbar so pickups at the top stay visible.
- **[Code Boogie](https://belda4.github.io/santa-tracker/en/codeboogie.html)** —
  the split plays at the same speed as the other moves and takes two bars,
  so the elf stands up before the next move. In Freestyle, use the music
  menu in the top right to switch between Studio (120 BPM), Stage (130 BPM)
  and Disco (140 BPM) between dances without reloading or losing your blocks.
- **Mercator** — drag the map, including over a placed country, to reach the
  remaining pieces.
- **Penguin Dash** — the game starts right away and the animated sea stays
  inside the game on iPhone. The penguin responds to smaller tilts, changes
  direction faster, and slows when you return the phone to center. Tilt
  controls center automatically at start or resume. To set the center while
  paused, hold the phone where you want it and tap the crosshair; a checkmark
  confirms the new center. Pause controls suppress accidental double-tap zoom
  on iPhone.
- **Gumball Tilt** — the little elf on the top pipe blinks, turns and
  watches your game, and the scene is tall enough that he is not clipped
  on iPhone.
- **Jam Band** — drummer loop offset fixed.

**The live tracker**

- **Santa delivers all year** — the live tracker is on by default, not
  only on December 24.
- **One continuous journey** — Santa's position comes from the real clock
  on a 25-hour cycle. Every December 24, the tracker resets at midnight
  UTC and Santa waits at the North Pole until takeoff at 10:00 UTC.
  Everyone sees the same phase of the journey, even if they leave the
  page open across cycles.
- **Localized arrival estimates** — half-hour estimates are written out
  in the current language, for example “about two and a half hours.”
- **Map fallback** — if the Google Maps quota or key fails, the tracker
  silently switches to a free map instead of breaking.
- **No analytics, no cookie banner.** Google Analytics was removed from
  every page; see [PRIVACY.md](PRIVACY.md) for what external services
  (such as Google Maps in the tracker) are still contacted.

**Languages**

- **40 languages, 46 localized versions** — 38 are selectable from the
  village menu, including regional variants such as English (United
  Kingdom) and French (Canada).
  [English](https://belda4.github.io/santa-tracker/en/) ·
  [Italiano](https://belda4.github.io/santa-tracker/).

**Small details**

- **Santa in the menu laughs** — tap the Santa in the bottom-right corner
  of the village and he plays a ho-ho-ho with an animated face.
- **Fonts restored** — Lobster and Roboto load where the original build
  was missing them (for example in Matching and Gumball).

| Gumball Tilt | Elf Glider |
|---|---|
| ![Gumball Tilt](images/og/gumball.png) | ![Elf Glider](images/og/glider.png) |
| [Play](https://belda4.github.io/santa-tracker/en/gumball.html) | [Play](https://belda4.github.io/santa-tracker/en/glider.html) |

## Play on iPhone

1. Open [Santa Tracker](https://belda4.github.io/santa-tracker/en/) in Safari.
2. Pick a tilt game such as Gumball Tilt.
3. Tap **Allow** when Safari asks for motion and orientation access.
4. Tilt your phone to play.

---

## In italiano

**[▶ Gioca ora](https://belda4.github.io/santa-tracker/)**

## Cosa ho aggiunto

È una build non ufficiale basata sul progetto open source di Google
[google/santa-tracker-web](https://github.com/google/santa-tracker-web):
disegni, audio e codice originale sono di Google. Sopra l'originale,
questa versione aggiunge e corregge quanto segue.

**iPhone e iPad (Safari iOS)**

- **Inclinazione che funziona davvero** — Safari consegna i dati di
  movimento e orientamento solo dopo che la pagina chiede il permesso con
  `DeviceOrientationEvent.requestPermission()`, e il sito ufficiale non
  lo chiede mai, quindi su iPhone i giochi con l'inclinazione non si
  muovevano. Qui il permesso viene chiesto: tocca **Consenti** e Gumball
  Tilt, l'elfo volante e gli altri giochi di movimento rispondono
  all'inclinazione, in verticale.
- **Correzioni ad audio, touch e orientamento** in tutto il villaggio,
  compreso lo sblocco globale dell'audio Web così i suoni partono in modo
  affidabile su iOS, e l'impostazione di muto ricordata tra giochi e
  schede.
- **Video tutorial dentro il gioco** — su Safari per iPhone si avviano
  senza audio e si chiudono con un tocco.
- **Scorrimento verticale su mobile** — nel villaggio, un gesto con un dito
  fa scorrere la pagina solo in verticale, anche partendo dalla mappa.
- **Audio alla chiusura della scheda** — il sito azzera subito l’audio
  quando Safari chiude o lascia la pagina, senza aspettare una dissolvenza.

**Giochi corretti**

- **Contatore di gioco** — tempo e punteggio sono in alto a destra, così il
  centro dell’area di gioco resta libero.
- **Elfo volante (Elf Glider)** — parte subito, con una visuale più ampia
  su telefono e computer. Usa le frecce, trascina o inclina il telefono
  dopo aver consentito l’accesso al movimento. Tocca o premi la barra
  spaziatrice per lanciare un regalo. L’inclinazione si calibra a inizio
  partita; i regali nei camini vengono registrati in modo affidabile (controllo
  sulla bocca visibile del camino), caramelle e tempo raccolti pari
  all'elfo che vedi, e audio che si spegne pulito quando chiudi o cambi
  scheda.
  L’area di gioco parte sotto la barra dei comandi, così gli oggetti
  da raccogliere in alto restano visibili.
- **[La danza del codice (Code Boogie)](https://belda4.github.io/santa-tracker/codeboogie.html)** —
  la spaccata dura due battute alla velocità degli altri passi, così l’elfo
  torna in piedi prima del passo successivo. In Freestyle, il menu in alto
  a destra permette di scegliere tra Studio (120 BPM), Palco (130 BPM)
  e Disco (140 BPM) tra un ballo e l’altro, senza ricaricare né perdere i blocchi.
- **Mercator** — trascina la mappa, anche sopra uno Stato già piazzato, per
  raggiungere i pezzi rimanenti.
- **Penguin Dash** — il gioco parte subito e il mare animato resta dentro il
  gioco su iPhone. Il pinguino risponde a inclinazioni più piccole, cambia
  direzione più in fretta e rallenta quando riporti il telefono al centro.
  I comandi a inclinazione si centrano automaticamente all’avvio o alla
  ripresa. Per impostare il centro in pausa, tieni il telefono nella posizione
  desiderata e tocca il mirino: la spunta conferma la calibrazione. I comandi
  di pausa evitano lo zoom accidentale da doppio tocco su iPhone.
- **Gumball Tilt** — il piccolo elfo sul tubo in alto sbatte le palpebre,
  si gira e guarda la tua partita, e la scena è abbastanza alta da non
  tagliarlo su iPhone.
- **Jam Band** — corretto lo sfasamento del loop del batterista.

**Il tracker dal vivo**

- **Babbo Natale consegna tutto l'anno** — il tracker dal vivo è attivo
  di default, non solo il 24 dicembre.
- **Un unico viaggio continuo** — la posizione di Babbo Natale viene
  dall'orologio vero, su un ciclo di 25 ore. Ogni 24 dicembre il tracker
  si riallinea a mezzanotte UTC e Babbo Natale aspetta al Polo Nord
  fino alla partenza alle 10:00 UTC. Tutti vedono la stessa fase del
  viaggio, anche lasciando aperta la pagina tra un ciclo e l'altro.
- **Stime di arrivo nella lingua scelta** — le mezze ore sono scritte
  per esteso, per esempio «tra circa due ore e mezza».
- **Mappa di riserva** — se la quota o la chiave di Google Maps smette di
  funzionare, il tracker passa in silenzio a una mappa gratuita invece
  di rompersi.
- **Niente analytics, niente banner cookie.** Google Analytics è stato
  rimosso da tutte le pagine; in [PRIVACY.md](PRIVACY.md) c'è quali
  servizi esterni (come Google Maps nel tracker) vengono ancora contattati.

**Lingue**

- **40 lingue, 46 versioni localizzate** — 38 sono selezionabili dal menu
  del villaggio, incluse varianti regionali come l’inglese del Regno Unito
  e il francese del Canada.
  [Italiano](https://belda4.github.io/santa-tracker/) ·
  [English](https://belda4.github.io/santa-tracker/en/).

**Piccoli dettagli**

- **Babbo Natale nel menu ride** — tocca il Babbo Natale in basso a
  destra nel villaggio e fa ho-ho-ho con la faccia animata.
- **Font ripristinati** — Lobster e Roboto si caricano dove la build
  originale li perdeva (per esempio in Matching e in Gumball).

---

## About this project

Unofficial community build, not made or endorsed by Google. Based on the
open-source [google/santa-tracker-web](https://github.com/google/santa-tracker-web):
all artwork, audio and original code are Google's; this repository adds the
iOS fixes and improvements listed above.

## License

Code is licensed under the Apache License 2.0; images and audio under
CC-BY 4.0, as in the original project. See [LICENSE](LICENSE) for details.

Maintainer notes: [docs/maintainer-notes.md](docs/maintainer-notes.md).
Update both language sections of this README whenever a change adds a
feature or fixes behavior that players can see.
