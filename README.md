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
this build adds the following.

- **Santa delivers all year** — the live tracker is on by default, not
  only on December 24.
- **One continuous journey** — Santa's position comes from the real clock
  on a 25-hour cycle. Every December 24, the tracker resets at midnight
  UTC and Santa waits at the North Pole until takeoff at 10:00 UTC.
  Everyone sees the same phase of the journey, even if they leave the
  page open across cycles.
- **Localized arrival estimates** — half-hour estimates are written out
  in the current language, for example "about two and a half hours."
- **Map fallback** — if the Google Maps quota or key fails, the tracker
  silently switches to a free map instead of breaking.
- **40 languages, 46 localized versions** — 39 are selectable from the
  village menu, including Greek and regional variants such as English
  (United Kingdom) and French (Canada).
  [English](https://belda4.github.io/santa-tracker/en/) ·
  [Italiano](https://belda4.github.io/santa-tracker/).
- **Code Boogie music choice** — in Freestyle, use the music menu in the
  top right to switch between Studio (120 BPM), Stage (130 BPM) and Disco
  (140 BPM) between dances without reloading or losing your blocks.
- **Mute remembered** — the mute setting is kept across games and tabs.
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
- **Fallback and bundled libraries** — `?fallback=1` opens the retro
  village on supported browsers; unsupported browsers get the upgrade
  page. The Firebase loader guards recursive property copies, and Klang
  treats query-parameter names literally.
- **Tracker route data** — if Firebase returns an HTTP error or a response
  without destinations, the tracker tries the bundled route with Italian
  place names.
- **Tilt controls that actually work** — Safari only delivers motion and
  orientation data after the page asks for permission with
  `DeviceOrientationEvent.requestPermission()`, and the official site never
  calls it, so tilt games never moved on iPhone. This build asks: tap
  **Allow** and Gumball Tilt, Elf Glider and the other motion games respond
  to tilting, in portrait.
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
- **No analytics, no cookie banner.** Google Analytics was removed from
  every page; see [PRIVACY.md](PRIVACY.md) for what external services
  (such as Google Maps in the tracker) are still contacted.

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

Questa è una versione non ufficiale del Santa Tracker di Google.
Disegni, musiche e codice di partenza sono di Google, che li ha pubblicati
come progetto aperto a tutti:
[google/santa-tracker-web](https://github.com/google/santa-tracker-web).
Io ci ho aggiunto le cose qui sotto.

- **Babbo Natale si può seguire tutto l'anno.** Sul sito ufficiale il
  viaggio si vede solo il 24 dicembre. Qui la mappa con Babbo Natale in
  viaggio è sempre attiva.
- **Il viaggio non si ferma mai.** Babbo Natale si muove in base all'ora
  vera, con un giro completo che dura 25 ore. Il 24 dicembre tutto riparte
  da capo: a mezzanotte, ora di Greenwich, Babbo Natale è fermo al Polo
  Nord e parte alle 10 del mattino, sempre ora di Greenwich. Chiunque
  apra la pagina, in qualsiasi momento, vede Babbo Natale nello stesso
  punto del viaggio.
- **L'orario di arrivo è scritto a parole.** Invece di un numero freddo,
  leggi per esempio «arriva tra circa due ore e mezza», nella lingua che
  hai scelto.
- **Se la mappa di Google si blocca, ne subentra un'altra.** La mappa del
  viaggio usa Google Maps. Se Google Maps smette di rispondere, il sito
  passa da solo a una mappa gratuita e continua a funzionare.
- **Si gioca in 40 lingue.** Le versioni sono 46, perché alcune lingue
  hanno varianti: per esempio inglese britannico e americano, spagnolo
  di Spagna e dell'America Latina. Dal menu del villaggio ne puoi
  scegliere 39, incluso il greco.
  [Italiano](https://belda4.github.io/santa-tracker/) ·
  [English](https://belda4.github.io/santa-tracker/en/).
- **In Code Boogie puoi cambiare musica.** Nella modalità libera, il menu
  in alto a destra ti fa scegliere tra tre velocità: Studio, Palco e
  Disco. Cambi tra un ballo e l'altro senza ricaricare la pagina e senza
  perdere i blocchi che hai messo.
- **Il muto resta muto.** Se spegni l'audio, resta spento anche quando
  cambi gioco o apri una nuova scheda.
- **Babbo Natale nel menu ride.** Tocca il Babbo Natale in basso a destra
  nel villaggio: ride con la faccia animata.
- **Moduli per contribuire su GitHub.** Segnalazioni di problemi, proposte
  e pull request hanno domande che aiutano a fornire dettagli utili.
  Si può scrivere anche in italiano.

## Cosa ho corretto

- **Pagine mancanti e video** — sette indirizzi di scene non più
  disponibili mostrano un avviso nella lingua selezionata con un link
  al Villaggio di Babbo Natale. La pagina video generica riproduce
  il filmato predefinito.
- **Accessibilità del menu e grafica** — i link alle attività e il
  selettore della lingua hanno un nome accessibile. Esc chiude il menu
  e riporta il focus sul pulsante. Corretti la miniatura della Fabbrica
  superveloce, i precaricamenti delle immagini e l'icona di ricalibrazione
  di Penguin Dash.
- **Nomi delle lingue** — il menu della lingua ora mostra i nomi corretti,
  tra cui Bahasa Indonesia, Latviešu, Lietuvių, Slovenščina, Українська
  e മലയാളം.
- **Fallback e librerie incluse** — `?fallback=1` apre il villaggio
  rétro nei browser compatibili; gli altri mostrano la pagina di
  aggiornamento. Il loader Firebase protegge la copia ricorsiva delle
  proprietà e Klang interpreta alla lettera i nomi dei parametri URL.
- **Dati del viaggio** — se Firebase restituisce un errore HTTP o una
  risposta senza tappe, il tracker prova a caricare il percorso incluso
  nel sito, con i nomi dei luoghi in italiano.
- **Su iPhone i giochi con l'inclinazione ora si muovono.** Sul sito
  ufficiale non succedeva: Safari lascia usare i sensori di movimento
  solo se la pagina chiede il permesso, e il sito di Google non lo chiede
  mai. Qui il permesso viene chiesto: tocchi «Consenti» e giochi come
  Gumball Tilt e l'elfo volante rispondono a come inclini il telefono,
  tenendolo in verticale.
- **Audio e tocchi funzionano meglio su iPhone.** I suoni partono quando
  devono, senza restare bloccati, e i tocchi sullo schermo rispondono
  come ci si aspetta.
- **I video che spiegano i giochi si guardano dentro il gioco.** Su
  iPhone partono senza audio e si chiudono con un tocco, senza uscire
  dalla pagina.
- **Nel villaggio la pagina scorre solo in verticale.** Anche se inizi a
  trascinare con il dito sopra la mappa, la pagina non si sposta di lato.
- **Il menu dei giochi continua a scorrere** quando lo riapri dopo essere
  tornato al villaggio da Santa Selfie o da un altro gioco.
- **Cerca Babbo Natale** — toccando i personaggi nella barra o sulla mappa
  non compare più il riquadro grigio di Safari su iPhone. Dopo **Gioca
  ancora**, la scelta della mappa resta aperta finché la mappa selezionata
  è pronta. A schermo intero, i riquadri dei personaggi sono un po' più
  grandi in verticale e più piccoli in orizzontale.
- **Quando chiudi la scheda, l'audio si spegne subito.** Niente musica
  che continua a suonare per qualche secondo dopo che sei uscito.
- **Punteggio e tempo stanno in alto a destra.** Così il centro dello
  schermo resta libero per giocare.
- **L'elfo volante è più comodo e più giusto.** La partita parte subito e
  si vede più campo di gioco. Guida l'elfo con le frecce, trascinando con
  il dito o inclinando il telefono; tocca lo schermo per lanciare un
  regalo. L'inclinazione si regola da sola a inizio partita. Se un regalo
  entra in un camino, conta davvero; caramelle e secondi extra si
  raccolgono quando l'elfo li tocca per davvero. In alto, la barra dei
  comandi non copre più gli oggetti da raccogliere.
- **In Code Boogie la spaccata ha il tempo giusto.** Prima l'elfo restava
  a terra troppo a lungo e perdeva il passo successivo. Ora la spaccata
  dura quanto gli altri passi e l'elfo si rialza in tempo.
  [Prova Code Boogie](https://belda4.github.io/santa-tracker/codeboogie.html)
- **In Mercator puoi trascinare la mappa ovunque.** Anche partendo da uno
  Stato già messo al suo posto, così arrivi ai pezzi che mancano.
- **Penguin Dash risponde meglio all'inclinazione.** La partita parte
  subito e il mare animato resta dentro lo schermo. Basta inclinare poco
  per sterzare, il pinguino cambia direzione in fretta e rallenta quando
  riporti il telefono nella posizione di partenza. All’inizio il gioco prende
  come centro la posizione in cui tieni il telefono appena si stabilizza.
  Se vuoi cambiarla, metti in pausa, tieni il telefono come preferisci e
  tocca il mirino. In pausa, il doppio tocco non fa più
  zoom per sbaglio.
- **In Gumball Tilt l'elfo in alto si vede tutto.** Sbatte le palpebre, si
  gira e guarda la partita, e su iPhone non viene più tagliato fuori
  dallo schermo. Nel livello 12, la stecca centrale è più corta per lasciare
  più spazio alle palline sulla sinistra.
- **In Jam Band il batterista è a tempo.** Prima il suo giro musicale era
  sfasato rispetto agli altri strumenti.
- **I caratteri di scrittura si vedono ovunque.** In alcuni giochi, come
  Matching e Gumball, mancavano e il testo usciva con caratteri anonimi.
- **Nessun tracciamento dei visitatori.** Ho tolto Google Analytics da
  tutte le pagine, quindi non serve nessun banner per i cookie. In
  [PRIVACY.md](PRIVACY.md) è scritto quali servizi esterni vengono ancora
  contattati, per esempio Google Maps per la mappa del viaggio.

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
