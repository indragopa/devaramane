# Dr. Virupaksha Devaramane portfolio

A static, bilingual multi-page website. No build step or dependencies are required.

## Publish

Upload the contents of this folder to the root of a GitHub repository. In Settings → Pages, select Deploy from a branch and choose the main branch and root folder. Add `drdevaramane.in` as the custom domain in GitHub Pages and configure DNS as instructed by GitHub. Enable HTTPS once available. The canonical URLs and sitemap assume that domain.

To preview locally, run `python3 -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Editing

- `site.js` contains the English and Kannada content, book entries, links and page layouts.
- `style.css` contains design and responsive styling.
- `assets/hero.png` and `assets/emblem.png` are original AI-generated illustrations. The favicon is derived from the generated garden emblem.
- All 14 book covers use original edition artwork. See COVER-SOURCES.md for image credits and retailer links. The YouTube link points to the identified Dr Devaramane Talks channel.
- `assets/paper-garden.png`, `garden-listen.png`, `garden-care.png`, `garden-book.png`, and `garden-logo.png` are generated thematic art elements.
- The three portraits in assets were supplied for this website.
- The site uses system fonts and bundled Noto Sans Kannada. Language and theme preferences are stored in the visitor's browser.
- Pages render their content using JavaScript. Basic meta descriptions, canonical links, sitemap and a no-script contact fallback are included. For maximum search indexing and richer sharing, consider server-side rendering or pre-rendering and page-specific metadata in a future iteration.

- The paper fold artwork animates with scrolling and respects reduced-motion settings. Embedded YouTube videos require an internet connection and depend on YouTube allowing playback; direct video links are included as a fallback.

- Contact buttons open WhatsApp to +91 95388 86295 with a prefilled message in the selected language. Visitors can edit it before sending.
- The transparent paper-cut portrait is made from the supplied photograph with background segmentation. Paper edging and shadows are applied in CSS, without generating a new face. The sheet opening is driven by damped spring motion inspired by the supplied motion guide, and respects reduced-motion preferences.

## Paper Theatre
Open index.html to start. Scroll either way, use the diamond chapter buttons, or press Play. A wheel gesture or a touch pauses playback. With reduced motion enabled the chapters switch directly.

The paper shapes, bilingual scene selection and animation timeline live in film.js. The stage layout and folding layers are styled in film.css. No external animation libraries or video files are required. The standalone HTML preview uses compressed artwork and in-memory preferences. Deploy the full folder for the original image files and persistent preferences.
