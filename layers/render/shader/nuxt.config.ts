export default defineNuxtConfig({
  $meta: {
    name: 'shader',
  },

  compatibilityDate: '2026-10-27',

  extends: ['../canvas', '../../design-system/theming'],

  typescript: {
    typeCheck: false,
    strict: true,
  },

  css: ['#layers/shader/app/assets/css/shader.css'],

  alias: {
    '#layers/shader': import.meta.dirname,
    '#layers/shader/types': `${import.meta.dirname}/app/types`,
  },

  vite: {
    // Only reached from client-only Effect/* chunks; see the canvas layer's optimizeDeps note
    optimizeDeps: { include: ['@tresjs/post-processing/webgpu'] },
  },
})
