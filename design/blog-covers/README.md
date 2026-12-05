# Blog covers

Every post has a 1600×900 JPEG cover next to it (`content/blog/<slug>/cover.jpg`) and a `coverAlt` in each
language's frontmatter.

## Release posts: the card

A dark card with the WireCat mark, «Desktop», the version and a dark app screenshot, one per language
(`cover.jpg`, `cover.ru.jpg`, `cover.es.jpg`). [release-card.html](release-card.html) is the card;
[render.mjs](render.mjs) fills it, screenshots it with Playwright and writes JPEG quality 82.

```sh
node design/blog-covers/render.mjs wirecat-desktop-0-7 0.7 box 226,60,1179,656 \
  design/desktop-screenshots/png/wirecat-contacts-dark-{lang}-1440x900.png
```

- The screenshot path has `{lang}`; take the dark theme. [desktop-screenshots](../desktop-screenshots/MANIFEST.md)
  has showcase shots with made-up data.
- The crop is `left,top,width,height` in the screenshot's pixels. Cut the sidebar off, and keep MAX out of the en and
  es crops (MAX is shown only to Russian visitors).
- `box`: a framed screenshot centred on the right, for a wide strip. `bleed`: a big screenshot that runs off the
  right and bottom edges, for a whole page.

## Feature posts: the same card with its own words

A post about one feature, not a Desktop version, puts its topic where «Desktop» and the version go, so it does not
look like the release post next to it in the list. `--word` takes the small line in en, ru and es. The big line is the
second argument and shrinks to fit when it is longer than a version. `--accent green` swaps the violet for the site's
green, `--accent amber` for amber and `--accent blue` for light blue, so two feature posts next to each other in the list differ. The screenshot
path may be absolute. When no Desktop screen shows the feature, a terminal window with made-up output works too
(`people-joined-by-name`).

```sh
node design/blog-covers/render.mjs whats-new-calls "→ CRM" box 250,55,1222,457 \
  /path/to/recordings-run-{lang}.png --word "Calls,Звонки,Llamadas" --accent green
```

The shots for this one came from wirecat-desktop's `scripts/capture.mjs` on `?showcase&section=recordings`, dark, one
per language, with the call with Dana Ortiz opened.

## Articles: a generated picture

Articles use an image from OpenAI `gpt-image-2` (1536×1024, quality high), cropped to 16:9, resized to 1600×900,
JPEG quality 82–86. The prompt is in the commit that adds the cover. What worked:

- show the post's idea as objects (a comparison, a measurement), not a generic office or stack of paper;
- dark charcoal background with a faint violet tint, like the site;
- «no readable words, letters or numbers, no logos, no people»: the model draws broken text otherwise.
