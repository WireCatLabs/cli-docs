import { documentationFonts } from "./docs-fonts"

/** The heading font and the Inter body text used above the fold, without loading unused scripts. */
export function landingFonts(lang: string) {
  const headings = [
    "/fonts/gNMKW3F-SZuj7xmf-HY.woff2",
    ...(lang === "ru" ? ["/fonts/gNMKW3F-SZuj7xmb-HY6EQ.woff2"] : []),
  ]
  return [...headings, ...documentationFonts(lang)]
}
