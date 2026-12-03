import { motionPresetVars } from '../utils/motionPresetVars'

/**
 * Writes app.config `transitionsLayer.presets` to :root custom properties that transitions.css
 * reads, in the SSR head so the first paint already uses them.
 */
export default defineNuxtPlugin({
  name: 'transitions:motion-presets',
  setup() {
    const settings = useAppConfig().transitionsLayer?.presets
    if (!settings) return
    useHead({
      style: [{ key: 'motion-presets', textContent: `:root { ${motionPresetVars(settings)} }` }],
    })
  },
})
