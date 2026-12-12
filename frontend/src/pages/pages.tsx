import { useEffect, useRef, useState, type FormEvent, type RefObject } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowRight, ExternalLink, Check, ShieldCheck, FileText, Clock4, KeyRound, Phone, Mail, MapPin, Clock, Star, Users, Zap, Building2,
} from 'lucide-react'
import {
  company, services, products, projects, brands, process, homeFaqs, stats, waLink,
} from '../data/site'
import { asset, Breadcrumb, CtaBand, Faq, ProductCard, Screen, ProjectCard, ServiceCard, ServiceIcon, WhatsAppIcon } from '../components/ui'

/* ───────────── Kaydırma yardımcıları ───────────── */
const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Sayfa kaydırıldıkça öğeye 0→1 arası bir CSS değişkeni yazar (ekran yüksekliğinin `range` katı boyunca) */
function useScrollVar(ref: RefObject<HTMLElement | null>, name: string, range: number) {
  useEffect(() => {
    const el = ref.current
    if (!el || reduceMotion()) return
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => el.style.setProperty(name, String(Math.min(window.scrollY / (window.innerHeight * range), 1))))
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [ref, name, range])
}

/**
 * Kaydırmalı hizmet anlatımı (sticky scrollytelling): soldaki adımlar kaydırıldıkça sırayla öne çıkar,
 * sağdaki sabit görsel aktif hizmete geçer. Mobilde her adım kendi görseliyle alt alta akar.
 */
function ServiceStory() {
  const [active, setActive] = useState(0)
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const steps = Array.from(root.querySelectorAll<HTMLElement>('.story-step'))
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: '-48% 0px -48% 0px' },
    )
    steps.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])
  return (
    <section className="story" ref={ref} aria-labelledby="story-title">
      <div className="container">
        <div className="section-head row">
          <div>
            <p className="eyebrow">Ne yapıyoruz?</p>
            <h2 id="story-title" className="h2">Tek ekip, altı uzmanlık</h2>
          </div>
          <Link to="/hizmetler" className="link-arrow">Tüm hizmetler <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="story-grid">
          <div className="story-steps">
            {services.map((s, i) => (
              <article key={s.slug} data-i={i} className={`story-step${i === active ? ' is-active' : ''}`}>
                <img className="story-inline" src={asset(`img/${s.image}`)} alt="" width="1400" height="933" loading="lazy" />
                <div className="story-head">
                  <span className="story-icon"><ServiceIcon name={s.icon} size={22} /></span>
                  <span className="story-no">{String(i + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
                <ul>{s.highlights.slice(0, 3).map((h) => <li key={h.label}><strong>{h.value}</strong> {h.label}</li>)}</ul>
                <Link to={`/hizmetler/${s.slug}`} className="link-arrow">{s.title} hizmetini incele <ArrowRight size={16} aria-hidden="true" /></Link>
              </article>
            ))}
          </div>
          <div className="story-sticky" aria-hidden="true">
            <div className="story-frame">
              {services.map((s, i) => (
                <img key={s.slug} src={asset(`img/${s.image}`)} alt="" width="1400" height="933" loading={i ? 'lazy' : 'eager'} className={i === active ? 'is-active' : ''} />
              ))}
              <div className="story-caption">
                <span className="story-icon"><ServiceIcon name={services[active].icon} size={20} /></span>
                <strong>{services[active].title}</strong>
              </div>
              <div className="story-dots">{services.map((s, i) => <i key={s.slug} className={i === active ? 'on' : i < active ? 'done' : ''} />)}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────── Ana sayfa ───────────── */
export function Home() {
  const stackRef = useRef<HTMLDivElement>(null)
  useScrollVar(stackRef, '--sp', 0.6)
  return (
    <>
      <section className="hero">
        <div className="hero-bg" aria-hidden="true"><i className="aurora a1" /><i className="aurora a2" /><i className="aurora a3" /></div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-badge"><span className="dot" />Antalya merkezli yazılım & teknoloji firması</p>
            <h1>İşletmenizin teknolojisi, <span className="hl">tek ekipten.</span></h1>
            <p className="lead">
              Web sitesinden ERP’ye, BT desteğinden güvenlik kamerasına. Ne lazımsa söyleyin; keşfi, kurulumu ve sonrasını biz üstlenelim.
            </p>
            <div className="hero-actions">
              <Link to="/iletisim" className="btn btn-accent btn-lg">Ücretsiz Keşif İste <ArrowRight size={20} aria-hidden="true" /></Link>
              <a href={waLink()} className="btn btn-glass btn-lg" target="_blank" rel="noopener"><WhatsAppIcon /> WhatsApp’tan Yaz</a>
            </div>
            <ul className="hero-points">
              <li><Check size={18} aria-hidden="true" />24 saatte yazılı teklif</li>
              <li><Check size={18} aria-hidden="true" />Antalya’da yerinde destek</li>
              <li><Check size={18} aria-hidden="true" />Şifreler ve dokümanlar sizde</li>
            </ul>
          </div>
          <div className="hero-visual hero-stack" ref={stackRef}>
            <div className="stack-layer l3"><Screen shot={{ image: 'hotalyze-ozet.webp', title: 'İtibar özeti', text: '', points: [] }} product="Hotalyze" eager /></div>
            <div className="stack-layer l2"><Screen shot={{ image: 'rfid-sayim.webp', title: 'Oda sayımı', text: '', points: [] }} product="ComodoRFID" eager /></div>
            <div className="stack-layer l1"><Screen shot={{ image: 'rh-takvim.webp', title: 'Randevu takvimi', text: '', points: [] }} product="RandevunHazır" eager /></div>
            <div className="stack-layer l0"><Screen shot={{ image: 'rh-mobil.webp', title: 'Online randevu', text: '', points: [], phone: true }} product="RandevunHazır" eager /></div>
            <div className="glass-card glass-a">
              <ShieldCheck size={22} aria-hidden="true" />
              <div><strong>7/24</strong><span>izleme ve destek</span></div>
            </div>
            <div className="glass-card glass-b">
              <Star size={22} aria-hidden="true" />
              <div><strong>200+</strong><span>tamamlanan proje</span></div>
            </div>
          </div>
        </div>
        <nav className="container hero-services" aria-label="Hizmetlere hızlı erişim">
          {services.map((sv) => (
            <Link key={sv.slug} to={`/hizmetler/${sv.slug}`}><ServiceIcon name={sv.icon} size={20} /><span>{sv.title}</span><ArrowRight size={16} aria-hidden="true" /></Link>
          ))}
        </nav>
      </section>

      <section className="section section-dark home-products">
        <div className="container">
          <div className="section-head row">
            <div>
            <p className="eyebrow eyebrow-light">Kendi yazılımlarımız</p>
              <h2 className="h2">Sahada test edilmiş, hazır ürünler.</h2>
            </div>
            <Link to="/urunler" className="link-arrow link-light">Tüm ürünler <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="product-grid">
            {products.map((p) => <ProductCard key={p.name} p={p} />)}
          </div>
        </div>
      </section>

      <ServiceStory />

      <section className="stats-band" aria-label="Rakamlarla Comodo">
        <div className="container stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat"><strong>{s.value}</strong><span>{s.label}</span></div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="split-media reveal">
            <img src={asset('img/ekip.jpg')} alt="Yazılım ve saha ekibi" width="1400" height="933" loading="lazy" />
          </div>
          <div>
            <p className="eyebrow">Neden Comodo?</p>
            <h2 className="h2">Beş firmayla değil, <br />tek muhatapla çalışın.</h2>
            <p className="muted">Web sitesi için bir firma, kamera için bir başkası, bilgisayar arızası için bir üçüncüsü… Bunların hepsini tek ekipte topladık. Sizin işiniz sadece ne istediğinizi söylemek.</p>
            <ul className="values">
              <li><Users size={22} aria-hidden="true" /><div><strong>Tek muhatap</strong><span>Tüm teknoloji işleriniz için tek telefon numarası.</span></div></li>
              <li><FileText size={22} aria-hidden="true" /><div><strong>Yazılı teslim</strong><span>Kalem kalem teklif, test raporu, ağ şeması.</span></div></li>
              <li><Clock4 size={22} aria-hidden="true" /><div><strong>İşinizi durdurmayız</strong><span>Kurulumlar planlı, kesintisiz ve geri dönüş planlı.</span></div></li>
              <li><KeyRound size={22} aria-hidden="true" /><div><strong>Bağımsızlık</strong><span>Tüm şifreler ve dokümanlar sizde kalır.</span></div></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow">Nasıl çalışıyoruz?</p>
            <h2 className="h2">Dört adımda, sürpriz yok.</h2>
          </div>
          <ol className="steps">
            {process.map((p, i) => (
              <li key={p.title} className="reveal"><span className="step-no">{String(i + 1).padStart(2, '0')}</span><h3>{p.title}</h3><p>{p.text}</p></li>
            ))}
          </ol>
        </div>
      </section>


      <section className="section">
        <div className="container">
          <div className="section-head row">
            <div>
              <p className="eyebrow">Projeler</p>
              <h2 className="h2">Yayındaki işlerimizden.</h2>
            </div>
            <Link to="/projeler" className="link-arrow">Tüm projeler <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="project-grid">
            {projects.filter((p) => p.group === 'live').map((p) => <ProjectCard key={p.name} p={p} />)}
          </div>
          <div className="brands" aria-label="Çalıştığımız markalar">
            {brands.map((b) => <span key={b}>{b}</span>)}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container narrow">
          <div className="section-head center">
            <p className="eyebrow">Sık sorulanlar</p>
            <h2 className="h2">Kısa sorular, net cevaplar.</h2>
          </div>
          <Faq items={homeFaqs} />
        </div>
      </section>

      <CtaBand />
    </>
  )
}

/* ───────────── Hizmetler listesi ───────────── */
export function ServicesIndex() {
  return (
    <>
      <PageHero title="Hizmetlerimiz" text="Bir yazılım firmasıyız; ama işletmenizin ihtiyacı olan tüm teknolojiyi de kuruyoruz. Size uyan başlığı seçin." crumbs={[['Hizmetler']]} />
      <section className="section">
        <div className="container svc-grid">
          {services.map((s, i) => (
            <Link key={s.slug} to={`/hizmetler/${s.slug}`} className="svc-card reveal">
              <div className="svc-media">
                <img src={asset(`img/${s.image}`)} alt="" width="1400" height="933" loading={i < 3 ? 'eager' : 'lazy'} />
                <span className="svc-no">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="svc-body">
                <span className="service-icon svc-icon"><ServiceIcon name={s.icon} /></span>
                <h2>{s.title}</h2>
                <p>{s.short}</p>
                <ul>{s.includes.slice(0, 4).map((x) => <li key={x.title}><Check size={16} aria-hidden="true" />{x.title}</li>)}</ul>
                <span className="svc-more">Detayları incele <ArrowRight size={16} aria-hidden="true" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand title="Hangisi lazım, emin değil misiniz?" text="Sorununuzu anlatın, doğru çözümü birlikte bulalım. İlk görüşme ücretsiz." />
    </>
  )
}

/* ───────────── Hizmet detay ───────────── */
export function ServiceDetail() {
  const { slug } = useParams()
  const s = services.find((x) => x.slug === slug)
  if (!s) return <NotFound />
  const others = services.filter((x) => x.slug !== s.slug)
  return (
    <>
      <section className="service-hero">
        <img className="service-hero-bg" src={asset(`img/${s.image}`)} alt="" width="1400" height="933" fetchPriority="high" />
        <div className="container service-hero-inner">
          <Breadcrumb items={[['Hizmetler', '/hizmetler'], [s.title]]} />
          <span className="service-icon glass lg"><ServiceIcon name={s.icon} size={30} /></span>
          <h1>{s.title}</h1>
          <p className="lead">{s.short}</p>
          <div className="hero-actions">
            <Link to={`/iletisim?hizmet=${s.slug}`} className="btn btn-accent btn-lg">Teklif Al <ArrowRight size={20} aria-hidden="true" /></Link>
            <a href={company.phoneHref} className="btn btn-glass btn-lg"><Phone size={20} aria-hidden="true" /> {company.phone}</a>
          </div>
          <ul className="highlights">
            {s.highlights.map((h) => <li key={h.label}><strong>{h.value}</strong><span>{h.label}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          {/* GEO: yapay zekâ asistanlarının doğrudan alıntılayabileceği kısa, olgusal özet */}
          <aside className="answer-box" aria-label="Kısaca">
            <p className="answer-label"><Zap size={16} aria-hidden="true" /> Kısaca</p>
            <p>{s.answer}</p>
          </aside>
          <div className="intro">{s.intro.map((t) => <p key={t}>{t}</p>)}</div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container features">
          {s.sections.map((sec, i) => (
            <article key={sec.title} className={`feature reveal${i % 2 ? ' flip' : ''}`}>
              <div className="feature-media">
                <img src={asset(`img/${sec.image}`)} alt={sec.title} width="1200" height="800" loading="lazy" />
                <span className="feature-no">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="feature-text">
                <h2>{sec.title}</h2>
                <p>{sec.text}</p>
                <ul>{sec.bullets.map((b) => <li key={b}><Check size={18} aria-hidden="true" />{b}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow eyebrow-light">Her projede</p>
            <h2 className="h2">Teslimata dahil olanlar</h2>
          </div>
          <div className="include-grid dark">
            {s.includes.map((i) => (
              <div key={i.title} className="include reveal"><Check size={20} aria-hidden="true" /><div><h3>{i.title}</h3><p>{i.text}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container two-col">
          <div>
            <h2 className="h2">Kimler için?</h2>
            <ul className="who">{s.forWho.map((w) => <li key={w}><Check size={18} aria-hidden="true" />{w}</li>)}</ul>
          </div>
          <div>
            <h2 className="h2">Nasıl ilerliyoruz?</h2>
            <ol className="timeline">
              {s.steps.map((st, i) => (
                <li key={st.title}><span>{i + 1}</span><div><strong>{st.title}</strong><p>{st.text}</p></div></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {s.related === 'projects' && (
        <section className="section">
          <div className="container">
            <div className="section-head row">
              <h2 className="h2">Yaptığımız web siteleri</h2>
              <Link to="/projeler" className="link-arrow">Tüm projeler <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <div className="project-grid">{projects.filter((p) => p.group === 'live').map((p) => <ProjectCard key={p.name} p={p} />)}</div>
          </div>
        </section>
      )}
      {s.related === 'products' && (
        <section className="section section-dark">
          <div className="container">
            <div className="section-head row">
              <h2 className="h2">Kendi yazılım ürünlerimiz</h2>
              <Link to="/urunler" className="link-arrow link-light">Ürünleri incele <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <div className="product-grid">
              {products.map((p) => <ProductCard key={p.name} p={p} />)}
            </div>
          </div>
        </section>
      )}

      <section className={`section${s.related ? ' section-muted' : ''}`}>
        <div className="container narrow">
          <h2 className="h2">Sık sorulan sorular</h2>
          <Faq items={s.faqs} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="h3-title">Diğer hizmetlerimiz</h2>
          <div className="other-services">
            {others.map((o) => (
              <Link key={o.slug} to={`/hizmetler/${o.slug}`}>
                <img src={asset(`img/${o.image}`)} alt="" width="1400" height="933" loading="lazy" />
                <span><ServiceIcon name={o.icon} size={18} />{o.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

/* ───────────── Ürünler ───────────── */
export function Products() {
  return (
    <>
      <PageHero title="Yazılım ürünlerimiz" text="Kendi geliştirdiğimiz, sahada kullanılan hazır yazılımlar. İşletmenize uyarlayıp hızlıca devreye alıyoruz." crumbs={[['Ürünler']]} />
      <section className="section">
        <div className="container product-grid">
          {products.map((p) => <ProductCard key={p.name} p={p} as="h2" />)}
        </div>
      </section>
      <CtaBand title="Hazır ürün yetmiyor mu?" text="İşinize özel yazılımı birlikte tasarlayalım." />
    </>
  )
}

/* ───────────── Ürün detay ───────────── */
export function ProductDetail() {
  const { slug } = useParams()
  const p = products.find((x) => x.slug === slug)
  if (!p) return <NotFound />
  const others = products.filter((x) => x.slug !== p.slug)
  const demo = waLink(`Merhaba, ${p.name} için demo talep ediyorum.`)
  const site = p.url?.replace(/^https?:\/\//, '').replace(/\/$/, '')
  return (
    <>
      <section className="service-hero product-hero">
        <img className="service-hero-bg" src={asset(`img/urunler/${p.image}`)} alt="" width="1200" height="800" fetchPriority="high" />
        <div className="container product-hero-grid">
          <div className="service-hero-inner">
            <Breadcrumb items={[['Ürünler', '/urunler'], [p.name]]} />
            <span className="tag tag-hero">{p.tag}</span>
            <h1>{p.headline}</h1>
            <p className="lead">{p.text}</p>
            <div className="hero-actions">
              {p.url && <a href={p.url} target="_blank" rel="noopener" className="btn btn-accent btn-lg">{site} sitesine git <ExternalLink size={20} aria-hidden="true" /></a>}
              <a href={demo} target="_blank" rel="noopener" className={`btn btn-lg ${p.url ? 'btn-glass' : 'btn-accent'}`}><WhatsAppIcon /> Demo iste</a>
              {!p.url && <a href={company.phoneHref} className="btn btn-glass btn-lg"><Phone size={20} aria-hidden="true" /> {company.phone}</a>}
            </div>
            <ul className="highlights">
              {p.highlights.map((h) => <li key={h.label}><strong>{h.value}</strong><span>{h.label}</span></li>)}
            </ul>
          </div>
          <div className="product-hero-shot">
            <Screen shot={p.shots.find((x) => !x.phone) ?? p.shots[0]} product={p.name} eager />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <aside className="answer-box" aria-label="Kısaca">
            <p className="answer-label"><Zap size={16} aria-hidden="true" /> Kısaca</p>
            <p>{p.answer}</p>
          </aside>
          <div className="intro">{p.intro.map((t) => <p key={t}>{t}</p>)}</div>
          <ul className="spec-chips" aria-label="Öne çıkan özellikler">{p.specs.map((x) => <li key={x}><Check size={16} aria-hidden="true" />{x}</li>)}</ul>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Ekranlar</p>
            <h2 className="h2">{p.name}’ı yakından görün</h2>
            <p className="muted">
              {p.slug === 'randevunhazir'
                ? 'Aşağıdaki görüntüler RandevunHazır’ın gerçek ekranlarıdır; demo salonun örnek verileriyle alınmıştır.'
                : 'Aşağıdaki ekranlar ürünün temel akışını anlatmak için örnek verilerle hazırlanmış temsili görünümlerdir.'}
            </p>
          </div>
          <div className="shots">
            {p.shots.map((sh, i) => (
              <article key={sh.image} className={`shot reveal${i % 2 ? ' flip' : ''}${sh.phone ? ' is-phone' : ''}`}>
                <div className="shot-media"><Screen shot={sh} product={p.name} /></div>
                <div className="shot-text">
                  <span className="shot-no">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{sh.title}</h3>
                  <p>{sh.text}</p>
                  <ul>{sh.points.map((x) => <li key={x}><Check size={18} aria-hidden="true" />{x}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow eyebrow-light">Modüller</p>
            <h2 className="h2">{p.name} neler yapar?</h2>
          </div>
          <div className="include-grid dark">
            {p.modules.map((m) => (
              <div key={m.title} className="include reveal"><Check size={20} aria-hidden="true" /><div><h3>{m.title}</h3><p>{m.text}</p></div></div>
            ))}
          </div>
          {p.highlights.some((h) => h.label.includes('*')) && <p className="footnote">* Ürün testlerimizdeki tipik değerlerdir; ortama göre değişebilir.</p>}
        </div>
      </section>

      <section className="section section-muted">
        <div className="container two-col">
          <div>
            <h2 className="h2">Kimler için?</h2>
            <ul className="who">{p.forWho.map((w) => <li key={w}><Check size={18} aria-hidden="true" />{w}</li>)}</ul>
          </div>
          <div>
            <h2 className="h2">Platformlar</h2>
            <ul className="who">{p.platforms.map((w) => <li key={w}><Check size={18} aria-hidden="true" />{w}</li>)}</ul>
            <div className="product-cta-card">
              <h3>{p.url ? `${p.name}’ı yakından görün` : `${p.name} demosu`}</h3>
              <p>{p.url ? 'Ürünün kendi sitesinde özellikleri ve fiyatı inceleyin ya da bizden canlı demo isteyin.' : 'İşletmenize uygun mu, canlı demoda birlikte bakalım. Demo ücretsizdir.'}</p>
              <div className="hero-actions">
                {p.url && <a href={p.url} target="_blank" rel="noopener" className="btn btn-dark">{site} <ExternalLink size={18} aria-hidden="true" /></a>}
                <a href={demo} target="_blank" rel="noopener" className="btn btn-accent"><WhatsAppIcon size={18} /> Demo iste</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <h2 className="h2">Sık sorulan sorular</h2>
          <Faq items={p.faqs} />
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <h2 className="h3-title">Diğer ürünlerimiz</h2>
          <div className="other-services">
            {others.map((o) => (
              <Link key={o.slug} to={`/urunler/${o.slug}`}>
                <img src={asset(`img/urunler/${o.image}`)} alt="" width="1200" height="800" loading="lazy" />
                <span>{o.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

/* ───────────── Projeler ───────────── */
export function Projects() {
  return (
    <>
      <PageHero title="Projelerimiz" text="Yayındaki müşteri sitelerimiz ve sektörlere göre hazırladığımız tasarım örnekleri." crumbs={[['Projeler']]} />
      <section className="section">
        <div className="container">
          <h2 className="h2">Yayındaki web siteleri</h2>
          <div className="project-grid">
            {projects.filter((p) => p.group === 'live').map((p) => <ProjectCard key={p.name} p={p} />)}
          </div>
          <h2 className="h2 mt-xl">Sektörel tasarım ve yazılım örnekleri</h2>
          <p className="muted">Sağlık, lojistik ve turizm gibi farklı sektörler için yaptığımız, canlı olarak inceleyebileceğiniz çalışmalar.</p>
          <div className="project-grid">
            {projects.filter((p) => p.group === 'sample').map((p) => <ProjectCard key={p.name} p={p} />)}
          </div>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container">
          <h2 className="h2">Yazılım projeleri</h2>
          <div className="chips">
            {products.map((p) => (
              <Link key={p.name} to={`/urunler/${p.slug}`}>{p.name}<ArrowRight size={16} aria-hidden="true" /></Link>
            ))}
            {['Uzaktan Elektrik Sayacı Okuma', 'Enerji ve Karbon Ayak İzi', 'Müşteri Anket Sistemi'].map((n) => (
              <Link key={n} to="/hizmetler/yazilim-erp">{n}<ArrowRight size={16} aria-hidden="true" /></Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

/* ───────────── Hakkımızda ───────────── */
export function About() {
  return (
    <>
      <PageHero title="Hakkımızda" text="Antalya merkezli bir yazılım ve teknoloji firmasıyız. Adımızı dünyanın en dikkatli bekçisi Komodo ejderinden aldık." crumbs={[['Hakkımızda']]} />
      <section className="section">
        <div className="container split">
          <div>
            <h2 className="h2">Yazılım ekibi, saha ekibi, tek çatı.</h2>
            <p className="muted">Comodo Teknoloji; yazılım geliştirme, web ve dijital büyüme ekipleriyle, saha kurulum, ağ ve güvenlik mühendisliği ekiplerini bir araya getirir. Otel, fabrika, klinik, mağaza, site — hangi ölçekte olursa olsun işletmenin teknolojisini uçtan uca kurar ve 7/24 destekleriz.</p>
            <p className="muted">Yaptığımız her işi yazılı teslim ederiz: test raporları, ağ şemaları, şifreler ve kullanım eğitimi. Böylece hiçbir zaman bize bağımlı kalmazsınız.</p>
            <div className="stats-inline">
              {stats.map((s) => <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}
            </div>
          </div>
          <div className="split-media reveal">
            <img src={asset('img/sunucu.jpg')} alt="Sunucu ve network altyapısı" width="1400" height="933" loading="lazy" />
          </div>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container">
          <h2 className="h2">Hizmet bölgelerimiz</h2>
          <p className="muted">Antalya merkezliyiz; Akdeniz ve Ege’de yerinde hizmet veriyoruz. Yazılım ve web projelerinde Türkiye geneline uzaktan çalışıyoruz.</p>
          <div className="region-grid">
            <div className="region-card main">
              <span className="region-head"><Building2 size={22} aria-hidden="true" /><strong>Antalya</strong><em>Merkez</em></span>
              <div className="chips">{company.districts.map((d) => <span key={d}><MapPin size={14} aria-hidden="true" />{d}</span>)}</div>
            </div>
            {company.regions.map((r) => (
              <div key={r.name} className="region-card">
                <span className="region-head"><MapPin size={22} aria-hidden="true" /><strong>{r.name}</strong></span>
                <p>{r.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

/* ───────────── İletişim ───────────── */
export function Contact() {
  const [picked, setPicked] = useState<string[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  useEffect(() => {
    const h = new URLSearchParams(window.location.search).get('hizmet')
    if (h && services.some((s) => s.slug === h)) setPicked([h])
  }, [])

  const toggle = (slug: string) => setPicked((p) => (p.includes(slug) ? p.filter((x) => x !== slug) : [...p, slug]))

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = String(f.get('name') ?? '').trim()
    const phone = String(f.get('phone') ?? '').trim()
    const err: Record<string, string> = {}
    if (!name) err.name = 'Adınızı yazın.'
    if (phone.replace(/\D/g, '').length < 10) err.phone = 'Geçerli bir telefon numarası yazın.'
    setErrors(err)
    if (Object.keys(err).length) return
    // Backend yokken talep WhatsApp mesajı olarak iletilir; ileride API'ye gönderilecek.
    const lines = [
      'Merhaba, web sitenizden ulaşıyorum.',
      `Ad: ${name}`,
      `Telefon: ${phone}`,
      f.get('company') ? `İşletme: ${f.get('company')}` : '',
      picked.length ? `İlgilendiğim hizmetler: ${picked.map((p) => services.find((s) => s.slug === p)?.title).join(', ')}` : '',
      f.get('message') ? `Not: ${f.get('message')}` : '',
    ].filter(Boolean)
    window.open(waLink(lines.join('\n')), '_blank', 'noopener')
  }

  return (
    <>
      <PageHero title="Ücretsiz keşif & teklif" text="Formu doldurun ya da doğrudan arayın. 24 saat içinde dönüş yapıyoruz." crumbs={[['İletişim']]} />
      <section className="section">
        <div className="container contact-grid">
          <form className="form-card" onSubmit={submit} noValidate>
            <fieldset>
              <legend>Hangi konuda yardım istiyorsunuz?</legend>
              <div className="pick-grid">
                {services.map((s) => (
                  <label key={s.slug} className={`pick${picked.includes(s.slug) ? ' on' : ''}`}>
                    <input type="checkbox" checked={picked.includes(s.slug)} onChange={() => toggle(s.slug)} />
                    <ServiceIcon name={s.icon} size={20} />{s.title}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="field-row">
              <Field id="name" label="Ad Soyad" required autoComplete="name" error={errors.name} />
              <Field id="phone" label="Telefon" type="tel" required autoComplete="tel" error={errors.phone} hint="Size bu numaradan döneceğiz." />
            </div>
            <Field id="company" label="İşletme adı (isteğe bağlı)" autoComplete="organization" />
            <div className="field">
              <label htmlFor="message">Kısaca ihtiyacınız (isteğe bağlı)</label>
              <textarea id="message" name="message" rows={4} placeholder="Örn. 3 katlı otelimizde Wi-Fi kopuyor, 40 kamera eklemek istiyoruz…" />
            </div>
            <button type="submit" className="btn btn-accent btn-lg btn-block">Talebi WhatsApp ile Gönder <ArrowRight size={20} aria-hidden="true" /></button>
            <p className="form-note"><ShieldCheck size={16} aria-hidden="true" /> Bilgileriniz KVKK kapsamında korunur.</p>
          </form>
          <aside className="contact-side">
            <a className="contact-item" href={company.phoneHref}><Phone size={22} aria-hidden="true" /><div><span>Telefon</span><strong>{company.phone}</strong></div></a>
            <a className="contact-item" href={waLink()} target="_blank" rel="noopener"><WhatsAppIcon size={22} /><div><span>WhatsApp</span><strong>Hemen yazın</strong></div></a>
            <a className="contact-item" href={`mailto:${company.email}`}><Mail size={22} aria-hidden="true" /><div><span>E-posta</span><strong>{company.email}</strong></div></a>
            <a className="contact-item" href={company.mapsUrl} target="_blank" rel="noopener"><MapPin size={22} aria-hidden="true" /><div><span>Adres</span><strong>{company.address}</strong></div></a>
            <div className="contact-item"><Clock size={22} aria-hidden="true" /><div><span>Çalışma saatleri</span><strong>{company.hours}</strong></div></div>
          </aside>
        </div>
      </section>
    </>
  )
}

function Field({ id, label, type = 'text', required, autoComplete, error, hint }: {
  id: string; label: string; type?: string; required?: boolean; autoComplete?: string; error?: string; hint?: string
}) {
  return (
    <div className={`field${error ? ' has-error' : ''}`}>
      <label htmlFor={id}>{label}{required && <span aria-hidden="true"> *</span>}</label>
      <input id={id} name={id} type={type} required={required} autoComplete={autoComplete}
        aria-invalid={!!error} aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined} />
      {error ? <p className="field-error" id={`${id}-err`} role="alert">{error}</p> : hint && <p className="field-hint" id={`${id}-hint`}>{hint}</p>}
    </div>
  )
}

function PageHero({ title, text, crumbs }: { title: string; text: string; crumbs: [string, string?][] }) {
  return (
    <section className="page-hero">
      <div className="container">
        <Breadcrumb items={crumbs} />
        <h1>{title}</h1>
        <p className="lead">{text}</p>
      </div>
    </section>
  )
}

export function NotFound() {
  return (
    <section className="page-hero">
      <div className="container">
        <h1>Sayfa bulunamadı</h1>
        <p className="lead">Aradığınız sayfa taşınmış olabilir.</p>
        <Link to="/" className="btn btn-accent">Ana sayfaya dön</Link>
      </div>
    </section>
  )
}
