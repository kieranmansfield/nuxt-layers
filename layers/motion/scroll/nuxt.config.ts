export default defineNuxtConfig({
  $meta: { name: 'scroll' },

  extends: ['../../core', '../../design-system/visual'],

  alias: {
    '#layers/scroll': import.meta.dirname,
    '#layers/scroll/types': `${import.meta.dirname}/app/types`,
  },

  modules: ['v-gsap-nuxt'],

  vgsap: {
    composable: true,
  },

  compatibilityDate: '2026-10-27',

  build: {
    transpile: ['gsap'],
  },

  vite: {
    optimizeDeps: {
      include: ['locomotive-scroll'],
    },
  },
})
