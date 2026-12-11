import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { headTags, metaFor, pages } from './seo'

export const routes = pages.map((p) => p.path)

export function render(url: string, basename: string) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={basename.replace(/\/$/, '') + url} basename={basename.replace(/\/$/, '')}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
  return { html, head: headTags(metaFor(url)) }
}
