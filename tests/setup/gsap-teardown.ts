// fallow-ignore-file unused-file
import { afterAll } from 'vite-plus/test'

// The playground's scroll plugin registers ScrollTrigger, which starts a 250ms setInterval
// (_sync) that calls requestAnimationFrame. happy-dom tears its globals down when a test
// file ends, so a tick landing in the gap throws "requestAnimationFrame is not defined" as
// an unhandled error and fails CI (flaky, blamed on whichever file runs next).
afterAll(async () => {
  try {
    const { ScrollTrigger } = await import('gsap/ScrollTrigger')
    ScrollTrigger.disable(true, true) // clears the sync interval
  } catch {
    // ScrollTrigger was never initialised in this file: nothing to stop.
  }
})
