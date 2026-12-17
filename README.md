# Silk Vision — Navigation

Eight versions of a mega-menu navigation for [silkvision.net](https://www.silkvision.net/),
built from the practice's own colours, type and photography.

| Page | Panels |
| --- | --- |
| [index.html](https://imageworksc.github.io/silk-vision/) | Panels hang under their trigger as cards; each row has a one-line description |
| [simple.html](https://imageworksc.github.io/silk-vision/simple.html) | Same as index, with the descriptions removed |
| [full-width.html](https://imageworksc.github.io/silk-vision/full-width.html) | Floating panels up to 1500px wide; items in the header's column, photo block on the right set off by a hairline |
| [banner.html](https://imageworksc.github.io/silk-vision/banner.html) | Floating panels; the photo block runs flush to the panel's edges on a soft tint |
| [modern.html](https://imageworksc.github.io/silk-vision/modern.html) | Dark navy top bar, Poppins + Inter, mega panels as 940px floating cards closed by a deep navy block on the right, rows that rise in on opening; the nav underlines on hover, rows answer the pointer with a purple bar down their left edge, and buttons lift |
| [island.html](https://imageworksc.github.io/silk-vision/island.html) | A brand-blue strip with the phone and Book a consultation over a quiet white bar in the manner of wrangle.ai: logo left, tabs centred on the page, Contact as the one button; small white panels under their own tab laid out as columns, one per group, with Pay bill online and Special offers under Patients; names turn purple and step right on hover |
| [recommended.html](https://imageworksc.github.io/silk-vision/recommended.html) | island.html with the usability review applied: Book a consultation is the button in the bar, Contact is the last tab of the menu, the blue strip carries the phone, and the line under each row is 13px in a darker grey |
| [polished.html](https://imageworksc.github.io/silk-vision/polished.html) | The client's menu, word for word (11-11, then the later 08-19 file for Eye Care and Cosmetics), in the style of recommended: blue strip with Pay Bill Online, Special Offers and the phone; centred tabs with About, Patients and Contact as plain links; Book Your Free Consultation as the button; Vision Correction as Keep Your Lens (LASIK, PRK, EVO ICL, LASIK FAQ) and Lens Replacement (RLE with the lenses we use hung under it as a compact indented list, and See all lens options); Eye Care with Entropion and Ectropion; a Cosmetics panel (Eyelid Surgery, More Treatments, Cosmetics Overview, Meet Our Cosmetic Specialist); footer prompt in each panel. Panel colours and dividers are kept from the 11-11 menu: group headings purple on a pale purple tint, Lenses We Use in blue with a grey divider, a light blue rule down the lens list, light blue row hover, `#ececec` dividers. Items with no page of their own yet are plain text that still lights up on hover |

## Pages

| Page | What it is |
| --- | --- |
| [cosmetic-oculoplastic/](https://imageworksc.github.io/silk-vision/cosmetic-oculoplastic/) | Cosmetic & Oculoplastic Services, the hub page, with the polished menu. Own CSS, JS and [README](cosmetic-oculoplastic/README.md) |
| [cosmetic-oculoplastic/v2/](https://imageworksc.github.io/silk-vision/cosmetic-oculoplastic/v2/) | Version 2 of the same page, plus a floating menu of the services. Shares the CSS, JS and images of version 1 |
| [self-test/](https://imageworksc.github.io/silk-vision/self-test/) | Vision Correction Self-Test, one question at a time. Own CSS, JS and [README](self-test/README.md) |
| [self-test/v2/](https://imageworksc.github.io/silk-vision/self-test/v2/) | Version 2 of the self-test, all the questions in a list. Shares the CSS, JS and images of version 1 |

## Shared design

| Token | Value | Used for |
| --- | --- | --- |
| Brand blue | `#005894` / `#00365d` | Nav, item names |
| Purple | `#800080` | Actions only, never decoration |
| Mist / hairline | `#f2f7fb` / `#dbe7f1` | Hover wash, rules |
| Type | Montserrat (nav, headings), Poppins (body) | |
| Container | `1400px` / `max-width: 93%` | Matches the site grid |

All CSS is scoped to `#sv-header-wrap` / `.sv-*`, so any version can be dropped into the
live theme. index, simple, full-width and banner start with the same shared rules, and
full-width and banner add one section of their own at the end; modern, island, recommended and
polished have their own token set.

## In the Drupal theme

polished.html was checked inside the live Entropion page, with every stylesheet
the site loads and the theme's own header hidden. Three things in the theme
needed an answer in the menu's CSS, all scoped to it:

| Theme rule | Effect on the menu | Answer |
| --- | --- | --- |
| `#page-wrapper { overflow-x: hidden }` | The sticky header never stuck; it scrolled away with the page | `#page-wrapper:has(#sv-header-wrap) { overflow-x: clip }`, as on the Entropion page |
| `body { overflow-x: hidden !important; height: 100% }` | Opening the phone menu threw the page back to the top | `html.sv-lock body { overflow: visible !important }` while the menu is open |
| `html { font-size: 62.5% }`, `body { line-height: 1.5 }` | Labels inherited the theme's line height and moved by half a pixel | `font-size` and `line-height` set on `#sv-header-wrap` |

## Breakpoints

| Width | Behaviour |
| --- | --- |
| up to 1023px | Burger menu, panels open inline as an accordion |
| 1024px and up | Desktop menu, panels open on hover or click |
| 2400px and up | The whole header scales up in steps (1.25× to 2.67× at 5120px), so 4K and 5K screens at 100% scaling see it at its 1920px proportions |

## Files

- `index.html`, `simple.html`, `full-width.html`, `banner.html`, `modern.html`, `island.html`, `recommended.html`, `polished.html` — one self-contained page each
- `assets/` — logo and the photographs used in the panels
