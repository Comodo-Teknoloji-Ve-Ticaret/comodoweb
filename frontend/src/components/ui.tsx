import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  MonitorSmartphone, LayoutDashboard, Wrench, Lightbulb, ScanEye, ShieldHalf, ExternalLink, Phone, MessageCircle, Menu, X, ArrowRight, MapPin, Mail, Clock, ChevronRight, Plus,
} from 'lucide-react'
import { company, services, waLink, type IconName, type Product, type Project, type Shot } from '../data/site'

export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`

const icons = { web: MonitorSmartphone, software: LayoutDashboard, support: Wrench, consult: Lightbulb, camera: ScanEye, security: ShieldHalf }
export const ServiceIcon = ({ name, size = 24 }: { name: IconName; size?: number }) => {
  const I = icons[name]
  return <I size={size} strokeWidth={1.75} aria-hidden="true" />
}

export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return <MessageCircle size={size} strokeWidth={2} aria-hidden="true" />
}

const nav = [
  { to: '/hizmetler', label: 'Hizmetler' },
  { to: '/urunler', label: 'Ürünler' },
  { to: '/projeler', label: 'Projeler' },
  { to: '/hakkimizda', label: 'Hakkımızda' },
  { to: '/iletisim', label: 'İletişim' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    let last = window.scrollY
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        setScrolled(y > 24)
        // Aşağı kaydırırken menü gizlenir, yukarı kaydırınca geri gelir
        if (Math.abs(y - last) > 6) { setHidden(y > last && y > 480); last = y }
        const max = document.documentElement.scrollHeight - window.innerHeight
        document.documentElement.style.setProperty('--scroll-p', String(max > 0 ? Math.min(y / max, 1) : 0))
      })
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className={`site-header${scrolled && !open ? ' is-scrolled' : ''}${pathname === '/' && !scrolled && !open ? ' is-dark' : ''}${hidden && !open ? ' is-hidden' : ''}`}>
      <span className="scroll-progress" aria-hidden="true" />
      <a href="#main" className="skip-link">İçeriğe geç</a>
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="Comodo Teknoloji ana sayfa">
          <img src={asset('logo-96.webp')} width="40" height="40" alt="" />
          <span>Comodo<strong>Teknoloji</strong></span>
        </Link>
        <nav className="main-nav" aria-label="Ana menü">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to}>{n.label}</NavLink>
          ))}
        </nav>
        <div className="header-cta">
          <a className="header-phone" href={company.phoneHref}>
            <Phone size={18} aria-hidden="true" /> {company.phone}
          </a>
          <Link to="/iletisim" className="btn btn-accent btn-sm">Ücretsiz Keşif</Link>
          <button className="menu-btn" aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="mobile-menu">
          <nav aria-label="Mobil menü">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to}>{n.label}<ChevronRight size={20} aria-hidden="true" /></NavLink>
            ))}
          </nav>
          <p className="mobile-menu-label">Hizmetler</p>
          <div className="mobile-services">
            {services.map((s) => (
              <Link key={s.slug} to={`/hizmetler/${s.slug}`}><ServiceIcon name={s.icon} size={20} />{s.title}</Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

/** Mobilde ekranın altında sabit: tek dokunuşla ara / yaz / teklif al */
export function MobileBar() {
  return (
    <div className="mobile-bar" role="navigation" aria-label="Hızlı iletişim">
      <a href={company.phoneHref}><Phone size={20} aria-hidden="true" />Ara</a>
      <a href={waLink()} target="_blank" rel="noopener"><WhatsAppIcon />WhatsApp</a>
      <Link to="/iletisim" className="is-accent"><ArrowRight size={20} aria-hidden="true" />Teklif Al</Link>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="brand brand-light">
            <img src={asset('logo-96.webp')} width="40" height="40" alt="" loading="lazy" />
            <span>Comodo<strong>Teknoloji</strong></span>
          </Link>
          <p className="footer-about">Antalya merkezli yazılım ve teknoloji firması. Web, yazılım, BT destek ve güvenlik — hepsi tek ekipten.</p>
        </div>
        <div>
          <h2 className="footer-title">Hizmetler</h2>
          <ul>{services.map((s) => <li key={s.slug}><Link to={`/hizmetler/${s.slug}`}>{s.title}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="footer-title">Kurumsal</h2>
          <ul>
            <li><Link to="/urunler">Ürünlerimiz</Link></li>
            <li><Link to="/projeler">Projeler</Link></li>
            <li><Link to="/hakkimizda">Hakkımızda</Link></li>
            <li><Link to="/iletisim">İletişim</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="footer-title">İletişim</h2>
          <ul className="footer-contact">
            <li><Phone size={16} aria-hidden="true" /><a href={company.phoneHref}>{company.phone}</a></li>
            <li><Mail size={16} aria-hidden="true" /><a href={`mailto:${company.email}`}>{company.email}</a></li>
            <li><MapPin size={16} aria-hidden="true" /><a href={company.mapsUrl} target="_blank" rel="noopener">{company.address}</a></li>
            <li><Clock size={16} aria-hidden="true" /><span>{company.hours}</span></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {company.legalName}</span>
        <span><a href={asset('llms.txt')}>llms.txt</a> · KVKK Aydınlatma Metni · Çerez Politikası</span>
      </div>
    </footer>
  )
}

export function Breadcrumb({ items }: { items: [string, string?][] }) {
  return (
    <nav aria-label="Konum" className="breadcrumb">
      <ol>
        <li><Link to="/">Ana Sayfa</Link></li>
        {items.map(([label, to]) => (
          <li key={label}>{to ? <Link to={to}>{label}</Link> : <span aria-current="page">{label}</span>}</li>
        ))}
      </ol>
    </nav>
  )
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary><h3>{f.q}</h3><Plus size={20} aria-hidden="true" /></summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  )
}

export function CtaBand({ title = 'Ne lazım, anlatın. 24 saatte yazılı teklif.', text = 'İlk görüşme ve keşif ücretsiz. İsterseniz hemen arayın, isterseniz WhatsApp’tan yazın.' }) {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-actions">
          <Link to="/iletisim" className="btn btn-dark">Ücretsiz Keşif İste <ArrowRight size={18} aria-hidden="true" /></Link>
          <a href={waLink('Merhaba, ücretsiz keşif hakkında bilgi almak istiyorum.')} className="btn btn-outline-dark" target="_blank" rel="noopener"><WhatsAppIcon size={18} /> WhatsApp</a>
        </div>
      </div>
    </section>
  )
}

export function ServiceCard({ s }: { s: (typeof services)[number] }) {
  return (
    <Link to={`/hizmetler/${s.slug}`} className="service-card reveal">
      <img className="service-card-bg" src={asset(`img/${s.image}`)} alt="" width="1400" height="933" loading="lazy" />
      <span className="service-icon glass"><ServiceIcon name={s.icon} size={26} /></span>
      <div className="service-card-body">
        <h3>{s.title}</h3>
        <p>{s.short}</p>
        <span className="service-more">İncele <ArrowRight size={16} aria-hidden="true" /></span>
      </div>
    </Link>
  )
}

export function ProjectCard({ p, as: H = 'h3' }: { p: Project; as?: 'h2' | 'h3' }) {
  return (
    <a href={p.url} target="_blank" rel="noopener" className="project-card reveal">
      <img className="project-shot" src={asset(`img/projeler/${p.image}`)} alt={`${p.name} web sitesi ekran görüntüsü`} width="1200" height="750" loading="lazy" />
      <div className="project-body">
        <span className={p.live ? 'live' : 'live sample'}><span className="dot" />{p.live ? 'Yayında' : 'Örnek çalışma'}</span>
        <H>{p.name}</H>
        <p>{p.type}</p>
        <span className="project-url">{p.url.replace(/^https?:\/\//, '').replace(/\/$/, '')} <ExternalLink size={14} aria-hidden="true" /></span>
      </div>
    </a>
  )
}

export function ProductCard({ p, as: H = 'h3' }: { p: Product; as?: 'h2' | 'h3' }) {
  return (
    <article className="product-card reveal">
      <img className="product-card-bg" src={asset(`img/urunler/${p.image}`)} alt="" width="1200" height="800" loading="lazy" />
      <span className="tag">{p.tag}</span>
      <div className="product-card-body">
        {/* Başlıktaki bağlantı ::after ile tüm kartı kaplar: kartın her yeri ürün sayfasını açar */}
        <H><Link to={`/urunler/${p.slug}`} className="card-link">{p.name}</Link></H>
        <p>{p.text}</p>
        <div className="product-actions">
          <span className="btn btn-accent btn-sm" aria-hidden="true">İncele <ArrowRight size={16} /></span>
          <a href={waLink(`Merhaba, ${p.name} için demo talep ediyorum.`)} target="_blank" rel="noopener" className="btn btn-glass btn-sm">Demo iste</a>
        </div>
      </div>
    </article>
  )
}

/** Ürün ekranını tarayıcı ya da telefon çerçevesi içinde gösterir */
export function Screen({ shot, product, eager = false }: { shot: Shot; product: string; eager?: boolean }) {
  const alt = `${product} – ${shot.title} ekranı`
  const img = <img src={asset(`img/urunler/ekran/${shot.image}`)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
  if (shot.phone) return <div className="device-phone">{img}</div>
  return (
    <div className="device-browser">
      <div className="device-bar" aria-hidden="true"><i /><i /><i /></div>
      {img}
    </div>
  )
}
