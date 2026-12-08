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
  const dot = dark ? "#6a6ff0" : "#9a9df2"
  return tsParticles.load({
    element,
    options: {
      fullScreen: { enable: false },
      background: { color: "transparent" },
      detectRetina: !mobile,
      fpsLimit: mobile ? 20 : 30,
      particles: {
        number: { value: mobile ? 30 : 80 },
        paint: { color: { value: dot } },
        color: { value: dot },
        opacity: { value: dark ? 0.6 : 0.5 },
        size: { value: { min: 1.2, max: 2.6 } },
        links: {
          enable: true,
          distance: mobile ? 110 : 150,
          color: dark ? "#4a4ec8" : "#a9acf2",
          opacity: 0.55,
          width: 1,
        },
        move: { enable: true, speed: 0.5, outModes: { default: "out" } },
      },
    },
  })
}
