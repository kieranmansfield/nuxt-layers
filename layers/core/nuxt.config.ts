import { createRequire } from 'node:module'

// @nuxt/eslint is an optional peer: load it outside production only when the app has it
// installed, otherwise a consumer without it fails module resolution in dev/test builds.
const lintModules: string[] = []
if (process.env.NODE_ENV !== 'production') {
  try {
    createRequire(import.meta.url).resolve('@nuxt/eslint')
    lintModules.push('@nuxt/eslint')
  } catch {}
}

// @nuxt/image backs NuxtImg/NuxtPicture in visual (MediaPicture) and layout (Section presets).
// Without the module those resolve to Nuxt's stub, which throws a fatal 500. Load it whenever
// the app has it installed (it is a peer of the package).
const imageModules: string[] = []
try {
  createRequire(import.meta.url).resolve('@nuxt/image')
  imageModules.push('@nuxt/image')
} catch {}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  $meta: {
    name: 'core',
  },

  alias: {
    // More specific key first — Vite/vite-node's alias matcher is first-match-wins
    // (declaration order), not longest-prefix. '#layers/core' would otherwise
    // intercept '#layers/core/types/*' lookups before this entry is reached.
    '#layers/core/types': `${import.meta.dirname}/app/types`,
    '#layers/core': import.meta.dirname,
    '#types': `${import.meta.dirname}/../../types`,
  },

  // Base modules (always loaded)
  modules: [
    ...lintModules,
    '@nuxt/ui',
    ...imageModules,
    '@vueuse/nuxt',
    '@nuxtjs/device',
    // PWA module — disabled pending a decision on the PWA approach; useCache/usePWAInfo
    // stay in place, dormant, ready to re-enable.
    // ...(process.env.NODE_ENV === 'production' ? ['@vite-pwa/nuxt'] : []),
  ],

  css: ['#layers/core/app/assets/css/core.css'],

  // Follow the OS colour scheme; light when it can't be detected
  colorMode: {
    preference: 'system',
    fallback: 'light',
  },

  compatibilityDate: '2026-10-27',

  // Both values are Nuxt 4's defaults, set explicitly. Type checking runs outside the dev server:
  // `pnpm typecheck` (vue-tsc, CI) and the editor, plus `vp lint` type-aware rules. `typeCheck`
  // would need vite-plugin-checker, which isn't installed (its 0.14.1 bundled a TypeScript 6
  // that crashed on Nuxt's generated tsconfig.shared.json). Extra strictness flags live in the
  // playground's `typescript.tsConfig`, not here, because layer options merge into consumer apps.
  typescript: {
    typeCheck: false,
    strict: true,
  },

  vite: {
    build: {
      target: 'es2020',
    },
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      meta: [
        // No viewport entry: Nuxt injects `width=device-width, initial-scale=1` by default,
        // so declaring it here rendered a duplicate tag.
        // Opt page into browser's text-scale preference respecting default font size
        { name: 'text-scale', content: 'scale' },
      ],

      noscript: [
        // <noscript>JavaScript is required</noscript>
        { textContent: 'JavaScript is required' },
      ],

      // Motion components hide their "from" state only under this flag, so content stays
      // visible when JavaScript doesn't run. Inline and in <head>, so it's set before paint.
      // In core because more than one motion layer reads it (transitions, scroll), and scroll
      // doesn't extend transitions.
      script: [{ key: 'motion-js', innerHTML: "document.documentElement.dataset.motionJs = ''" }],
    },
  },

  // PWA configuration — dormant while @vite-pwa/nuxt is disabled above.
  // pwa: {
  //   workbox: {
  //     globPatterns: ['**/*.{js,css,html,ico,png,svg,webp,woff,woff2}'],
  //     globIgnores: ['**/node_modules/**/*', 'sw.js', 'workbox-*.js'],
  //   },
  // },
})
