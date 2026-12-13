import { fileURLToPath } from 'node:url'
import MyModule from '../../../src/module'

export default defineNuxtConfig({
  modules: [MyModule],
  vuetify: {
    moduleOptions: {
      styles: {
        configFile: fileURLToPath(new URL('vuetify-settings.scss', import.meta.url)),
        // Global styles are imported by `layouts/vuetify.vue` only.
        global: false,
      },
    },
    vuetifyOptions: {
      icons: false,
    },
  },
})
