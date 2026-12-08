# Blog covers

Every post has one 1600×900 JPEG cover next to it (`content/blog/<slug>/cover.jpg`), at most 100 KB. The text on it
is English, and every language's frontmatter points to the same file (`cover: ./cover.jpg`) with a `coverAlt` in its
own language. Beside it, `cover-800.webp` is an 800px copy that phones load through `srcset`; `render.mjs` writes both.
The cover is also the post's link preview image (`og:image`).

```sh
node design/blog-covers/render.mjs                      # every post in covers.json
node design/blog-covers/render.mjs wirecat-desktop-0-7  # one post
```

[render.mjs](render.mjs) fills [cover.html](cover.html) with one row of [covers.json](covers.json), screenshots it
with Playwright and writes JPEG quality 82 (lower, down to 60, when the file would pass 100 KB). It prints a warning
when a font did not load or the picture runs past the edge.

## covers.json

One row per post. `sources` holds the line of the English `index.md` that every number on the cover comes from, as
the line number and a verbatim piece of that line, so the numbers can be checked against the post. `unsure` says
where the fact or its source is a judgement call.

- `kind: "article"`: paper with a sky (`sky`: `indigo`, `bluegrey`, `warm`, `greengrey`), a key word, a big number
  and a short line under it, and a dark card on the right with a small `table` or `terminal` copied from the post.
- `kind: "release"`: light lilac paper, the feature or «Desktop» and the version, and a screenshot (`shot`, a file
  and an optional `box` crop `[left, top, width, height]`) or a terminal from the post.
- `art`: a transparent ink and wash drawing from [art/](art/), placed against the card or screenshot. `at` is `top`
  (the drawing stands on the top edge), `bottom`, `under` (it starts at the bottom edge) or `side` (its top at the
  top edge). `x` and `y` move it in pixels from there, `w` is its width, `flip` mirrors it. The card moves up or down
  so the drawing stays inside the image.

[shots/](shots/) keeps screenshot crops cut from the old covers of posts that have no image of their own.

## The drawings

The cat and the mice come from OpenAI `gpt-image-2.6-sunburst` through the edits endpoint (`/v1/images/edits`) with
the approved sumi-e cat as the reference image, `background: "transparent"`, 1024×1024, quality high, about $0.065
each. They are cropped to the drawing and saved as WebP 480 px wide. What worked:

- the style and the cat named from the reference: black ink cat, big pointed ears, round eyes with cream whites,
  a blue (#2f37d9) watercolour apron with pencils in the pocket.
- the exact number of mice and «only these animals», or the model adds more.
- «no words, letters, numbers or logos»: the text on the cover comes from the HTML, never from the model.
- a straight edge the cat sits on, hangs from or peeks over, described as «not drawn», so the drawing fits the card.
