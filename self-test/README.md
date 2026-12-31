# Silk Vision — Vision Correction Self-Test (staging)

The self-test as a page of its own. The questions, answers and notes are the
client's draft, word for word and in the same order; the design is new, on the
shared Silk Vision system (tokens, type and footer as on the Cosmetic &
Oculoplastic page). Neither version has a menu: in Drupal the site's own header
shows above the page, if one is wanted.

Staging URLs:

- Version 1, one question at a time (chosen by the client on December 31, 2026): https://imageworksc.github.io/silk-vision/self-test/
- Version 2, all the questions in a list: https://imageworksc.github.io/silk-vision/self-test/v2/

## Structure

```
index.html      version 1
v2/index.html   version 2; shares the CSS, JS and images of version 1
css/   fonts → tokens → base → components → sections → type → motion
       list (version 2 only)
js/main.js  js/self-test.js
fonts/  images/  favicons
```

The card is `.test`, at the end of `css/components.css`; the hero around it is
in `css/sections.css`.

## How it works

- One question at a time: nine, then the contact details. Without JavaScript
  the whole form shows, numbered.
- Tapping an answer moves on by itself where only one can be chosen. It does
  not with the keyboard, nor on question 3, which has an optional field.
- "None of the above" and "Not sure" clear the other answers, and the reverse.
- Questions can be skipped, as in the draft. The four contact fields are
  required and say what is wrong in words.
- Field names are the ones in the draft.

Past 1920px the page grows at half the rate of the screen, and no more than the
screen's height allows, so the card always fits (end of `css/sections.css`).
The Cosmetic & Oculoplastic page does the same.

Words added for the steps: "Question 1 of 9", "Last step", "Back", "Next", and
the messages under the contact fields.

Both versions share the hero photograph, `images/hero-slit-lamp-*.jpg`.

## Version 2: the list

The same form, words and field names, with every question in view. Each
question has its answers below it, in a centred 840px column. There is no card, progress bar, Back or Next, and nothing moves on
by itself. The rows are in `css/list.css`; `js/self-test.js` serves both
versions and leaves out the steps when the form has `.test--list`.

The client chose version 1 on December 31, 2026. Version 2 stays in the repo
for now; until it is deleted, a change to the questions has to be made in both
`index.html` files. To delete it, remove `v2/` and `css/list.css`, and the
`.test--list` branch of `js/self-test.js`.

## Pending

- **The form sends nothing.** `js/self-test.js` stops the submit on this
  preview; connect it to the Drupal form, with its reCAPTCHA.
- The approved confirmation message (a visible placeholder in brackets).
- The final URL, and redirects from the two current tests
  (`/lasik-self-evaluation-test`, `/evo-icl-self-evaluation-test`) and their
  Spanish versions.
- Hero photograph to Cloudinary; a share image (`og:image`).
- Remove `noindex` at launch.
