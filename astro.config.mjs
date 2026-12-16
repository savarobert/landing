import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://robertsava.com',
  output: 'static',
  trailingSlash: 'always',
  build: {
    assets: 'assets',
    inlineStylesheets: 'always',
  },
})
