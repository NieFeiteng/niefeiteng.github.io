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

The player tries to start music on page load at 20% volume. Devices with system-managed audio use the device volume. If the browser blocks autoplay, the player retries on the first eligible click or tap. Pausing the music keeps it paused until the visitor presses play.

Each page load picks a random starting concerto. When browser storage is available, the player saves just the previous starting season locally to avoid repeating it on the next visit. From that point the music follows Spring → Summer → Autumn → Winter → Spring. Use the next button to change seasons.

### Seasonal photographs

The page loads the selected season’s lake photograph from `assets/img/seasons/` and changes it with the player. The photographs come from Pexels · [Spring](https://www.pexels.com/photo/trees-on-the-shore-reflecting-in-the-water-17984388/) · [Summer](https://www.pexels.com/photo/mountains-beside-lake-538509/) · [Autumn](https://www.pexels.com/photo/stunning-autumn-mountain-lake-landscape-30157259/) · [Winter](https://www.pexels.com/photo/snow-covered-mountain-reflected-in-the-lake-19185841/).

### Seasonal animations

Cherry blossoms, fireflies, golden maple leaves and snowflakes follow the selected concerto even before playback starts. The sparkle button toggles animation independently of audio. The browser remembers this choice locally. With reduced motion enabled, the page shows only the still photograph. On narrow screens the animation stays in the photo above the profile.

### Recording credits

[The Four Seasons (Vivaldi)](https://freemusicarchive.org/music/John_Harrison_with_the_Wichita_State_University_Chamber_Players/The_Four_Seasons_Vivaldi/) by Antonio Vivaldi, performed by John Harrison, violin, and the Wichita State University Chamber Players, conducted by Robert Turizziani. Recorded live at Wiedemann Recital Hall on 6 February 2000. Recording © John Harrison.

The original recordings and the MP3s in `assets/audio/` are licensed under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Each file joins the three movements of one concerto in their original order, with a low-cut filter, loudness adjustment and fading at the edges to reduce applause. The audio license applies to these recordings.
