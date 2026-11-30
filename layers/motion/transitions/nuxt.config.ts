export default defineNuxtConfig({
  $meta: { name: 'transitions' },

  extends: ['../../core'],

  alias: {
    '#layers/transitions': import.meta.dirname,
    '#layers/transitions/types': `${import.meta.dirname}/app/types`,
  },

  css: ['#layers/transitions/app/assets/css/transitions.css'],

  // The data-motion-js flag transitions.css relies on is set by core's head script.

  compatibilityDate: '2026-10-27',

  typescript: {
    typeCheck: false,
    strict: true,
  },
})
