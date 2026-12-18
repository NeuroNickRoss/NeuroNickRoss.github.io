# Work log

## 2026-12-17 (deleted photos)

### What was done
- Pulled the photo deletions made on GitHub (16 files: 8 photos and their thumbnails).
- Ran `node tools/gen-projects.js`, which removed those 8 figures: Florida Frost 30 -> 26 photos, Miami Vibes 39 -> 35. The other three project pages only picked up the new meta description text already in the generator.
- Added `tools/check-images.js`. It passed on the new pages, and failed as expected on the old Florida Frost page.

### What is unfinished
- Pages were not checked by eye in a browser.

### Open questions or decisions for you
- Deleted photos remain in the git history of this repo, so they can still be retrieved.

### What you can learn
- `git pull --ff-only` brings in remote commits only if no merge is needed, so it cannot create a surprise merge.

## 2026-12-17

### What was done
- Added five shoe cards to `projects.html`, newest first: Florida Frost, Butterfly Kicks, Jordan 12 Restoration, Baby Gator, Miami Vibes (titles as renamed on GitHub; the folder names were slightly different).
- Added one resized cover photo per project in `img/` (1200px wide JPEGs, 150 KB to 680 KB each).
- Removed the "coming soon" placeholder line. Kept the commented-out card template.
- Gave each project its own page (`florida-frost.html`, `moms-butterfly-kicks.html`, `jordan-12-restore.html`, `baby-gator.html`, `miami-vibes.html`) showing every photo grouped by date: 181 photos in total (30, 30, 67, 15, 39). The cards on `projects.html` now link to them.
- Each photo has a 480px thumbnail and a 1200px full copy under `img/<slug>/` (`img/` is about 44 MB). Clicking a thumbnail opens the full photo.
- Added `tools/resize-photos.sh` (resizes a folder of photos) and `tools/gen-projects.js` (writes the project pages from the photos in `img/<slug>/`).
- Jordan 12 photos came from the `2024*.jpg` files in `H:\My Drive\Alex` (67 photos). The Drive folder also holds unrelated Alex files, which I left out.
- Created `README.md`, `TASKS.md`, and this log (none existed).
- Checked the page in Chrome through a local server: all five cards and images load, in the right order, dark theme only (light theme not checked).

### What is unfinished
- Cards and project pages have titles and dates only. No descriptions, captions, or materials yet.
- No videos. They are many gigabytes (some 6 GB), over GitHub's 100 MB file limit. You chose to skip them for now.
- Cover photos were my picks from contact sheets. You said to use them for now.

### Open questions or decisions for you
- The Jordan 12 cover crops the top shoe slightly. A different photo (`20241212_145853.jpg`) is another option.
- BabyGator's source photo was portrait; the card crops it to a landscape box.
- No automated tests exist for this static site; the only check was looking at the page.

### What you can learn
- `ffmpeg` can resize photos: `-vf "scale='min(1200,iw)':-2"` caps width at 1200px and keeps the shape, and `-q:v 4` sets JPEG quality. It was already installed, so no new package was needed.
- A contact sheet is many thumbnails tiled into one picture (`ffmpeg -vf tile=8x5`). It let me review about 115 photos in a few images.
- `python -m http.server` serves a folder over http, which Chrome needs because it will not open `file://` pages here.
- `loading="lazy"` on images makes the browser load them only when scrolled near, which keeps the page fast.
- `tools/gen-projects.js` is a small page generator: it lists the photos in a folder, reads the date from each file name, and fills in an HTML template. Re-running it rewrites the project pages, so edit the script, not the generated pages.
- A thumbnail plus a full-size copy of each photo keeps the grid fast: the page loads small files and only fetches the big one on click.
- The phone-synced folder (`CrossDevice`) was very slow to read because files come over the link on demand. The Google Drive copy was fast.
