export default defineNuxtConfig({
  compatibilityDate: '2024-08-15',
  modules: ['vuetify-nuxt-module'],
  $production: {
    postcss: {
      plugins: {
        cssnano: {
          preset: ['default', { normalizeWhitespace: false }],
        },
      },
    },
  },
})
