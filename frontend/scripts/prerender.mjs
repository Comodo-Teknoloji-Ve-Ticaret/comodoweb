// Her rotayı statik HTML'e çevirir: arama motorları ve yapay zekâ botları JS çalıştırmadan tüm içeriği görür.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const base = process.env.BASE ?? '/'
const SITE = 'https://comodoteknoloji.com'
const { render, routes } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

for (const url of [...routes, '/404']) {
  const { html, head } = render(url, base)
  const out = template.replace('<!--head-->', head).replace('<!--app-->', html)
  const file = url === '/' ? 'index.html' : url === '/404' ? '404.html' : `${url.slice(1)}/index.html`
  fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true })
  fs.writeFileSync(path.join(dist, file), out)
  console.log('✓', url)
}

const today = new Date().toISOString().slice(0, 10)
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map((r) => `  <url><loc>${SITE}${r}</loc><lastmod>${today}</lastmod><priority>${r === '/' ? '1.0' : r.startsWith('/hizmetler/') ? '0.9' : '0.7'}</priority></url>`)
    .join('\n')}\n</urlset>\n`,
)
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log('✓ sitemap.xml')
