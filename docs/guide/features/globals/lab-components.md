---
outline: deep
---

# Lab Components

::: info
The module supports auto-import for [labs components](https://vuetifyjs.com/en/labs/introduction/), allowing you to use them on demand.
:::

The module supports Vuetify [labs components](https://vuetifyjs.com/en/labs/introduction/) via the `vuetifyOptions.labsComponents` module option, designed for a better developer experience.

You can register all lab components or only the ones you need. Please check the [lab component definition](https://github.com/vuetifyjs/nuxt-module/blob/main/packages/vuetify-nuxt-module/src/types.ts#L145-L146) for more details.

::: warning Vuetify 4.4+
Vuetify 4.4 promoted every lab component to the core framework, so `vuetify/labs` is empty:
- `labComponents: true` registers nothing (the module logs a warning).
- a component listed in `labComponents` that is now in core (for example `VSplitBtn` or `VMaskInput`) is registered from `vuetify/components`, with a warning to move it to [`components`](/guide/features/globals/global-components).
:::

## Examples

### Registering all the lab components

Here is an example of registering all Vuetify lab components:
::: code-group

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  modules: ['vuetify-nuxt-module'],
  vuetify: {
    vuetifyOptions: {
      labComponents: true
    }
  }
})
```

:::

### Registering single lab component

Here is an example of registering a single Vuetify lab component using either the singular name or array notation:
::: code-group

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  modules: ['vuetify-nuxt-module'],
  vuetify: {
    vuetifyOptions: {
      labComponents: 'VDataTable' // or ['VDataTable']
    }
  }
})
```

:::

### Registering multiple lab components

Example registering multiple Vuetify lab components, use array notation:
::: code-group

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  modules: ['vuetify-nuxt-module'],
  vuetify: {
    vuetifyOptions: {
      labComponents: ['VDataTable', 'VDatePicker']
    }
  }
})
```

:::
