import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700.css'
import '@fontsource/open-sans/400.css'
import '@fontsource/open-sans/600.css'
import './styles.css'
import App from './App'

const app = (
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <App />
    </BrowserRouter>
  </StrictMode>
)
const root = document.getElementById('root')!
// Önceden render edilmiş sayfalarda hydrate, geliştirme ortamında normal render
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
