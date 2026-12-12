import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Header, Footer, MobileBar } from './components/ui'
import { Home, ServicesIndex, ServiceDetail, Products, Projects, About, Contact, NotFound } from './pages/pages'
import { headTags, metaFor } from './seo'

/** Sayfa değişiminde <head> etiketlerini (title, description, canonical, JSON-LD) günceller */
function HeadSync() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const m = metaFor(pathname)
    document.title = m.title
    document.head.querySelectorAll('[data-seo]').forEach((n) => n.remove())
    const tmp = document.createElement('div')
    tmp.innerHTML = headTags(m).replace(/<title>.*?<\/title>/, '')
    Array.from(tmp.children).forEach((el) => {
      el.setAttribute('data-seo', '')
      document.head.appendChild(el)
    })
    // #ürün bağlantısıyla gelindiyse ilgili karta kaydır ve kısa süre vurgula
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (!target) { window.scrollTo(0, 0); return }
    target.classList.add('in', 'is-target')
    requestAnimationFrame(() => target.scrollIntoView({ block: 'center' }))
    const t = setTimeout(() => target.classList.remove('is-target'), 2400)
    return () => clearTimeout(t)
  }, [pathname, hash])
  return null
}

/** Kaydırınca hafif görünme efekti (prefers-reduced-motion'da kapalı) */
function Reveal() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const els = document.querySelectorAll('.reveal:not(.in)')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
      }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el, i) => {
      const r = el.getBoundingClientRect()
      if (r.top < window.innerHeight) return el.classList.add('in')
      ;(el as HTMLElement).style.transitionDelay = `${(i % 3) * 60}ms`
      el.classList.add('pre')
      io.observe(el)
    })
    return () => io.disconnect()
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <HeadSync />
      <Reveal />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hizmetler" element={<ServicesIndex />} />
          <Route path="/hizmetler/:slug" element={<ServiceDetail />} />
          <Route path="/urunler" element={<Products />} />
          <Route path="/projeler" element={<Projects />} />
          <Route path="/hakkimizda" element={<About />} />
          <Route path="/iletisim" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
