import { describe, expect, it } from "vitest"
import { crossToolScenarios, parseScenario, scenarioPage } from "./scenarios.ts"
import { withScenarios } from "./sync.ts"

const file = [
  "---",
  "title: catch up after a day away",
  "goal: Know who waits on you.",
  "steps:",
  "  - run: tg review 'date>1d'",
  "    why: every message since <yesterday>",
  "look: who asked first",
  "---",
  "",
  "Nothing is marked read.",
  "",
].join("\n")

describe("parseScenario", () => {
  it("reads the guide fields and keeps the body for the site", () => {
    expect(parseScenario("catch-up.md", file)).toEqual({
      name: "catch-up",
      title: "catch up after a day away",
      goal: "Know who waits on you.",
      steps: [{ run: "tg review 'date>1d'", why: "every message since <yesterday>" }],
      look: ["who asked first"],
      body: "Nothing is marked read.",
    })
  })

  it("refuses a file the guide command would refuse", () => {
    expect(() => parseScenario("Catch_Up.md", file)).toThrow("lower case")
    expect(() => parseScenario("catch-up.md", file.replace("  - run: tg review 'date>1d'\n", ""))).toThrow("steps")
  })
})

describe("scenarioPage", () => {
  const scenario = parseScenario("catch-up.md", file)
  const wcat = parseScenario("person-brief.md", file.replace("tg review", "zm meetings context"))

  it("fences each command, escapes prose and names the guide command", () => {
    const page = scenarioPage({ name: "tg" }, [scenario], [wcat])
    expect(page).toContain('<a id="catch-up" />\n\n## Catch up after a day away')
    expect(page).toContain("1. ```sh\n   tg review 'date>1d'\n   ```\n\n   every message since &lt;yesterday>")
    expect(page).toContain("such as `tg personal …`")
    expect(page).toContain("`tg guide` lists them, and `tg guide catch-up` prints one")
    expect(page).toContain("In the terminal: `tg guide catch-up`")
    expect(page).toContain("(https://wirecat.dev/en/docs/wcat/scenarios#person-brief): `wcat guide person-brief`")
  })

  it("lists the sections above the first one only when there are more than three", () => {
    const more = ["a-one", "b-two", "c-three"].map((name) => ({ ...scenario, name }))
    expect(scenarioPage({ name: "tg" }, more)).not.toContain("**On this page:**")
    expect(scenarioPage({ name: "tg" }, more, [wcat])).toContain(
      "**On this page:**\n\n1. [Catch up after a day away](#a-one)\n2. [Catch up after a day away](#b-two)\n" +
        '3. [Catch up after a day away](#c-three)\n4. [Works with other tools](#works-with-other-tools)\n\n<a id="a-one" />',
    )
  })

  it("leaves out the profile line for a tool without profiles", () => {
    expect(scenarioPage({ name: "tg", profile: false }, [scenario])).not.toContain("tg personal")
  })

  it("links a wcat scenario only from the tools its steps run", () => {
    expect(crossToolScenarios("zm", [scenario, wcat])).toEqual([wcat])
    expect(crossToolScenarios("max", [scenario, wcat])).toEqual([])
  })
})

describe("withScenarios", () => {
  it("follows recipes, or closes the guides group when there are none", () => {
    expect(withScenarios(["---Start---", "index", "---Guides---", "usage", "recipes", "---Reference---"])).toEqual([
      "---Start---",
      "index",
      "---Guides---",
      "usage",
      "recipes",
      "scenarios",
      "---Reference---",
    ])
    expect(
      withScenarios(["---Start---", "index", "---Guides---", "usage", "mcp", "---Reference---", "commands"]),
    ).toEqual(["---Start---", "index", "---Guides---", "usage", "mcp", "scenarios", "---Reference---", "commands"])
  })
})
