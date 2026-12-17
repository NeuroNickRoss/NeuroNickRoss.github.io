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
There are no automated tests. Check changes by opening each page and looking at it.

## Adding a project to the Projects page
1. Resize the photo to about 1200px wide and save it in `img/` (for example with `ffmpeg -i in.jpg -vf "scale='min(1200,iw)':-2" -q:v 4 img/name.jpg`).
2. Copy the commented-out card template in `projects.html`, fill it in, and put newest projects first.
