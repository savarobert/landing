import type { APIContext } from 'astro'

export function GET({ site }: APIContext) {
  return new Response(`Sitemap: ${new URL('/sitemap.xml', site)}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
