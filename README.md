# Custom Idea LLC — scroll-story site

Plain HTML/CSS/vanilla JS, 6 pages: Home, Services, Our Work, Reviews, FAQ, Get a quote.

**Edit pages in `src/`, then run `python3 build.py`.** The build writes the root .html files and gives every page the same head, header and footer (`src/partials/`). Don't edit the root .html files directly.

Link preview image: `assets/img/og-image.jpg` (1200×630), rendered from `src/og.html`:

    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=6000 --screenshot=og.png "file://$PWD/src/og.html"

Open with any static server:

    python3 -m http.server 4173   # then http://127.0.0.1:4173

- `index.html`: the page. All copy and contact info comes from the live customideallc.com.
- `css/styles.css`, `js/main.js`: sticky story, rAF-throttled scroll, crossfade + zoom, progress bar, form.
- `PROMPTS.md`: the 6 stage-photo prompts and the service-card prompt template.
- `scripts/make-webp.sh`: converts generated images to `assets/img/*.webp` (+ `-1000.webp` for phones).
- All 12 photos are generated (originals in `assets/img/generated/`). Missing images would show labelled placeholder slots.

## Portfolio version (2026-12-02)
- Repositioned as a portfolio for project managers, GCs and designers: no quote form, no reviews section.
- Drawing-set styling: sheet tags (A-100…A-501), spec captions and a title-block footer.
- Instagram: the 8 public posts are listed once in `js/main.js` (`IG_POSTS`). They show in a popup on every page and inline on Our Work. To add a post, paste its link at the top of that list.
- Reviews page has no reviews yet (none exist online). Paste real reviews where the comment in `src/pages/reviews.html` says.
- Quote form opens the visitor's email app with everything filled in. For direct submissions, connect Formspree or Netlify Forms.
- Work section uses the real photos from the old site (800px, a bit soft on large screens). Swap in higher-res job photos when available.

## Still to fill in
- Instagram: the live site's link goes to `@customidea_llc` but its label says `@customideas_llc`; this site uses the link's handle. Confirm.
- The email on the live site is a personal Gmail; consider a domain address.
