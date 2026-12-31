# Silk Vision — Cosmetic & Oculoplastic Services (staging)

The hub page for cosmetic and oculoplastic care. The copy is the approved draft
of December 15, 2026, in the same order and word for word, less one procedure
the client asked to take out on December 16, with the client's changes of
December 31 (Upper and Lower Eyelid Blepharoplasty for "Lift", minimally
invasive eyelid lifts in the introduction, Dr. Lee's new bio paragraph). Only
the consultation calls, the concerns list and the Entropion and Ectropion links
are kept as calls to action; the design is new,
on the shared Silk Vision system (tokens, type, header, footer and call bar as
on the Entropion and Ectropion pages).

Staging URL: https://imageworksc.github.io/silk-vision/cosmetic-oculoplastic/

## Structure

```
index.html
css/   fonts → tokens → base → menu → components → sections → type → motion
js/main.js  js/menu.js
fonts/  images/  favicons
```

This page's own components are at the end of `css/components.css` ("The
cosmetic set"), in page order:

- `.wrap--read`, a centred 840px column, used by the services list and the
  introduction; its paragraphs stop at 720px, the reading width,
- `.topics`, ruled rows of a name and its jump links: the concerns list, and with
  `.topic--list` (icon, bulleted list) the services,
- `.eye`, the eye drawings. One eye in parts (the `eye-*` ids in the icon sheet
  of `index.html`), reused with a different area marked in plum,
- `.procs`, the procedures beside or under their drawing,
- `.finder`, the concerns list. Each concern links to the treatments on the page
  that answer it, and pointing at one lights its area on the drawing. CSS only,
- `.goal`, `.physician` (with `.physician__photo`), `.consult-phone`.

`.photo-slot` and `.proc__aka` are left only for version 2.

The FAQ answers in the JSON-LD match the page word for word; keep them in step.

## Version 2: floating menu

https://imageworksc.github.io/silk-vision/cosmetic-oculoplastic/v2/

`v2/index.html` is version 1 plus a menu that floats over the page: once the
services list has scrolled away it comes back at the side, marks the treatment
being read, and leaves after the concerns list. From 1920px the whole list is
open in the margin; from 1344px it is a strip of the three icons that opens it;
below that, a button with the current treatment's name. A click on a treatment,
there or in the services list, lights its background for about a second
once the page arrives. It uses the files above
plus `css/float-menu.css` and `js/float-menu.js`, which version 1 does not load.
The client chose version 1 on December 31, 2026. Version 2 has not had that
day's content changes, Dr. Lee's portrait or the cut calls to action, only the
menu labels; delete it, with `css/float-menu.css` and `js/float-menu.js`, once
it is no longer needed.

## Running inside Drupal

The field holds `main#sv-main` and the sticky call bar; the site keeps its own
header and footer. The theme's rules are answered in `css/base.css`.
This page has not been tested inside the live theme yet.

## Pending from the practice

- **Dr. Lee**: a larger original of his portrait (4:5, at least 900px wide).
  `images/dr-lee.jpg` is 304×380, cropped from the newsletter; swap the file and
  its `width`/`height` in `index.html`.
- **Concern to treatment pairs**: assembled from the page's copy, to be confirmed
  by a physician.
- **Meta description**: a draft made from the page's own copy.
- **Hero photograph**: `SV Eyelid Image.jpg` from silkvision.net (the eyelid
  malpositions article), 1000px wide. Ask for the original file for 4K screens.
- **Photographs**: eye close-up and consultation are stand-ins from the
  other Silk Vision pages; confirm or replace, and move to Cloudinary.
- **Share image**: `og:image`, for when the page is shared.
- **Go live**: remove the `noindex` meta tag.
