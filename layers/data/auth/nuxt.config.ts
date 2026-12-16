export default defineNuxtConfig({
  $meta: {
    name: 'auth',
  },

  extends: ['../../core'],

  modules: ['nuxt-auth-utils'],

  alias: {
    '#layers/auth': import.meta.dirname,
  },

  compatibilityDate: '2026-10-27',

  runtimeConfig: {
    // nuxt-auth-utils reads these env vars automatically. Sessions are sealed with
    // NUXT_APP_SECRET (0.6+) or NUXT_SESSION_PASSWORD (0.5).
    oauth: {
      github: {
        clientId: '', // env: NUXT_OAUTH_GITHUB_CLIENT_ID
        clientSecret: '', // env: NUXT_OAUTH_GITHUB_CLIENT_SECRET
      },
    },
  },
})
