# Santa Tracker — fixed for iPhone

**[▶ Play now](https://belda4.github.io/santa-tracker/)**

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
the original game code, artwork and audio come from that project. This
build also uses [third-party libraries](notices.html), bundled fonts and
place photos contributed by Google Maps users.

- **Santa delivers all year** — the live tracker is on by default, not
  only on December 24.
- **One continuous journey** — Santa's position comes from the real clock
  on a 25-hour cycle. Every December 24, the tracker resets at midnight
  UTC and Santa waits at the North Pole until takeoff at 10:00 UTC.
  Everyone sees the same phase of the journey, even if they leave the
  page open across cycles.
- **Localized arrival estimates** — half-hour estimates are written out
  in the current language and include the remaining wait before takeoff.
- **Map fallback** — if Google Maps fails to load, the tracker and
  Mercator use Esri tiles.
- **40 languages, 46 localized versions** — all 46 are selectable from the
  village menu, including Greek and regional variants such as English
  (United Kingdom) and French (Canada). The home page automatically chooses
  a supported browser language (English if none match) and remembers the
  language selected from the menu.
  [English](https://belda4.github.io/santa-tracker/en/) ·
  [Italiano](https://belda4.github.io/santa-tracker/?lang=it).
- **Code Boogie music choice** — in Freestyle, use the music menu in the
  top right to switch between Studio (120 BPM), Stage (130 BPM) and Disco
  (140 BPM) between dances without reloading or losing your blocks.
- **Mute remembered in the same tab** — the setting follows you between
  games. A new tab starts muted.
- **Santa in the menu laughs** — tap the Santa in the bottom-right corner
  of the village and he plays a ho-ho-ho with an animated face.
- **Build & Bolt touch controls** — choose one or two players and steer
  each elf with a separate joystick.
- **Holiday Traditions** — explore the map by dragging with a finger,
  mouse or trackpad.
- **Game scores and timers** — displayed in the top-right corner for a
  clearer play area.
- **Gumball Tilt animation** — the elf on the top pipe blinks, turns and
  watches your game.
- **GitHub contribution templates** — bug reports, feature requests, and
  pull requests have prompts to help contributors share useful details.
  Contributions in Italian are welcome too.

## What's fixed compared with the original

- **iPhone and iPad controls** — tilt games ask for motion and orientation
  permission so Gumball Tilt, Elf Glider and Penguin Dash can be played
  in Safari. Gumball Tilt requires landscape; Elf Glider also supports
  dragging.
- **Audio and video on iOS** — sound starts after the first tap, stops when
  you leave the page, and game tutorial videos play inline.
- **Mobile layout and touch controls** — smoother village scrolling,
  better game layouts in portrait and landscape, and no accidental
  double-tap zoom on Penguin Dash pause controls.
- **Elf Glider** — more room to play, tilt calibrated at the start of each
  run, and more accurate collision detection for chimneys and pickups.
- **Penguin Dash** — responsive tilt steering, automatic centering and
  an option to recalibrate while paused.
- **Gumball Tilt** — more room for the balls to pass in level 12.
- **Mercator** — the map can be dragged even over countries already
  placed.
- **Code Boogie** — the split keeps time with the other dance moves.
  [Play Code Boogie](https://belda4.github.io/santa-tracker/en/codeboogie.html).
- **Jam Band** — the drummer's loop is in sync.
- **Santa Search** — Safari no longer flashes a gray rectangle when
  characters are tapped.
- **Snowbox** — pinching to zoom does not stack sound effects. If WebGL
  is unavailable, the game displays a message instead of a black screen.
- **Browser compatibility** — blocked browser storage and malformed URLs
  no longer stop the site from opening.
- **Tracker route data** — the tracker can fall back to English or
  bundled data if the original service is unavailable.
- **Fonts restored** — Lobster and Roboto load correctly in games including
  Matching and Gumball Tilt.
- **Accessibility** — the village menu and language and audio controls
  have accessible names and support keyboard navigation.
- **Privacy** — Google Analytics has been removed. Visits are counted
  with GoatCounter without cookies. Fonts are served locally; see
  [PRIVACY.md](PRIVACY.md) for external services.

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

Questa è una versione non ufficiale di Segui Babbo Natale di Google.
Il codice, i disegni e l'audio di partenza provengono da
[google/santa-tracker-web](https://github.com/google/santa-tracker-web).
Il sito usa anche [librerie di terze parti](notices.html), caratteri
tipografici inclusi nel progetto e foto dei luoghi caricate dagli utenti
di Google Maps.

- **Babbo Natale si può seguire tutto l'anno.** Sul sito ufficiale il
  viaggio si vede solo il 24 dicembre. Qui la mappa con Babbo Natale in
  viaggio è sempre attiva.
- **Il viaggio non si ferma mai.** Babbo Natale si muove in base all'ora
  effettiva, con un giro completo che dura 25 ore. Il 24 dicembre tutto
  riparte da capo: a mezzanotte (UTC), Babbo Natale è fermo al Polo
  Nord e parte alle 10 del mattino (UTC). Chiunque apra la pagina, in
  qualsiasi momento, vede Babbo Natale nello stesso punto del viaggio.
- **Il tempo di attesa è scritto a parole.** Invece di un numero, leggi
  per esempio «arriva tra circa due ore e mezza», nella lingua che hai
  scelto. Il 24 dicembre la stima include l'attesa fino al decollo.
- **Mappa di riserva.** Se Google Maps non si carica, sia la mappa del
  viaggio sia Quiz di geografia usano la cartografia di Esri.
- **Si gioca in 40 lingue.** Le versioni sono 46, perché alcune lingue
  hanno varianti: per esempio inglese britannico e americano, spagnolo
  di Spagna e dell'America Latina. Dal menu del villaggio ne puoi
  scegliere tutte e 46, incluso il greco. La pagina iniziale riconosce
  automaticamente la lingua del browser (inglese se nessuna è disponibile)
  e ricorda la lingua scelta dal menu.
  [Italiano](https://belda4.github.io/santa-tracker/?lang=it) ·
  [English](https://belda4.github.io/santa-tracker/en/).
- **Nella danza del codice puoi cambiare musica.** Nella modalità libera,
  il menu in alto a destra ti fa scegliere tra tre ritmi: Studio (120
  battiti al minuto), Palco (130) e Disco (140). Puoi cambiare musica tra
  un ballo e l'altro senza ricaricare la pagina o perdere i blocchi di
  codice già inseriti.
- **L'impostazione dell'audio viene ricordata nella stessa scheda.** La
  scelta vale anche cambiando gioco. In una nuova scheda l'audio è
  disattivato.
- **Babbo Natale nel menu ride.** Tocca il Babbo Natale in basso a destra
  nel villaggio: ride con la faccia animata.
- **Comandi tattili nella Fabbrica superveloce.** Scegli uno o due giocatori
  e guida ciascun elfo con il proprio comando direzionale virtuale.
- **Tradizioni natalizie.** Esplora la mappa trascinandola con un dito,
  il mouse o il trackpad.
- **Punteggio e tempo.** Sono mostrati in alto a destra per lasciare libero
  il centro dell'area di gioco.
- **L'elfo animato in Palline di zucchero.** Sbatte le palpebre, si gira e
  guarda la partita.
- **Moduli per contribuire su GitHub.** Le segnalazioni di problemi, le
  richieste di nuove funzionalità e le proposte di modifica (pull request)
  prevedono domande che aiutano a fornire dettagli utili.
  Si può scrivere anche in italiano.

## Cosa ho corretto rispetto all'originale

- **Comandi su iPhone e iPad** — i giochi chiedono il permesso di accedere
  ai sensori di movimento e orientamento: Palline di zucchero, L'elfo
  volante e Lo scatto del pinguino funzionano anche su Safari.
  Palline di zucchero richiede lo schermo in orizzontale; nell'Elfo
  volante puoi anche trascinare il dito sullo schermo.
- **Audio e video su iOS** — i suoni partono al primo tocco e si
  interrompono quando esci dalla pagina. I video introduttivi si
  riproducono all'interno dei giochi.
- **Grafica e comandi tattili** — scorrimento più naturale nel villaggio,
  disposizione dei giochi migliorata in verticale e in orizzontale,
  niente ingrandimenti involontari con il doppio tocco durante la pausa
  dello Scatto del pinguino.
- **L'elfo volante** — area di gioco più ampia, inclinazione regolata
  automaticamente a inizio partita e maggiore precisione nel conteggio
  dei regali nei camini e nella raccolta dei bonus.
- **Lo scatto del pinguino** — comandi più reattivi, posizione di partenza
  riconosciuta automaticamente e possibilità di ricalibrarla in pausa.
- **Palline di zucchero** — nel livello 12 c'è più spazio per il passaggio
  delle palline.
- **Quiz di geografia** — puoi trascinare la mappa anche partendo da uno
  Stato già collocato.
- **La danza del codice** — la spaccata segue il ritmo degli altri passi.
  [Prova la danza del codice](https://belda4.github.io/santa-tracker/codeboogie.html).
- **La band dei folletti** — la sequenza del batterista è a tempo.
- **Alla ricerca di Babbo Natale** — toccando un personaggio non compare
  più il riquadro grigio di Safari.
- **Giochiamo con la neve** — ingrandire o ridurre la visuale con due dita
  non sovrappone effetti sonori. Se WebGL non è disponibile, compare un
  avviso invece di uno schermo nero.
- **Compatibilità con i browser** — il sito si apre anche quando il
  salvataggio dei dati è bloccato o un indirizzo è scritto male.
- **Dati del viaggio** — se il servizio originale non è disponibile,
  il sito prova a usare i dati in inglese o quelli inclusi nel progetto.
- **Ripristino dei caratteri tipografici** — Lobster e Roboto vengono
  caricati correttamente anche in Gioco di memoria e Palline di zucchero.
- **Accessibilità** — il menu del villaggio e i comandi della lingua e
  dell'audio hanno nomi riconoscibili dalle tecnologie assistive e
  supportano la navigazione da tastiera.
- **Privacy** — Google Analytics è stato rimosso. Le visite sono contate
  con GoatCounter senza cookie. I caratteri tipografici sono caricati
  direttamente dal sito; nell'[informativa sulla privacy](PRIVACY.md)
  sono descritti i servizi esterni.

---

## About this project

Unofficial community build, not made or endorsed by Google. Based on the
open-source [google/santa-tracker-web](https://github.com/google/santa-tracker-web).
See [CHANGES.md](CHANGES.md) for modifications and attribution.

## License

Code is licensed under the Apache License 2.0; images and audio under
CC-BY 4.0, as in the original project. See [LICENSE](LICENSE) for details.

Maintainer notes: [docs/maintainer-notes.md](docs/maintainer-notes.md).
Keep both language sections aligned. Describe new features and fixes
compared with the original project, rather than regressions introduced
during development; use the commit history for internal fixes.
