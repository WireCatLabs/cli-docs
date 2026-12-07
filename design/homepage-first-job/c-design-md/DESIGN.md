# c-design-md: Ollama base, Cursor timeline, Raycast tiles

Built from the DESIGN.md files in `awesome-design-md (VoltAgent/awesome-design-md) design-md/`. Copy is the SPEC's, verbatim.

## From ollama/DESIGN.md (the base)

- White canvas end to end, no gradients, no shadows, no photos. Depth is a 1px hairline (`#e5e5e5`) or one dark
  surface.
- Black pill for the one primary action per screen (`Download WireCat Desktop`). The nav Download is an outline
  pill so the fold keeps one black pill (Iteration Guide, rule 6).
- Pills (`9999px`) for every button and link chip, 12px radius for cards. Nothing in between.
- Neutral greys for prose: ink, charcoal `#525252`, body (darkened to `#5f5f5f` for contrast), mute `#737373`.
- The terminal card with traffic-light dots is the only product preview. Here it holds the example.
- The 50/50 "automate your work" split carries the hero plus example on desktop. Ollama's home is one 720px
  column, but the SPEC needs the example beside the hero.
- The mascot slot above the H1 holds the WireCat monogram (the llama's role: the only ornament).
- "Your data stays yours" strip: a stroke-only lock icon, check-mark bullets, flat.
- The single inverted dark card goes to "For developers". The `npm i -g` command sits in Ollama's install pill there,
  because the SPEC hero has no install line.
- 88px section rhythm (56px on mobile), FAQ-style hairline rows for "Works with", one-row footer.
- Fonts: Ollama is SF Pro Rounded plus system sans plus system mono. Substitutes that the repo already ships: Onest
  (headings), Inter (body, the substitute Ollama's file names), JetBrains Mono (code).

## From cursor/DESIGN.md

- The agent timeline pills (uppercase 11px, pill radius) mapped to the SPEC trace only: Searching = the
  `wcat search all` line, Reading = "3 sources", Done = the answer. Thinking is dropped, the SPEC has no text for it.
- Pastels kept (mint, blue, gold) but with ink text on every pill. Cursor's white on gold `#c08532` is about 3:1 and
  fails, so Done uses a lighter gold `#e2b77a`.
- Not taken: the cream canvas, Cursor orange, the editorial display weight.

## From raycast/DESIGN.md

- App-icon tiles for Sources: 32px icon cell in a 48px tile, 8px radius, hairline border. Adapted to the light
  canvas. Real icon files from `public/logos` and `design/logos`. IMAP has no icon, so it gets a text cell.

## Brand

- WireCat lockup and mark from `design/logo/` (`#2f37d9` on light, the `-dark` lockup `#4b53f0` on dark). Purple
  shows only in the logo and the focus ring.
- Dark mode follows `prefers-color-scheme` (Ollama has none). Black icons (GitHub, Markdown) are inverted in dark.
