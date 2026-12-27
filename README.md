# Santa Tracker — fixed for iPhone

**[▶ Play in English](https://belda4.github.io/santa-tracker/en/)** · **[▶ Gioca in italiano](https://belda4.github.io/santa-tracker/)**

No account, no download: open the link and play in the browser.

![Santa's Village](images/og/village.png)

Google's Santa Tracker is a Christmas classic, but on iPhone and iPad its
tilt games never moved: Safari only delivers motion and orientation data
after the page asks for permission with
`DeviceOrientationEvent.requestPermission()`, and the official site never
calls it. This build asks for that permission, so tilting your iPhone
actually plays the game.

## What's fixed

- **Tilt controls on iOS Safari** — Gumball Tilt, Elf Glider and the other
  motion games respond to tilting, in portrait, after tapping **Allow**
  when Safari asks for motion and orientation access.
- **Elf Glider** — presents dropped into chimneys register reliably,
  candies and time pickups match the elf you see, and audio stops cleanly
  when you close or switch tabs.
- **Mercator** — regions stay draggable by touch after the first level.
- **Audio, touch and orientation** fixes across the village.
- **Live Santa tracker** on by default, and no cookie banner.

| Gumball Tilt | Elf Glider |
|---|---|
| ![Gumball Tilt](images/og/gumball.png) | ![Elf Glider](images/og/glider.png) |
| [Play](https://belda4.github.io/santa-tracker/en/gumball.html) | [Play](https://belda4.github.io/santa-tracker/en/glider.html) |

## Play on iPhone

1. Open [the English version](https://belda4.github.io/santa-tracker/en/)
   (or [the Italian one](https://belda4.github.io/santa-tracker/)) in Safari.
2. Pick a tilt game such as Gumball Tilt.
3. Tap **Allow** when Safari asks for motion and orientation access.
4. Tilt your phone to play.

---

## In italiano

**[▶ Gioca ora](https://belda4.github.io/santa-tracker/)** · [English version](https://belda4.github.io/santa-tracker/en/)

È il Santa Tracker completo di Google, con le correzioni per iPhone e iPad:
sul sito ufficiale i giochi con l'inclinazione non si muovevano, perché
Safari consegna i dati di movimento solo dopo che la pagina chiede il
permesso, e il sito ufficiale non lo chiedeva mai. Qui il permesso viene
chiesto: tocca **Consenti** e inclina il telefono per giocare. Corretti
anche elfo volante (regali nei camini, raccolte, audio alla chiusura),
Mercator (trascinamento touch dopo il primo livello), audio e orientamento.
Tracker di Babbo Natale dal vivo attivo di default, niente banner cookie.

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
