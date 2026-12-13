import type { LocaleOptions, RtlOptions, VuetifyOptions } from 'vuetify'

export type DateAdapter = 'vuetify' | 'string' | 'date-fns' | 'moment' | 'luxon' | 'dayjs' | 'js-joda' | 'date-fns-jalali' | 'jalaali' | 'hijri' | 'custom'

/**
 * Date configuration.
 */
export interface DateOptions {
  /**
   * The date adapter.
   *
   * The adapter will be picked from the dependencies.
   * When multiple `@date-io/xxxx` libraries installed in your project,
   * you should specify the adapter otherwise an error will be thrown.
   *
   * If you want to use a custom adapter, configure `adapter: 'custom'`,
   * and then add a Nuxt plugin to configure the adapter using `vuetify:configuration` hook.
   *
   * @default 'vuetify'
   */
  adapter?: DateAdapter
  /**
   * Formats.
   *
   * Only serializable `Intl.DateTimeFormatOptions` values are supported here:
   * the date configuration is statically serialized to a virtual module, so
   * function-valued formats cannot be expressed (see #313, #331). Use a custom
   * date adapter if you need function formats.
   */
  formats?: Record<string, Intl.DateTimeFormatOptions>
  /**
   * Locales.
   *
   * When `@nuxtjs/i18n` Nuxt module is present, this option will be ignored, locales will be extracted from the available locales.
   */
  locale?: Record<string, any>
}

export type IconSetName = 'mdi' | 'fa' | 'fa4' | 'md' | 'mdi-svg' | 'fa-svg' | 'unocss-mdi' | 'custom'
export type IconFontName = 'unocss-mdi' | 'mdi' | 'fa' | 'fa4' | 'md'

export interface JSSVGIconSet {
  aliases?: Record<string, string>
}

export interface FontAwesomeSvgIconSet {
  /**
   * The libraries to import and register with the corresponding name.
   *
   * For example, to import free svg icons, `libraries` should be (the default):
   * `libraries: [[false, 'fas', '@fortawesome/free-solid-svg-icons']]
   *
   * Following with the example, the resulting import will be:
   * `import { fas } from '@fortawesome/free-solid-svg-icons'`
   *
   * @default [[false, 'fas', '@fortawesome/free-solid-svg-icons']]
   */
  libraries?: [defaultExport: boolean, name: string, library: string][]
}

export interface FontIconSet {
  name: IconFontName
  /**
   * Use CDN?
   *
   * - mdi: https://cdn.jsdelivr.net/npm/@mdi/font@5.x/css/materialdesignicons.min.css
   * - md:  https://fonts.googleapis.com/css?family=Material+Icons
   * - fa:  https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@latest/css/all.min.css
   * - fa4: https://cdn.jsdelivr.net/npm/font-awesome@4.x/css/font-awesome.min.css
   *
   * @default the corresponding CDN for the icon set
   */
  cdn?: string
}

export interface UnoCCSMdiIconSet {
  collapse?: string
  complete?: string
  cancel?: string
  close?: string
  delete?: string
  clear?: string
  success?: string
  info?: string
  warning?: string
  error?: string
  prev?: string
  next?: string
  checkboxOn?: string
  checkboxOff?: string
  checkboxIndeterminate?: string
  delimiter?: string
  sortAsc?: string
  sortDesc?: string
  expand?: string
  menu?: string
  subgroup?: string
  dropdown?: string
  radioOn?: string
  radioOff?: string
  edit?: string
  ratingEmpty?: string
  ratingFull?: string
  ratingHalf?: string
  loading?: string
  first?: string
  last?: string
  unfold?: string
  file?: string
  plus?: string
  minus?: string
  calendar?: string
}

export interface IconsOptions {
  /**
   * @default 'mdi'
   */
  defaultSet: IconSetName
  /**
   * The prefix for UnoCSS Preset Icons.
   *
   * @default 'i-'
   */
  unocssIconPrefix?: string
  /**
   * Override the default mdi icons.
   *
   * Icon names should include the prefix and the collection, for example:
   * - home: i-<collection>:<icon>
   */
  unocssIcons?: UnoCCSMdiIconSet
  unocssAdditionalIcons?: Record<string, string>
  sets?: IconFontName | IconFontName[] | FontIconSet[]
  svg?: {
    mdi?: JSSVGIconSet
    fa?: FontAwesomeSvgIconSet
  }
}

export type ComponentName = keyof typeof import('vuetify/components')
export type Components = false | ComponentName | ComponentName[]
export type DirectiveName = keyof typeof import('vuetify/directives')
export type Directives = boolean | DirectiveName | DirectiveName[]
export type LabComponentName = keyof typeof import('vuetify/labs/components')
export type LabComponents = boolean | LabComponentName | LabComponentName[]
export type VuetifyLocale = keyof typeof import('vuetify/locale')

/**
 * A CSS cascade-layer name for `cascadeLayers`. Vuetify 4's built-in layer
 * names are suggested for autocomplete, while any custom layer name is allowed.
 */
export type VuetifyCascadeLayer
  = | 'vuetify-core'
    | 'vuetify-components'
    | 'vuetify-overrides'
    | 'vuetify-utilities'
    | 'vuetify-final'
    // `string & {}` keeps the literal suggestions above for autocomplete while
    // still allowing arbitrary custom layer names.
    | (string & {})

export interface VOptions extends Partial<Omit<VuetifyOptions, | 'ssr' | 'aliases' | 'components' | 'directives' | 'locale' | 'date' | 'icons'>> {
  /**
   * Configure the SSR options.
   *
   * This option is only used when SSR is enabled in your Nuxt configuration.
   */
  ssr?: {
    clientWidth: number
    clientHeight?: number
  }
  aliases?: Record<string, ComponentName>
  /**
   * Do you need to configure some global components?.
   *
   * @default false
   */
  components?: Components
  /**
   * Configure the locale messages, the locale, the fallback locale and RTL options.
   *
   * When `@nuxtjs/i18n` Nuxt module is present, the following options will be ignored:
   * - `locale`
   * - `fallback`
   * - `rtl`
   * - `messages`
   *
   * The adapter will be `vuetify`, if you want to use another adapter, check `date` option.
   */
  locale?: Omit<LocaleOptions, 'adapter'> & RtlOptions
  /**
   * Include locale messages?
   *
   * When `@nuxtjs/i18n` Nuxt module is present, this option will be ignored.
   *
   * You can include the locales you want to use in your application, this module will load and configure the messages for you.
   */
  localeMessages?: VuetifyLocale | VuetifyLocale[]
  /**
   * Include the lab components?
   *
   * You can include all lab components configuring `labComponents: true`.
   *
   * You can provide an array with the names of the lab components to include.
   *
   * @see https://vuetifyjs.com/en/labs/introduction/
   *
   * @default false
   */
  labComponents?: LabComponents
  /**
   * Include the directives?
   *
   * You can include all directives configuring `directives: true`.
   *
   * You can provide an array with the names of the directives to include.
   *
   * @default false
   */
  directives?: Directives
  /**
   * Date configuration.
   *
   * When this option is configured, the `v-date-picker` lab component will be included.
   *
   * @see https://vuetifyjs.com/features/dates/
   * @see https://vuetifyjs.com/components/date-pickers/
   */
  date?: DateOptions
  /**
   * Include the icons?
   *
   * By default, `mdi` icons will be used via cdn: https://cdn.jsdelivr.net/npm/@mdi/font@5.x/css/materialdesignicons.min.css.
   *
   * @see https://vuetifyjs.com/en/features/icon-fonts/
   */
  icons?: false | IconsOptions
}

export interface MOptions {
  /**
   * Auto-import Vuetify composables.
   *
   * Pass an array of composable names to import only those, e.g. `['useDisplay', 'useTheme']`.
   *
   * @default true
   */
  importComposables?: boolean | string[]
  /**
   * Prefix Vuetify composables with `V` to avoid auto-import collisions:
   * - `useLocale` -> `useVLocale`
   * - `useDefaults` -> `useVDefaults`
   * - `useDisplay` -> `useVDisplay`
   * - `useLayout` -> `useVLayout`
   * - `useRtl` -> `useVRtl`
   * - `useTheme` -> `useVTheme`
   * - `useGoTo` -> `useVGoTo`
   *
   * - `'auto'` (default): prefix only the composables whose name is already
   *   registered by a Nuxt or Vue auto-import source. On Nuxt `>=4.5` this is
   *   `useLayout`, which Nuxt now ships as a built-in; on older versions
   *   nothing is prefixed. This is exactly the set Nuxt would report as
   *   `NUXT_B6002`.
   * - `true`: prefix every composable.
   * - `false`: prefix none. A remaining collision is reported by Nuxt itself.
   * - `string[]`: prefix exactly the listed names, e.g. `['useLocale', 'useTheme']`.
   *   The list is used as given and is not merged with the `'auto'` detection.
   *
   * @default 'auto'
   */
  prefixComposables?: boolean | 'auto' | string[]
  /**
   * Vuetify styles.
   *
   * If you are using Vuetify 3, you can only use the `configFile` option.
   *
   * The `colors` and `utilities` options are only available for Vuetify 4.
   *
   * @see https://vuetifyjs.com/en/styles/entry-points/#individual-modules
   * @see https://github.com/vuetifyjs/vuetify-loader/tree/master/packages/vite-plugin
   *
   * @default true
   */
  styles?: true | 'none' | {
    /**
     * Path to the custom Vuetify SASS configuration file.
     */
    configFile: string
    /**
     * Caching options forwarded to `@vuetify/unplugin-styles`.
     *
     * @default true
     */
    cache?: boolean | {
      path?: string
      sassOptions?: Record<string, unknown>
    }
    /**
     * @deprecated Use `styles.cache` instead.
     */
    experimental?: {
      cache?: boolean
    }
    /**
     * Add Vuetify's global styles to every page.
     *
     * Set to `false` to import them yourself, for example with
     * `import 'vuetify/styles'` in the layout that uses Vuetify. The global
     * styles are then compiled with `configFile` wherever you import them.
     * Component styles still load with the components that use them.
     *
     * @default true
     * @since v1.0.0
     */
    global?: boolean
  } | {
    /**
     * Include the standard colors palette?
     *
     * Ignored when `global` is `false`.
     *
     * @default true
     */
    colors?: boolean
    /**
     * Include the standard utilities?
     *
     * Ignored when `global` is `false`.
     *
     * @default true
     */
    utilities?: boolean
    /**
     * Add Vuetify's global styles (core, utilities, colors) to every page.
     *
     * Set to `false` to import them yourself, for example with
     * `import 'vuetify/styles'` in the layout that uses Vuetify. Component
     * styles still load with the components that use them.
     *
     * @default true
     * @since v1.0.0
     */
    global?: boolean
  }
  /**
   * Establishing CSS cascade-layer order, inlined into the SSR'd `<head>`.
   *
   * In treeshaking modes Vuetify's per-component styles are injected on demand,
   * each carrying its own `@layer vuetify-components { … }` block. Their order
   * is otherwise decided by injection sequence (non-deterministic in dev, chunk
   * order in prod), which can let `vuetify-core.reset` outrank component rules
   * (e.g. `<v-btn size="small">` renders at the wrong font-size). Declaring the
   * layer order once, before any component style is parsed, makes it
   * deterministic. See https://github.com/vuetifyjs/nuxt-module/issues/381.
   *
   * - **omit** (default) — inject Vuetify's order:
   *   `vuetify-core, vuetify-components, vuetify-overrides, vuetify-utilities, vuetify-final`.
   * - **`string[]`** — inject your own order, e.g. to slot a custom layer
   *   between Vuetify's (a flat `@layer` statement freezes the named layers
   *   contiguously, so a later-declared new layer can only append). Your list
   *   should include Vuetify's layers, or the race it fixes can reappear for
   *   any omitted layer.
   * - **`false`** — inject nothing; manage the cascade-layer order yourself.
   *
   * Vuetify 4 only — ignored on Vuetify 3 (layers are opt-in there, use
   * different names, and live under a single top-level `vuetify` layer) and
   * when `styles` is `'none'`.
   *
   * @since v1.0.0
   */
  cascadeLayers?: VuetifyCascadeLayer[] | false
  /**
   * Disable the modern SASS compiler and API.
   *
   * The module will check for `sass-embedded` dev dependency:
   * - if `disableModernSassCompiler` is enabled, the module will configure the legacy SASS compiler.
   * - if `sass-embedded` dependency is installed, the module will configure the modern SASS compiler.
   * - otherwise, the module will configure the modern SASS API and will enable [preprocessorMaxWorkers](https://vitejs.dev/config/shared-options.html#css-preprocessormaxworkers), only if not configured from user land.
   *
   * @https://vitejs.dev/config/shared-options.html#css-preprocessoroptions
   * @see https://vitejs.dev/config/shared-options.html#css-preprocessormaxworkers
   *
   * @default false
   * @deprecated Vite 7 supports only the modern SASS compiler and API.
   */
  disableModernSassCompiler?: boolean
  /**
   * Add Vuetify Vite Plugin `transformAssetsUrls`?
   *
   * @default true
   */
  includeTransformAssetsUrls?: boolean | Record<string, string[]>
  /**
   * Directives Vuetify Vite Plugin should ignore.
   *
   * @since v0.15.1
   */
  ignoreDirectives?: DirectiveName | DirectiveName[]
  /**
   * Automatically install rules plugin
   *
   * @since v0.19.0
   * @see https://vuetifyjs.com/en/features/rules/
   */
  enableRules?: boolean
  /**
   * Rules configuration.
   *
   * @since v0.19.0
   */
  rulesConfiguration?: {
    /**
     * Resolves import path for rules composable. Ignored since Vuetify 4.2.0.
     *
     * @default true
     */
    fromLabs?: boolean
    configFile?: string
  }
  /**
   * Vuetify SSR client hints.
   *
   * @see https://developer.mozilla.org/en-US/docs/Web/HTTP/Client_hints
   */
  ssrClientHints?: {
    /**
     * Should the module reload the page on first request?
     *
     * @default false
     */
    reloadOnFirstRequest?: boolean
    /**
     * Enable `Sec-CH-Viewport-Width` and `Sec-CH-Viewport-Height` headers?
     *
     * @see https://wicg.github.io/responsive-image-client-hints/#sec-ch-viewport-width
     * @see https://wicg.github.io/responsive-image-client-hints/#sec-ch-viewport-height
     *
     * @default false
     */
    viewportSize?: boolean
    /**
     * Enable `Sec-CH-Prefers-Color-Scheme` header?
     *
     * @see https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Sec-CH-Prefers-Color-Scheme
     *
     * @default false
     */
    prefersColorScheme?: boolean
    /**
     * The options for `prefersColorScheme`, `prefersColorScheme` must be enabled.
     *
     * If you want the module to handle the color scheme for you, you should configure this option, otherwise you'll need to add your custom implementation.
     */
    prefersColorSchemeOptions?: {
      /**
       * The name for the cookie.
       *
       * @deprecated Use `cookie.name` instead.
       * @default 'color-scheme'
       */
      cookieName?: string
      /**
       * Cookie attributes for the color scheme cookie.
       */
      cookie?: {
        /**
         * The name for the cookie.
         *
         * @default 'color-scheme'
         */
        name?: string
        /**
         * The domain for the color scheme cookie.
         *
         * Useful to share the cookie across subdomains, e.g. `.example.com`.
         *
         * @default undefined
         */
        domain?: string
        /**
         * Mark the cookie as `Secure`.
         *
         * Forced to `true` when `sameSite` is `'none'`.
         *
         * @default undefined
         */
        secure?: boolean
        /**
         * The `SameSite` attribute for the cookie.
         *
         * @default 'lax'
         */
        sameSite?: 'lax' | 'strict' | 'none'
      }
      /**
       * The name for the dark theme.
       *
       * @default 'dark'
       */
      darkThemeName?: string
      /**
       * The name for the light theme.
       *
       * @default 'light'
       */
      lightThemeName?: string
      /**
       * Use the browser theme only?
       *
       * This flag can be used when your application provides a custom dark and light themes,
       * but will not provide a theme switcher, that's, using by default the browser theme.
       *
       * @default false
       */
      useBrowserThemeOnly?: boolean
    }
    /**
     * Enable `Sec-CH-Prefers-Reduced-Motion` header?
     *
     * @see https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Sec-CH-Prefers-Reduced-Motion
     *
     * @default false
     */
    prefersReducedMotion?: boolean
  }
}

export interface VuetifyModuleOptions {
  moduleOptions?: MOptions
  /**
   * Vuetify options.
   *
   * You can inline the configuration or specify a file path:
   * `vuetifyOptions: './vuetify.options.ts'`
   *
   * The path should be relative to the root folder.
   */
  vuetifyOptions?: string | VOptions
}

export interface InlineModuleOptions extends Omit<VuetifyModuleOptions, 'vuetifyOptions'> {
  vuetifyOptions: VOptions
}

export interface ExternalVuetifyOptions extends VOptions {
  config?: boolean
}

/**
 * Request headers received from the client in SSR.
 */
export interface SSRClientHints {
  /**
   * Is the first request the browser hits the server?
   */
  firstRequest: boolean
  /**
   * The browser supports prefer-color-scheme client hints?
   */
  prefersColorSchemeAvailable: boolean
  /**
   * The browser supports prefer-reduced-motion client hints?
   */
  prefersReducedMotionAvailable: boolean
  /**
   * The browser supports viewport-height client hints?
   */
  viewportHeightAvailable: boolean
  /**
   * The browser supports viewport-width client hints?
   */
  viewportWidthAvailable: boolean
  prefersColorScheme?: 'dark' | 'light' | 'no-preference'
  prefersReducedMotion?: 'no-preference' | 'reduce'
  viewportHeight?: number
  viewportWidth?: number
  /**
   * The theme name from the cookie.
   */
  colorSchemeFromCookie?: string
  colorSchemeCookie?: string
}

export interface SSRClientHintsConfiguration {
  enabled: boolean
  viewportSize: boolean
  prefersColorScheme: boolean
  prefersReducedMotion: boolean
  prefersColorSchemeOptions?: {
    baseUrl: string
    defaultTheme: string
    themeNames: string[]
    cookieName: string
    cookieDomain?: string
    cookieSecure?: boolean
    cookieSameSite: 'lax' | 'strict' | 'none'
    darkThemeName: string
    lightThemeName: string
  }
}
