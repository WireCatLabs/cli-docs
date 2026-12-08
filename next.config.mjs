import { readFileSync } from "node:fs"
import { createMDX } from "fumadocs-mdx/next"
import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js"
import { publicSiteOrigin } from "./lib/site-origin.mjs"

publicSiteOrigin(JSON.parse(readFileSync(new URL("./site.config.json", import.meta.url), "utf8")).url)

const withMDX = createMDX()

/** @type {import('next').NextConfig} */
const config = {
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
  // Source maps for prerender errors cost memory in every worker while it renders the 3283 pages.
  enablePrerenderSourceMaps: false,
  // Next starts one worker per core but one, about 23 here, each 1 to 2 GB, and several agents build at once on one
  // machine. On CI's 4 cores and 16 GB, Next's default of 3 workers with 8 pages each in flight sometimes ran out of
  // memory, most likely, and stalled the deploy at its 50-minute limit.
  // CI keeps no .next/cache between runs: with one page changed a warm cache compiled in 102 s against 108 s cold
  // (2026-12-07), less than restoring and saving its 340 MB would cost, so CI skips writing it.
  // The site has two root layouts ((root) and [lang]), so only global-not-found gives every unmatched address one 404.
  experimental: {
    globalNotFound: true,
    ...(process.env.CI
      ? { cpus: 2, staticGenerationMaxConcurrency: 4, turbopackFileSystemCacheForBuild: false }
      : { cpus: 4 }),
  },
}

// The dev server serves the agent files from route.dev.ts; `next build` leaves those routes out and the deploy copies
// in what scripts/agent-files.ts wrote (lib/agent-files.ts says why).
export default (phase) =>
  withMDX(
    phase === PHASE_DEVELOPMENT_SERVER ? { ...config, pageExtensions: ["dev.ts", "tsx", "ts", "jsx", "js"] } : config,
  )
