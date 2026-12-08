import { loadBasic } from "@tsparticles/basic"
import { type Container, tsParticles } from "@tsparticles/engine"
import { loadParticlesLinksInteraction } from "@tsparticles/interaction-particles-links"
import { loadInteractivityPlugin } from "@tsparticles/plugin-interactivity"

// tsParticles refuses new plugins once a container exists, so they register once per page.
let plugins: Promise<void> | undefined

/** The particle network behind the home hero (variant 9 of design/homepage-first-job/c-blocks/hero-bg2). */
export async function mountParticles(
  element: HTMLElement,
  dark: boolean,
  mobile: boolean,
): Promise<Container | undefined> {
  // Only what the slim bundle used for this network: the basic shapes and movers, and links between particles.
  plugins ||= loadBasic(tsParticles)
    .then(() => loadInteractivityPlugin(tsParticles))
    .then(() => loadParticlesLinksInteraction(tsParticles))
  await plugins
  // Light was tuned after review: pale lavender on white read as grey scratches, so it takes the brand blue.
  const dot = dark ? "#6a6ff0" : "#4b53f0"
  return tsParticles.load({
    element,
    options: {
      fullScreen: { enable: false },
      background: { color: "transparent" },
      detectRetina: !mobile,
      fpsLimit: mobile ? 20 : 30,
      particles: {
        number: { value: mobile ? 34 : dark ? 80 : 96 },
        paint: { color: { value: dot } },
        color: { value: dot },
        opacity: { value: dark ? 0.6 : 0.7 },
        size: { value: dark ? { min: 1.2, max: 2.6 } : { min: 1.4, max: 3 } },
        links: {
          enable: true,
          distance: mobile ? 110 : 150,
          color: dark ? "#4a4ec8" : "#6d73ee",
          opacity: dark ? 0.55 : 0.5,
          width: 1,
        },
        move: { enable: true, speed: 0.5, outModes: { default: "out" } },
      },
    },
  })
}
