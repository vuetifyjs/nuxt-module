import { fileURLToPath } from 'node:url'
import { $fetch, setup } from '@nuxt/test-utils'
import { describe, expect, it } from 'vitest'
import { addsGlobalStyles } from '../src/utils/styles'

describe('addsGlobalStyles', () => {
  it.each([
    [true, true],
    [undefined, true],
    [{ configFile: 'settings.scss' }, true],
    [{ colors: false, utilities: false }, true],
    [{ global: true }, true],
    ['none', false],
    [false, false],
    [{ configFile: 'settings.scss', global: false }, false],
    [{ global: false }, false],
  ])('styles: %j → %s', (styles, expected) => {
    expect(addsGlobalStyles(styles as never)).toBe(expected)
  })
})

/** CSS the server-rendered page applies: inline `<style>` blocks and linked stylesheets. */
async function pageCss (path: string): Promise<string> {
  const html = await $fetch<string>(path)
  const inline = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1])
  const hrefs = [...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*>/g)]
    .map(m => /href="([^"]+)"/.exec(m[0])?.[1])
    .filter((href): href is string => !!href)
  const linked = await Promise.all(hrefs.map(href => $fetch<string>(href, { responseType: 'text' })))
  return [...inline, ...linked].join('\n')
}

describe('styles: { configFile, global: false }', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('fixtures/styles-global', import.meta.url)),
  })

  it('adds no Vuetify styles to a page outside the Vuetify layout', async () => {
    const css = await pageCss('/')
    expect(css).not.toMatch(/\.v-btn\b/)
    expect(css).not.toMatch(/Comic Sans|Roboto/)
    expect(css).not.toContain('vuetify.settings.scss')
  })

  it('compiles the layout\'s `vuetify/styles` import with the settings file', async () => {
    const css = await pageCss('/scoped')
    expect(css).toContain('Comic Sans MS')
  })

  it('compiles a `vuetify/styles/core` import with the settings file', async () => {
    const css = await pageCss('/core')
    expect(css).toContain('Comic Sans MS')
    expect(css).not.toMatch(/"?Roboto"?,\s*sans-serif/)
  })

  it('compiles component styles with the settings file', async () => {
    const css = await pageCss('/scoped')
    expect(css).toMatch(/\.v-btn\b/)
    expect(css).toMatch(/text-transform:\s*uppercase/)
  })
})
