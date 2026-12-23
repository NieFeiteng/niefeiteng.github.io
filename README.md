# Feiteng Nie

[Academic homepage](https://niefeiteng.github.io/) at Wuhan University.

This site uses the [HTML edition of Minimal Light](https://github.com/yaoyao-liu/minimal-light/tree/3786d5d480d2cfb1e384ae83bf43752998d78f80/html_source_file) by Yaoyao Liu. The original theme is released under CC0. The locally hosted Crimson Pro fonts come from [Fontsource](https://fontsource.org/fonts/crimson-pro) under the SIL Open Font License.

Edit the profile and paper entries in `index.html`. The avatar and illustrative diagrams live in `assets/img/`. Custom styles are in `assets/css/profile.css`.

Run `python3 -m http.server --bind 127.0.0.1 8000` in this directory and open <http://127.0.0.1:8000/> for a local preview. GitHub Pages publishes the root directory of the `main` branch.

## Private visitor map

In [Umami Cloud](https://cloud.umami.is/), use a personal workspace for `niefeiteng.github.io`. Only the public website ID goes in `data-website-id` on the `visits.js` script in `index.html`. Leave it empty to disable analytics. Never add a password, API key or dashboard share link to this repository.

To view the map, create a website board for this site in **Boards**, open **Design**, then add a row and select **Traffic → World map**. Keep both the board and website unshared. See [Umami's board guide](https://docs.umami.is/docs/design-a-board).

The homepage sends a [pageview](https://docs.umami.is/docs/api/sending-stats) on the production domain only. It skips browsers that signal Do Not Track or Global Privacy Control. Umami estimates [approximate location](https://docs.umami.is/docs/metric-definitions) from request information.

## Background music

“East Lake” is an original instrumental with soft keys and a string pad. The site hosts the track as `assets/audio/east-lake.mp3`. The player in `assets/js/music.js` loads the file only when the visitor presses play, then loops it until paused. Volume starts at 45% on browsers that support an adjustable media volume. On other devices, use the system volume controls.
