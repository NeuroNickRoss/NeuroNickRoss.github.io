# Work log

## 2026-12-17

### What was done
- Added five shoe cards to `projects.html`, newest first: Florida Frost (Brooks), Moms Butterfly Kicks, A$ Jordan 12 Restore, BabyGator, Miami Vibes.
- Added one resized cover photo per project in `img/` (1200px wide JPEGs, 150 KB to 680 KB each).
- Removed the "coming soon" placeholder line. Kept the commented-out card template.
- Created `README.md`, `TASKS.md`, and this log (none existed).
- Checked the page in Chrome through a local server: all five cards and images load, in the right order, dark theme only (light theme not checked).

### What is unfinished
- Cards have a title only. No description, year, or materials yet.
- Cover photos were my picks from contact sheets. You said to use them for now.

### Open questions or decisions for you
- The Florida Frost folder says "Brooks" but the shoes look like Nike Dunk Lows. Should the title say Brooks?
- The Jordan 12 cover crops the top shoe slightly. A different photo (`20241212_145853.jpg`) is another option.
- BabyGator's source photo was portrait; the card crops it to a landscape box.
- No automated tests exist for this static site; the only check was looking at the page.

### What you can learn
- `ffmpeg` can resize photos: `-vf "scale='min(1200,iw)':-2"` caps width at 1200px and keeps the shape, and `-q:v 4` sets JPEG quality. It was already installed, so no new package was needed.
- A contact sheet is many thumbnails tiled into one picture (`ffmpeg -vf tile=8x5`). It let me review about 115 photos in a few images.
- `python -m http.server` serves a folder over http, which Chrome needs because it will not open `file://` pages here.
- `loading="lazy"` on images makes the browser load them only when scrolled near, which keeps the page fast.
- The phone-synced folder (`CrossDevice`) was very slow to read because files come over the link on demand. The Google Drive copy was fast.
