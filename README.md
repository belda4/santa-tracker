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
  Mercator use Esri tiles. A late key rejection reloads the whole page
  before switching maps.
- **40 languages, 46 localized versions** — all 46 are selectable from the
  village menu, including Greek and regional variants such as English
  (United Kingdom) and French (Canada).
  [English](https://belda4.github.io/santa-tracker/en/) ·
  [Italiano](https://belda4.github.io/santa-tracker/).
- **Code Boogie music choice** — in Freestyle, use the music menu in the
  top right to switch between Studio (120 BPM), Stage (130 BPM) and Disco
  (140 BPM) between dances without reloading or losing your blocks.
- **Mute remembered in the same tab** — the setting follows you between
  games. A new tab starts muted.
- **Santa in the menu laughs** — tap the Santa in the bottom-right corner
  of the village and he plays a ho-ho-ho with an animated face.
- **GitHub contribution templates** — bug reports, feature requests, and
  pull requests have prompts to help contributors share useful details.
  Contributions in Italian are welcome too.

## What's fixed

- **Missing pages and video** — seven legacy routes whose scenes are
  no longer available now show a localized message with a link back to
  Santa's Village. The generic video page plays the default clip.
- **Menu accessibility and graphics** — activity links and the language
  selector have accessible names. Escape closes the menu and returns
  focus to its button. Fixed the Build & Bolt thumbnail, game image
  preloads, and the Penguin Dash recalibration icon.
- **Language names** — the language menu now shows proper native names,
  including Bahasa Indonesia, Latviešu, Lietuvių, Slovenščina, Українська
  and മലയാളം.
- **Retro village and browser checks** — `?fallback=1` redirects to
  `retro.html` for the current language. Without JavaScript, the upgrade
  page is linked from every language. The site can start with browser
  storage blocked, including when storage can be read but writes fail. A
  malformed shared link no longer stops the village or a game from opening.
- **Tracker route data** — if Firebase returns an HTTP error or a response
  without destinations, the tracker tries English before the bundled route
  with Italian place names.
- **Tilt controls that actually work** — Safari only delivers motion and
  orientation data after the page asks for permission with
  `DeviceOrientationEvent.requestPermission()`, and the official site never
  calls it, so tilt games never moved on iPhone. This build asks: tap
  **Allow** to steer by tilting. Gumball Tilt requires landscape. Elf
  Glider and Penguin Dash wait for a tap before starting on touch
  devices. Elf Glider also supports dragging, and Penguin Dash shows a
  keyboard hint if motion access is denied.
- **Audio** — the first tap enables sound, the audio button announces its
  action correctly, and opening a game directly skips village sound preloads.
- **Snowbox** — pinching to zoom is silent, including at the zoom limits.
  The + and − buttons still play their usual sounds. If WebGL is not
  available, the game explains the problem instead of staying black.
- **Build & Bolt** — choose one or two players before starting. On touch
  screens, each player steers with their own joystick. Small movements
  near the center are ignored; pushing farther out gradually increases speed.
- **Holiday Traditions** — drag the map with a finger, mouse or trackpad.
- **Home Screen and Dock** — the install button responds to its text and
  icon. Safari on Mac shows Add to Dock instructions. Installed versions
  share the same navigation scope and remember the chosen language when
  storage is available. Santa's Canvas and Santa Selfie account for the
  Home indicator. The site still needs a network connection.
- **Game layout** — Elf Glider stays within the play area when the screen
  rotates, Penguin Dash steers correctly in landscape and hides the
  rotate prompt on desktops, and longer French and Russian Code Boogie
  titles have room on small screens.
- **Privacy and links** — fonts are served locally. Speed Sketch was
  retired because the drawing recognition service rejected requests.
  The menu links to this project's [privacy policy](PRIVACY.md); obsolete
  Android and Santa Dive links were removed.
- **Audio, touch and orientation fixes** across the village, including a
  global Web Audio unlock so sounds start reliably on iOS.
- **In-game tutorial videos** — they play silently inside the game on
  iPhone Safari and can be dismissed with a tap.
- **Vertical scrolling on mobile** — in the village, a one-finger swipe
  scrolls the page vertically even when it starts on the tracker map.
- **Game menu** — the list still scrolls when you reopen it after returning
  to the village from Santa Selfie or another game.
- **Search for Santa** — tapping characters in the tray or on the map no
  longer flashes a gray rectangle in iPhone Safari. After choosing **Play
  again**, the map picker stays open until the selected map is ready.
  In fullscreen, the character tiles are a little larger in portrait
  and smaller in landscape.
- **Audio on tab close** — the site silences game audio immediately when
  Safari closes or leaves the page, rather than waiting for a fade to finish.
- **Scoreboard** — games with a timer or score show it in the top-right
  corner, keeping the center of the play area clear.
- **Elf Glider** — starts immediately with a wider view on phones and
  desktops. Steer with the arrow keys, by dragging, or by tilting your
  phone after allowing motion access; tap or press Space to drop a gift.
  Tilt is calibrated at the start of each run. Presents dropped into
  chimneys register reliably (swept collision against the visible chimney
  mouth), candy and time pickups match the elf you see, and audio stops
  cleanly when you close or switch tabs. The playfield starts below the
  toolbar so pickups at the top stay visible.
- **[Code Boogie](https://belda4.github.io/santa-tracker/en/codeboogie.html)**
  — the split plays at the same speed as the other moves and takes two bars,
  so the elf stands up before the next move.
- **Mercator** — drag the map, including over a placed country, to reach the
  remaining pieces.
- **Penguin Dash** — the game starts right away and the animated sea stays
  inside the game on iPhone. The penguin responds to smaller tilts, changes
  direction faster, and slows when you return the phone to center. On startup,
  the game uses the way you hold the phone as the center as soon as it settles.
  To set the center while paused, hold the phone where you want it and tap the
  crosshair; a checkmark confirms the new center. Pause controls suppress
  accidental double-tap zoom on iPhone.
- **Gumball Tilt** — the little elf on the top pipe blinks, turns and
  watches your game, and the scene is tall enough that he is not clipped
  on iPhone. In level 12, the middle candy cane is shorter to give the
  gumballs more room to pass on the left.
- **Jam Band** — drummer loop offset fixed.
- **Fonts restored** — Lobster and Roboto load where the original build
  was missing them (for example in Matching and Gumball).
- **No Google Analytics, no cookie banner.** Visits are counted with
  GoatCounter, which sets no cookies and stores no personal data; see
  [PRIVACY.md](PRIVACY.md) for what external services (such as Google Maps
  in the tracker) are still contacted.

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
  viaggio sia Quiz di geografia usano la cartografia di Esri. Se la
  chiave di accesso viene rifiutata dopo il caricamento, il sito ricarica
  l'intera pagina prima di cambiare mappa.
- **Si gioca in 40 lingue.** Le versioni sono 46, perché alcune lingue
  hanno varianti: per esempio inglese britannico e americano, spagnolo
  di Spagna e dell'America Latina. Dal menu del villaggio ne puoi
  scegliere tutte e 46, incluso il greco.
  [Italiano](https://belda4.github.io/santa-tracker/) ·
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
- **Moduli per contribuire su GitHub.** Le segnalazioni di problemi, le
  richieste di nuove funzionalità e le proposte di modifica (pull request)
  prevedono domande che aiutano a fornire dettagli utili.
  Si può scrivere anche in italiano.

## Cosa ho corretto

- **Pagine mancanti e video** — sette indirizzi di attività non più
  disponibili mostrano un avviso nella lingua selezionata con un
  collegamento al Villaggio di Babbo Natale. La pagina video generica
  riproduce il filmato predefinito.
- **Accessibilità del menu e grafica** — i collegamenti alle attività e
  il selettore della lingua hanno un nome riconoscibile dalle tecnologie
  assistive. Esc chiude il menu e riporta la selezione da tastiera sul
  pulsante. Corretti l'immagine di anteprima della Fabbrica superveloce,
  il caricamento anticipato delle immagini e l'icona di ricalibrazione
  dello Scatto del pinguino.
- **Nomi delle lingue** — il menu della lingua ora mostra i nomi corretti,
  tra cui Bahasa Indonesia, Latviešu, Lietuvių, Slovenščina, Українська
  e മലയാളം.
- **Villaggio rétro e controlli del browser** — `?fallback=1` reindirizza
  a `retro.html` nella lingua corrente. Senza JavaScript, in ogni lingua
  è disponibile un collegamento alla pagina di aggiornamento del browser.
  Il sito si apre anche quando il salvataggio dei dati nel browser è
  bloccato, anche se i dati si possono leggere ma non scrivere. Un link
  condiviso scritto male non impedisce più al villaggio o a un gioco di
  aprirsi.
- **Dati del viaggio** — se Firebase restituisce un errore HTTP o una
  risposta senza tappe, la mappa del viaggio prova a caricare i dati in
  inglese, poi usa il percorso incluso nel sito con i nomi dei luoghi
  in italiano.
- **Su iPhone funzionano i giochi controllati inclinando il dispositivo.**
  Sul sito ufficiale non succedeva: Safari permette l'accesso ai sensori
  di movimento e orientamento solo se la pagina chiede il permesso, e
  il sito di Google non lo chiede mai. Qui il permesso viene chiesto:
  tocchi «Consenti» e giochi inclinando il telefono. Palline di zucchero
  richiede lo schermo in orizzontale. Sui dispositivi con schermo tattile,
  L'elfo volante e Lo scatto del pinguino aspettano un tocco prima di
  partire. Nell'Elfo volante puoi anche trascinare il dito sullo schermo;
  se il permesso è negato, Lo scatto del pinguino indica come usare i
  tasti freccia.
- **Audio** — il primo tocco attiva il suono, il pulsante comunica
  correttamente la propria funzione alle tecnologie assistive e un gioco
  aperto direttamente evita di caricare in anticipo l'audio del villaggio.
- **Giochiamo con la neve** — ingrandire o ridurre la visuale con due dita
  non produce più suoni, anche quando si raggiungono i limiti. I pulsanti
  + e − mantengono i loro suoni. Se WebGL non è disponibile, il gioco
  spiega il problema invece di restare nero.
- **La fabbrica superveloce** — scegli uno o due giocatori prima di iniziare.
  Sugli schermi tattili ogni giocatore muove il suo elfo con un comando
  direzionale virtuale. I piccoli spostamenti vicino al centro non
  muovono l'elfo; spingendo più verso il bordo, la velocità aumenta
  gradualmente.
- **Tradizioni natalizie** — trascina la mappa con un dito, il mouse o
  il trackpad.
- **Schermata Home e Dock** — il pulsante Installa risponde anche toccando
  il testo o l'icona. Safari su Mac mostra «Aggiungi al Dock». Le versioni
  installate condividono lo stesso ambito di navigazione e ricordano la
  lingua scelta se il salvataggio dei dati è consentito. La tela di Babbo
  Natale e Selfie con Babbo Natale lasciano spazio per l'indicatore Home.
  Serve ancora una connessione a Internet.
- **Grafica dei giochi** — nell'Elfo volante l'elfo rimane nell'area di
  gioco dopo la rotazione dello schermo; Lo scatto del pinguino risponde
  nella direzione corretta in orizzontale e non chiede di ruotare lo
  schermo sui computer; i titoli lunghi della Danza del codice in
  francese e russo hanno spazio nelle finestre piccole.
- **Privacy e collegamenti** — i caratteri tipografici vengono caricati
  direttamente dal sito. Presto, disegna! è stato ritirato perché il
  servizio di riconoscimento dei disegni rifiutava le richieste. Il menu
  apre l'[informativa sulla privacy](PRIVACY.md) del progetto; i
  collegamenti obsoleti all'app Android e al gioco del tuffo di Babbo
  Natale (Santa Dive) sono stati rimossi.
- **Audio e comandi tattili funzionano meglio su iPhone.** I suoni
  partono correttamente e i comandi sullo schermo rispondono come previsto.
- **I video introduttivi si guardano dentro il gioco.** Su iPhone partono
  senza audio e si chiudono con un tocco, senza uscire dalla pagina.
- **Scorrimento verticale sui dispositivi mobili.** Nel villaggio puoi
  scorrere la pagina in verticale anche iniziando il movimento con il
  dito sopra la mappa del viaggio.
- **Il menu dei giochi continua a scorrere** quando lo riapri dopo essere
  tornato al villaggio da Selfie con Babbo Natale o da un altro gioco.
- **Alla ricerca di Babbo Natale** — toccando i personaggi nella barra o
  sulla mappa non compare più il riquadro grigio di Safari su iPhone.
  Dopo **Gioca ancora**, la scelta della mappa resta aperta finché la
  mappa selezionata è pronta. A schermo intero, i riquadri dei personaggi
  sono un po' più grandi in verticale e più piccoli in orizzontale.
- **Quando chiudi la scheda, l'audio si spegne subito.** Niente musica
  che continua a suonare per qualche secondo dopo che sei uscito.
- **Punteggio e tempo stanno in alto a destra.** Così il centro dello
  schermo resta libero per giocare.
- **L'elfo volante è più preciso e facile da controllare.** La partita
  parte subito e l'area di gioco è più ampia. Guida l'elfo con i tasti
  freccia, trascinando il dito o inclinando il telefono dopo aver
  concesso l'accesso ai sensori di movimento; tocca lo schermo o premi
  la barra spaziatrice per lanciare un regalo. L'inclinazione si regola
  da sola a inizio partita. I regali lanciati nei camini vengono
  conteggiati correttamente; caramelle e bonus di tempo si raccolgono
  quando l'elfo li tocca. L'audio si interrompe correttamente quando
  chiudi o cambi scheda. In alto, la barra dei comandi non copre più gli
  oggetti da raccogliere.
- **Nella danza del codice la spaccata ha il tempo giusto.** Prima l'elfo
  restava a terra troppo a lungo e perdeva il passo successivo. Ora la
  spaccata segue il ritmo degli altri passi, dura due battute e l'elfo
  si rialza in tempo.
  [Prova la danza del codice](https://belda4.github.io/santa-tracker/codeboogie.html)
- **Nel Quiz di geografia puoi trascinare la mappa ovunque.** Anche partendo
  da uno Stato già messo al suo posto, così arrivi ai pezzi che mancano.
- **Lo scatto del pinguino risponde meglio all'inclinazione.** La partita
  parte subito e il mare animato resta all'interno dell'area di gioco.
  Basta inclinare poco per sterzare, il pinguino cambia direzione in
  fretta e rallenta quando riporti il telefono nella posizione di
  partenza. All'inizio il gioco prende come centro la posizione in cui
  tieni il telefono appena si stabilizza. Se vuoi cambiarla, metti in
  pausa, tieni il telefono come preferisci e tocca il mirino: un segno
  di spunta conferma la nuova posizione. In pausa, il doppio tocco
  non ingrandisce più lo schermo per sbaglio.
- **In Palline di zucchero l'elfo in alto è completamente visibile.** Sbatte le
  palpebre, si gira e guarda la partita, e su iPhone non viene più
  tagliato fuori dallo schermo. Nel livello 12, il bastoncino di zucchero
  centrale è più corto per lasciare più spazio alle palline sulla sinistra.
- **Nella band dei folletti il batterista è a tempo.** Prima la sua
  sequenza ritmica era sfasata rispetto agli altri strumenti.
- **Ripristinati i caratteri tipografici originali.** Lobster e Roboto
  vengono caricati correttamente anche nei giochi in cui mancavano,
  come Gioco di memoria e Palline di zucchero.
- **Niente Google Analytics, nessun banner per i cookie.** Le visite sono
  contate con GoatCounter, che non usa cookie e non salva dati personali.
  In [PRIVACY.md](PRIVACY.md) è scritto quali servizi esterni vengono
  ancora contattati, per esempio Google Maps per la mappa del viaggio.

---

## About this project

Unofficial community build, not made or endorsed by Google. Based on the
open-source [google/santa-tracker-web](https://github.com/google/santa-tracker-web).
See [CHANGES.md](CHANGES.md) for modifications and attribution.

## License

Code is licensed under the Apache License 2.0; images and audio under
CC-BY 4.0, as in the original project. See [LICENSE](LICENSE) for details.

Maintainer notes: [docs/maintainer-notes.md](docs/maintainer-notes.md).
Update both language sections of this README whenever a change adds a
feature or fixes behavior that players can see.
