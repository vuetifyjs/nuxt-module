# Contributing Guide

Hi! We are really excited that you are interested in contributing to `vuetify-nuxt-module`. Before submitting your contribution, please make sure to take a moment and read through the following guide.

Refer also to https://github.com/antfu/contribute.

## Set up your local development environment

The `vuetify-nuxt-module` repo is a monorepo using pnpm workspaces. The package manager used to install and link dependencies must be [pnpm](https://pnpm.io/).

To develop and test the `vuetify-nuxt-module` package:

1. Fork the `vuetify-nuxt-module` repository to your own GitHub account and then clone it to your local device.

2. Use Node.js 26 LTS and pnpm 12, pinned in `package.json`. The `.node-version` and `.nvmrc` files provide the same Node.js version for local version managers. If you use [Corepack](https://github.com/nodejs/corepack), install it with `npm install --global corepack` and run `corepack enable`.

3. Check out a branch where you can work and commit your changes:
```shell
git checkout -b my-new-branch
```

5. Run `pnpm install` in `vuetify-nuxt-module`'s root folder

6. Run `pnpm dev:prepare` in `vuetify-nuxt-module`'s root folder.

7. Run `pnpm dev` for the main playground on Nuxt 4, `pnpm dev:nuxt3` for Nuxt 3, or `pnpm dev:nuxt5` for the Nuxt 5 nightly.

## Commit message convention

Commit messages must follow the [Conventional Commits](https://www.conventionalcommits.org/) format:

```
<type>(<optional scope>): <description>
```

A `commit-msg` git hook (lefthook + commitlint) validates every message — the hooks are installed automatically when you run `pnpm install`. The allowed `<type>` values are the keys defined in [`changelogithub.config.ts`](./changelogithub.config.ts) (e.g. `feat`, `fix`, `perf`, `refactor`, `docs`, `test`, `ci`, `build`, `chore`, `i18n`, `a11y`, `deps`, `dx`, …), which keeps committing and release-note generation in sync.

Examples:

```
feat(date): add js-joda adapter
fix: avoid SSR memory leak in VDialog
docs: clarify module options
```

<!--
## Running tests

Before running tests, you'll need to install [Playwright](https://playwright.dev/) Chromium browser: `pnpm playwright install chromium`.

Run `nr test` in `vuetify-nuxt-module`'s root folder.
-->
