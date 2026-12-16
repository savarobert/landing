import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { checkAssets } from './check-assets.mjs'

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'landing-assets-'))
  const outDir = join(root, 'dist')
  const publicDir = join(root, 'public')
  const assetDir = join(outDir, 'assets')
  mkdirSync(assetDir, { recursive: true })
  t.after(() => rmSync(root, { recursive: true, force: true }))
  return { outDir, publicDir, assetDir }
}

test('allows generated assets with Astro fingerprint characters', (t) => {
  const dirs = fixture(t)
  for (const name of ['avatar.CuI8FH7p.jpeg', 'font.hF_k_r_K.woff', 'Layout.Cmn78K6-.css']) {
    writeFileSync(join(dirs.assetDir, name), '')
  }
  assert.doesNotThrow(() => checkAssets(dirs))
})

test('rejects unversioned assets, including nested files', (t) => {
  const dirs = fixture(t)
  mkdirSync(join(dirs.assetDir, 'fonts'))
  writeFileSync(join(dirs.assetDir, 'fonts', 'body.woff2'), '')
  assert.throws(() => checkAssets(dirs), /fingerprinted filenames: body\.woff2/)
})

test('rejects public/assets even when its files look fingerprinted', (t) => {
  const dirs = fixture(t)
  mkdirSync(join(dirs.publicDir, 'assets'), { recursive: true })
  writeFileSync(join(dirs.publicDir, 'assets', 'font.ABC12345.woff2'), '')
  assert.throws(() => checkAssets(dirs), /public\/assets is reserved/)
})

test('rejects a generated asset directory that diverges from the cache rule', (t) => {
  const dirs = fixture(t)
  assert.throws(() => checkAssets({ ...dirs, assets: '_astro' }), /match the Cloudflare cache rule/)
})
