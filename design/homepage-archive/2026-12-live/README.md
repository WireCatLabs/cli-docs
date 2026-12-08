# Home page as it was live in December 2026

A static copy of the wirecat.dev home that `main` rendered before the h1-hub home replaced it. Kept for history
and comparison only. The site does not serve this folder.

- Source: `lib/editorial/{en,ru,es}.json` and `lib/editorial/editorial.css` at `main` commit
  `3cc75e085e83912a5795206b39ed9011922463e2` (2026-12-07). Fonts from `lib/landing/fonts.css` at the same commit.
- Pages: [en.html](en.html), [ru.html](ru.html), [es.html](es.html). Each joins the snapshot's header, home and
  footer inside `.wirecat-editorial`, in the light theme. Images and fonts load from `public/` in this repository.
- Scripts are not included: menus, copy buttons, the calculator and the search sample do not work here.
