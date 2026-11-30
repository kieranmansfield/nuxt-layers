export type ParallaxMotion = {
  speed: number
  direction: 'vertical' | 'horizontal'
  rotate: number
  scale: number
}

/** MotionParallax tween vars — only the properties that actually move, so GSAP leaves the rest. */
export function parallaxMotionVars({ speed, direction, rotate, scale }: ParallaxMotion) {
  const vars: { x?: number; y?: number; rotation?: number; scale?: number } = {}
  const travel = direction === 'vertical' ? speed * -200 : speed * 200
  if (travel !== 0) vars[direction === 'vertical' ? 'y' : 'x'] = travel
  if (rotate !== 0) vars.rotation = rotate
  if (scale !== 0) vars.scale = 1 + scale
  return vars
}

export type ParallaxPreset = 'subtle' | 'depth' | 'counter' | 'drift' | 'image' | 'turn'

/** A preset is any subset of the motion, plus `cover`: a constant scale that hides the edges. */
export type ParallaxPresetConfig = Partial<ParallaxMotion> & { cover?: number }

/** Shipped presets, also the app.config `scroll.parallaxPresets` defaults. */
export const PARALLAX_PRESETS: Record<ParallaxPreset, ParallaxPresetConfig> = {
  subtle: { speed: 0.1 },
  depth: { speed: 0.3 },
  counter: { speed: -0.2 },
  drift: { speed: 0.15, direction: 'horizontal' },
  image: { speed: 0.2, cover: 1.15 },
  turn: { speed: 0.1, rotate: 6 },
}

const PARALLAX_BASE: ParallaxMotion = { speed: 0.5, direction: 'vertical', rotate: 0, scale: 0 }

/** Base ← preset (app.config overrides first) ← explicitly passed props. */
export function resolveParallax(
  props: { [K in keyof ParallaxMotion]?: ParallaxMotion[K] | undefined } & {
    preset?: ParallaxPreset | undefined
  },
  configPresets: Partial<Record<ParallaxPreset, ParallaxPresetConfig>> = {}
): ParallaxMotion & { cover: number | undefined } {
  const preset = props.preset
    ? { ...PARALLAX_PRESETS[props.preset], ...configPresets[props.preset] }
    : {}
  return {
    speed: props.speed ?? preset.speed ?? PARALLAX_BASE.speed,
    direction: props.direction ?? preset.direction ?? PARALLAX_BASE.direction,
    rotate: props.rotate ?? preset.rotate ?? PARALLAX_BASE.rotate,
    scale: props.scale ?? preset.scale ?? PARALLAX_BASE.scale,
    cover: preset.cover,
  }
}
