import type { MotionPresetSettings } from '#layers/core/app/types/motion'

import { TRANSITIONS_PRESET_DEFAULTS } from './utils/motionPresetVars'

export default defineAppConfig({
  // Retunes every motion preset at once (MotionTransition, MotionStaggered): travel distance,
  // scale and blur amounts, and the default duration and ease. Explicit props still win.
  transitionsLayer: { presets: TRANSITIONS_PRESET_DEFAULTS },
})

declare module '@nuxt/schema' {
  interface AppConfigInput {
    transitionsLayer?: { presets?: MotionPresetSettings }
  }
}
