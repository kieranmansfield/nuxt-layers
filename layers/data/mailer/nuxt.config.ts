export default defineNuxtConfig({
  $meta: {
    name: 'mailer',
  },

  extends: ['../../core'],

  alias: {
    '#layers/mailer': import.meta.dirname,
  },

  compatibilityDate: '2026-10-27',

  runtimeConfig: {
    mailerLayer: {
      resendApiKey: '', // env: NUXT_MAILER_LAYER_RESEND_API_KEY
      emailFrom: 'contact@example.com', // env: NUXT_MAILER_LAYER_EMAIL_FROM
      emailTo: '', // env: NUXT_MAILER_LAYER_EMAIL_TO
    },
  },
})

declare module '@nuxt/schema' {
  interface RuntimeConfig {
    mailerLayer?: {
      resendApiKey: string
      emailFrom: string
      emailTo: string
    }
  }
}
