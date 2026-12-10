import type { ComponentName, LabComponentName } from '../types'
import type { VuetifyNuxtContext } from '../utils/config'
import type { Plugin } from 'vite'
import { toKebabCase } from '../utils'
import { RESOLVED_VIRTUAL_VUETIFY_CONFIGURATION, VIRTUAL_VUETIFY_CONFIGURATION } from './constants'

interface ImportsResult {
  imports: string
  components: string
  aliases: string
  directives: string
  messages: string
}

export function vuetifyConfigurationPlugin (ctx: VuetifyNuxtContext) {
  return <Plugin>{
    name: 'vuetify:configuration:nuxt',
    enforce: 'pre',
    resolveId (id) {
      if (id === VIRTUAL_VUETIFY_CONFIGURATION) {
        return RESOLVED_VIRTUAL_VUETIFY_CONFIGURATION
      }
    },
    async load (id) {
      if (id === RESOLVED_VIRTUAL_VUETIFY_CONFIGURATION) {
        // Client-graph invalidation (the dev-SSR import edge below handles SSR).
        if (ctx.isDev && ctx.canHmrConfig) {
          for (const file of ctx.vuetifyFilesToWatch) {
            this.addWatchFile(file)
          }
        }
        const {
          directives: _directives,
          date: _date,
          icons: _icons,
          localeMessages: _localeMessages,
          components: _components,
          labComponents: _labComponents,
          ssr,
          aliases: _aliases,
          ...newVuetifyOptions
        } = ctx.vuetifyOptions
        if (ctx.isSSR) {
          (newVuetifyOptions as any).ssr = ssr ?? true
        }
        // remove i18n stuff: we don't need to send it to the client
        if (ctx.i18n && newVuetifyOptions.locale) {
          delete newVuetifyOptions.locale.rtl
          delete newVuetifyOptions.locale.locale
          delete newVuetifyOptions.locale.fallback
        }

        const result = await buildConfiguration(ctx)
        const deepCopy = result.messages.length > 0

        // Dev SSR only: a side-effect import gives vite-node a config-file ->
        // module edge so an edit re-evaluates this module (no restart). Gated to
        // `ssr` so the raw config never reaches the client; the value is unused.
        let configDepImports = ''
        if (ctx.isDev && ctx.canHmrConfig && this.environment?.name === 'ssr') {
          configDepImports = ctx.vuetifyFilesToWatch
            .map(file => `import ${JSON.stringify(file)}`)
            .join('\n')
        }

        return `${configDepImports}
${result.imports}

export const isDev = ${ctx.isDev}
export function vuetifyConfiguration() {
  const options = ${JSON.stringify(newVuetifyOptions)}
  ${result.directives}
  ${result.aliases}
  ${result.components}
  ${result.messages}
  return options
}
${deepCopy
          ? `function deepCopy(src,des) {
    for (const key in src) {
      if (typeof src[key] === 'object') {
        if (typeof des[key] !== 'object') des[key] = {}
        deepCopy(src[key], des[key])
      } else {
        des[key] = src[key]
      }
    }
  }
  `
          : ''
}
`
      }
    },
  }
}

// eslint-disable-next-line complexity
async function buildConfiguration (ctx: VuetifyNuxtContext) {
  const {
    componentsPromise,
    labComponentsPromise,
    logger,
    vuetifyOptions,
  } = ctx
  const {
    aliases,
    components,
    directives,
    localeMessages,
    labComponents,
    date: dateOptions,
  } = vuetifyOptions
  const config: {
    directives: string
    imports: string[]
    aliasEntries: string[]
    aliases: Record<string, ComponentName>
    components: Set<ComponentName>
    labComponents: Set<LabComponentName | '*'>
    messages: string
  } = {
    directives: '',
    imports: [],
    aliasEntries: [],
    aliases: aliases || {},
    components: new Set(components ? (Array.isArray(components) ? components : [components]) : []),
    labComponents: new Set(),
    messages: '',
  }

  // directives
  if (directives) {
    if (typeof directives === 'boolean') {
      config.imports.push('import * as directives from \'vuetify/directives\'')
      config.directives = 'options.directives = directives'
    } else {
      const useDirectives = Array.isArray(directives) ? [...new Set(directives)] : [directives]
      config.imports.push(useDirectives.map(d => `import {${d}} from 'vuetify/directives/${toKebabCase(d)}'`).join('\n'))
      config.directives = `options.directives = {${useDirectives.join(',')}}`
    }
  }

  // components
  const importMapComponents = await componentsPromise

  const componentsToImport = new Map<string, string[]>()
  for (const component of config.components) {
    const componentEntry = importMapComponents[component]
    const from = componentEntry?.from
    if (!from) {
      logger.warn(`Component ${component} not found in Vuetify.`)
      continue
    }

    const parts = from.split('/')
    if (parts.length < 2) {
      logger.warn(`Component ${component} not found in Vuetify, please report a new issue.`)
      continue
    }
    const bucket = parts[1]
    if (!bucket) {
      continue
    }

    if (!componentsToImport.has(bucket)) {
      componentsToImport.set(bucket, [])
    }

    const componentsArray = componentsToImport.get(bucket)!
    if (!componentsArray.includes(component)) {
      componentsArray.push(component)
    }
  }

  for (const [key, component] of Object.entries(config.aliases)) {
    const componentEntry = importMapComponents[component]
    const from = componentEntry?.from
    if (!from) {
      logger.warn(`Component ${component} not found in Vuetify.`)
      continue
    }

    const parts = from.split('/')
    if (parts.length < 2) {
      logger.warn(`Component ${component} not found in Vuetify, please report a new issue.`)
      continue
    }
    const bucket = parts[1]
    if (!bucket) {
      continue
    }

    if (!componentsToImport.has(bucket)) {
      componentsToImport.set(bucket, [])
    }

    const componentsArray = componentsToImport.get(bucket)!
    if (!componentsArray.includes(component)) {
      componentsArray.push(component)
    }

    config.aliasEntries.push(`'${key}': ${component}`)
  }

  for (const [from, componentsArray] of componentsToImport.entries()) {
    config.imports.push(`import {${Array.from(new Set(componentsArray)).join(',')}} from 'vuetify/components/${from}'`)
  }

  // lab components
  let addDatePicker = ctx.vuetifyGte('3.4.0')
    ? !Array.from(componentsToImport.values()).some(components => components.includes('VDatePicker'))
    : true

  if (labComponents) {
    const useLabComponents: LabComponentName[] = []
    if (typeof labComponents === 'boolean') {
      // Vuetify 4.4 promoted every lab component to core, leaving labs empty.
      if (Object.keys(await labComponentsPromise).length === 0) {
        logger.warn('Vuetify has no lab components: `labComponents: true` registers nothing, register the components you need with `components` instead.')
      } else {
        config.imports.push('import * as labsComponents from \'vuetify/labs/components\'')
        config.labComponents.add('*')
      }
      if (!ctx.vuetifyGte('3.4.0')) {
        addDatePicker = false
      }
    } else if (typeof labComponents === 'string') {
      useLabComponents.push(labComponents)
    } else if (Array.isArray(labComponents)) {
      useLabComponents.push(...labComponents)
    }

    if (useLabComponents.length > 0) {
      componentsToImport.clear()
      const importMapLabComponents = await labComponentsPromise
      const promotedToImport = new Map<string, string[]>()
      for (const component of useLabComponents) {
        const componentEntry = importMapLabComponents[component]
        const from = componentEntry?.from
        if (!from) {
          // Promoted from labs to core (e.g. VAvatarGroup/VHighlight/VProgress in 4.3, all of labs in 4.4):
          // register it from `vuetify/components` instead of dropping it.
          const bucket = importMapComponents[component]?.from?.split('/', 2)[1]
          if (bucket) {
            logger.warn(`Lab Component ${component} has been promoted to Vuetify core, move it from \`labComponents\` to \`components\`.`)
            if (!config.components.has(component as ComponentName)) {
              config.components.add(component as ComponentName)
              promotedToImport.set(bucket, [...(promotedToImport.get(bucket) ?? []), component])
            }
          } else {
            logger.warn(`Lab Component ${component} not found in Vuetify.`)
          }
          continue
        }

        const parts = from.split('/')
        if (parts.length < 2) {
          logger.warn(`Lab Component ${component} not found in Vuetify, please report a new issue.`)
          continue
        }
        const bucket = parts[1]
        if (!bucket) {
          continue
        }

        if (!componentsToImport.has(bucket)) {
          componentsToImport.set(bucket, [])
        }

        const componentsArray = componentsToImport.get(bucket)!
        if (!componentsArray.includes(component)) {
          componentsArray.push(component)
        }

        config.labComponents.add(component)
      }

      if (!ctx.vuetifyGte('3.4.0') && dateOptions && !addDatePicker) {
        const entry = componentsToImport.get('VDatePicker')
        if (entry) {
          entry.push('VDatePicker')
          // @ts-expect-error VDatePicker is on labs when version < 3.4
          config.labComponents.add('VDatePicker')
          addDatePicker = false
        }
      }

      for (const [from, componentsArray] of componentsToImport.entries()) {
        config.imports.push(`import {${Array.from(new Set(componentsArray)).join(',')}} from 'vuetify/labs/${from}'`)
      }
      for (const [from, componentsArray] of promotedToImport.entries()) {
        config.imports.push(`import {${Array.from(new Set(componentsArray)).join(',')}} from 'vuetify/components/${from}'`)
      }
    }
  }

  // include date picker only when needed
  if (dateOptions && addDatePicker) {
    let warn = true
    if (ctx.vuetifyGte('3.0.0')) {
      warn = false
      if (ctx.vuetifyGte('3.4.0')) {
        config.components.add('VDatePicker')
        config.imports.push('import {VDatePicker} from \'vuetify/components/VDatePicker\'')
      } else {
        // @ts-expect-error VDatePicker is on labs when version < 3.4
        config.labComponents.add('VDatePicker')
        config.imports.push('import {VDatePicker} from \'vuetify/labs/VDatePicker\'')
      }
    }

    warn && logger.warn('Unable to load Vuetify version from package.json, add VDatePicker to components or labComponents')
  }

  // components entry
  let componentsEntry = ''
  if (config.components.size > 0) {
    if (config.labComponents.size > 0) {
      componentsEntry = config.labComponents.has('*') ? `options.components = {${Array.from(config.components).join(',')},...labsComponents}` : `options.components = {${Array.from(config.components).join(',')},${Array.from(config.labComponents).join(',')}}`
    } else {
      componentsEntry = `options.components = {${Array.from(config.components).join(',')}}`
    }
  } else if (config.labComponents.size > 0) {
    componentsEntry = config.labComponents.has('*') ? 'options.components = {...labsComponents}' : `options.components = {${Array.from(config.labComponents).join(',')}}`
  }

  if (!ctx.i18n && localeMessages) {
    const useLocales = Array.isArray(localeMessages) ? [...new Set(localeMessages)] : [localeMessages]
    config.imports.push(`import {${useLocales.join(',')}} from 'vuetify/locale'`)
    config.messages = `
  options.locale = options.locale || {}
  options.locale.messages = options.locale.messages || {}
${useLocales.map(locale => {
  return `
  if ('${locale}' in options.locale.messages)
    deepCopy(options.locale.messages['${locale}'],${locale})

  options.locale.messages['${locale}'] = ${locale}
`
}).join('')}
`
  }

  return <ImportsResult>{
    imports: config.imports.length > 0 ? config.imports.join('\n') : '',
    components: componentsEntry,
    aliases: config.aliasEntries.length > 0 ? `options.aliases = {${config.aliasEntries.join(',')}}` : '',
    directives: config.directives,
    messages: config.messages,
  }
}
