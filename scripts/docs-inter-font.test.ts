import { createHash } from "node:crypto"
import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import source from "../public/fonts/docs-inter/SOURCE.json"

const directory = "public/fonts/docs-inter"
// WOFF2 table directory index order, from the WOFF2 specification.
const knownTags = (
  "cmap head hhea hmtx maxp name OS/2 post cvt_ fpgm glyf loca prep CFF_ VORG EBDT EBLC gasp hdmx kern LTSH PCLT " +
  "VDMX vhea vmtx BASE GDEF GPOS GSUB EBSC JSTF MATH CBDT CBLC COLR CPAL SVG_ sbix acnt avar bdat bloc bsln cvar " +
  "fdsc feat fmtx fvar gvar hsty just lcar mort morx opbd prop trak Zapf Silf Glat Gloc Feat Sill"
).split(" ")

const tableTags = (bytes: Buffer) => {
  const count = bytes.readUInt16BE(12)
  let offset = 48
  const readBase128 = () => {
    let value = 0
    for (let index = 0; index < 5; index++) {
      const byte = bytes[offset++]
      value = value * 128 + (byte & 0x7f)
      if (!(byte & 0x80)) return value
    }
    throw new Error("bad UIntBase128")
  }
  const tags: string[] = []
  for (let index = 0; index < count; index++) {
    const flags = bytes[offset++]
    let tag = knownTags[flags & 0x3f]
    if ((flags & 0x3f) === 63) {
      tag = bytes.toString("latin1", offset, offset + 4)
      offset += 4
    }
    readBase128()
    const transform = flags >> 6
    const glyphTable = tag === "glyf" || tag === "loca"
    if (glyphTable ? transform === 0 : transform !== 0) readBase128()
    tags.push(tag)
  }
  return tags
}

describe("docs Inter font", () => {
  for (const file of source.files) {
    const bytes = readFileSync(`${directory}/inter-${file.subset}.woff2`)

    it(`${file.subset} matches its recorded hash`, () => {
      expect(createHash("sha256").update(bytes).digest("hex")).toBe(file.sha256)
    })

    // Without prep, Chromium on Linux spread letters apart at 12 to 15px above weight 400.
    it(`${file.subset} is variable and carries a prep table`, () => {
      expect(tableTags(bytes)).toEqual(expect.arrayContaining(["fvar", "gvar", "prep"]))
    })
  }
})
