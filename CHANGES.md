# Changes and attribution

This build is derived from [google/santa-tracker-web](https://github.com/google/santa-tracker-web).
The original code is Apache 2.0; original artwork and audio are CC BY 4.0.
See [LICENSE](LICENSE), [third-party notices](notices.html) and the license
files next to the [bundled fonts](static/app/fonts/). Tracker place photos
are supplied by Google Maps contributors.

- The tracker runs on a shared 25-hour clock and includes the December 24
  wait in arrival estimates. Localized route data falls back to English
  before the bundled Italian route. The Esri fallback includes source credits.
- Motion controls ask for iOS permission; Elf Glider and Penguin Dash wait
  for a touch to start. Penguin Dash centers after the device stabilizes;
  landscape axes and the desktop rotation prompt were corrected.
- The town, menu and games have layout, accessibility, audio and loading
  fixes. The modified upstream illustration is
  `static/app/scenes/gumball/img/toppipe.svg`: the artwork was adapted for
  the blinking and turning elf, and the level 12 gap was widened in code.
- Language navigation covers all variants, including changing language in
  the installed app. Install instructions distinguish iOS and macOS; the
  retro page and paths for browsers without JavaScript are usable again.
- Fonts are served locally. Speed Sketch was retired, drawing recognition
  requests were removed, and the footer identifies the unofficial project.
- Static checks cover localized pages, dependencies, script syntax and the
  no-Analytics requirement; clock tests cover the Christmas Eve wait.
- Storage writes fall back to memory when the browser blocks them,
  malformed query strings no longer stop routing, and Snowbox explains
  when WebGL is unavailable instead of staying black.

## Open licensing checks

The live build uses the upstream laugh asset. The review identified six
older laugh clips reportedly extracted from videos in commit `97b8f238`;
verify their provenance before treating them as covered by the upstream
license. Removing files from an earlier commit would require a separate
history rewrite.

The [Google Maps Platform Terms](https://cloud.google.com/maps-platform/terms)
restrict use in services directed to children under COPPA. Whether this
family-oriented site falls in that category needs separate review.
