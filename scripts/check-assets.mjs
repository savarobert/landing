import { existsSync, readdirSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

// Cloudflare applies immutable caching to /assets/. Only Astro's generated,
// fingerprinted files belong here. Public files are copied without fingerprinting.
export function checkAssets({ outDir = 'dist', publicDir = 'public', assets = 'assets' } = {}) {
  if (assets !== 'assets') {
    throw new Error('build.assets must be assets to match the Cloudflare cache rule.')
  }
  if (existsSync(join(publicDir, 'assets'))) {
    throw new Error('public/assets is reserved. Import assets from src/ so Astro fingerprints them.')
  }

  const assetDir = join(outDir, 'assets')
  const files = readdirSync(assetDir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
  const invalidFiles = files.filter((entry) => !/^.+\.[\w-]{8,}\.[\w]+$/.test(basename(entry.name)))
  if (invalidFiles.length > 0) {
    throw new Error(`Immutable assets need fingerprinted filenames: ${invalidFiles.map((entry) => entry.name).join(', ')}`)
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { default: config } = await import('../astro.config.mjs')
  checkAssets({
    outDir: config.outDir ?? 'dist',
    publicDir: config.publicDir ?? 'public',
    assets: config.build?.assets ?? '_astro',
  })
}
