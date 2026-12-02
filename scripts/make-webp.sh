#!/bin/sh
# Usage: scripts/make-webp.sh path/to/stage-1.png [more files…]
# Writes assets/img/<name>.webp (1920px) and <name>-1000.webp (1000px).
# Card photos (card-*.png) get one 1600px .webp.
set -e
cd "$(dirname "$0")/.."
for f in "$@"; do
  n=$(basename "${f%.*}")
  case "$n" in
    card-*) cwebp -quiet -q 80 -resize 1600 0 "$f" -o "assets/img/$n.webp" ;;
    *) cwebp -quiet -q 80 -resize 1920 0 "$f" -o "assets/img/$n.webp"
       cwebp -quiet -q 78 -resize 1000 0 "$f" -o "assets/img/$n-1000.webp" ;;
  esac
  echo "ok  $n"
done
