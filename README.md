# Nick Ross personal site

Static personal website (GitHub Pages) with a home page, a Projects page, and an Alex page.

## Pages
- `index.html`: home page (research, publications, news, contact)
- `projects.html`: personal projects outside the PhD, currently custom shoes
- `alex.html`: family blog and gallery (the story section is built by `node tools/gen-alex.js`)

## Setup
No build step or dependencies. The site is plain HTML, CSS, and JS.

## Run it
Chrome only opens http addresses, so serve the folder locally:

    python -m http.server 8123 --bind 127.0.0.1

Then open http://127.0.0.1:8123/projects.html

## Tests
Check that no page points to a missing photo and every photo has a thumbnail:

    node tools/check-images.js

Also open each changed page and look at it.

## Removing a project photo
Delete both `img/<slug>/<photo>` and `img/<slug>/thumb/<photo>`, then run `node tools/gen-projects.js` and the check above. Otherwise the project page shows a broken image.

## Adding a project to the Projects page
Each project has a card on `projects.html` and its own page (for example `florida-frost.html`) showing all its photos by date.
1. Pick a short lowercase name for the project, the "slug" (for example `florida-frost`).
2. Resize the project's photos (needs `ffmpeg`): `sh tools/resize-photos.sh <slug> "<photo folder>"`. This fills `img/<slug>/` with full-size and thumbnail copies.
3. Save one cover photo as `img/<slug>.jpg` (about 1200px wide).
4. Add the project to the list at the top of `tools/gen-projects.js`, then run `node tools/gen-projects.js` to write `<slug>.html`.
5. Copy a card in `projects.html`, point it at `<slug>.html` and the cover photo, and put newest projects first.

Videos are not hosted here (GitHub Pages limits files to 100 MB). Upload them to YouTube and embed them, as `alex.html` does.
