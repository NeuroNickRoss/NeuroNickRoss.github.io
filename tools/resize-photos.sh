#!/bin/sh
# Resizes a folder of photos for a project page. Needs ffmpeg.
# Run from the repo root:  sh tools/resize-photos.sh <slug> "<source folder>" ["<file pattern>"]
# Example:                 sh tools/resize-photos.sh miami-vibes "/d/Miami Vibes shoes"
#
# For each photo it writes:
#   img/<slug>/<name>.jpg         1200px wide (opens when a photo is clicked)
#   img/<slug>/thumb/<name>.jpg    480px wide (shown in the grid)
# Photos that already exist are skipped, so it is safe to run again.

slug="$1"
src="$2"
pattern="${3:-*.jpg}"

mkdir -p "img/$slug/thumb"

for f in "$src"/$pattern; do
  # Drop the extension and any parentheses from the name, e.g. "x(0).jpg" -> "x0"
  name=$(basename "$f" | sed 's/\.[^.]*$//' | tr -d '()')
  ffmpeg -loglevel error -n -i "$f" -vf "scale='min(1200,iw)':-2" -q:v 5 "img/$slug/$name.jpg"
  ffmpeg -loglevel error -n -i "$f" -vf "scale='min(480,iw)':-2" -q:v 6 "img/$slug/thumb/$name.jpg"
done

echo "$slug: $(ls "img/$slug" | grep -c '\.jpg$') photos"
