import { SPRING_PRESETS, type SpringPreset, type SpringScale } from './utils/spring'

export default defineAppConfig({
  animationsLayer: {
    // `spring` preset multipliers on each component's own stiffness/damping; override one key
    // to retune it site-wide
    springs: SPRING_PRESETS,
  },
})

declare module '@nuxt/schema' {
  interface AppConfigInput {
    animationsLayer?: {
      springs?: Partial<Record<SpringPreset, Partial<SpringScale>>>
    }
  }
}
