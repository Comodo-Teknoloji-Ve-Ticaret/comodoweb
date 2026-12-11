import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  Globe, CodeXml, Headset, Compass, Cctv, Network, Phone, MessageCircle, Menu, X, ArrowRight, MapPin, Mail, Clock, ChevronRight, Plus,
} from 'lucide-react'
import { company, services, waLink, type IconName } from '../data/site'

export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`

const icons = { globe: Globe, code: CodeXml, headset: Headset, compass: Compass, cctv: Cctv, network: Network }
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
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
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
      <span className="service-icon"><ServiceIcon name={s.icon} size={26} /></span>
      <h3>{s.title}</h3>
      <p>{s.short}</p>
      <span className="service-more">İncele <ArrowRight size={16} aria-hidden="true" /></span>
    </Link>
  )
}
