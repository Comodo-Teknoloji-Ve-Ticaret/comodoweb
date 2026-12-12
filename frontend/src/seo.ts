import { SITE_URL, company, services, homeFaqs, products, type Product, type Service } from './data/site'

export interface PageMeta {
  path: string
  title: string
  description: string
  image?: string
  jsonLd: object[]
}

const orgId = `${SITE_URL}/#organization`

const organization = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
  '@id': orgId,
  name: company.brand,
  legalName: company.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/img/hero.jpg`,
  telephone: '+905078505287',
  email: company.email,
  description:
    'Antalya merkezli yazılım ve teknoloji firması: web sitesi, yazılım ve ERP, BT destek, BT danışmanlığı, güvenlik kamera sistemleri, network ve siber güvenlik.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Kızılsaray, Şarampol Cd. Burak Apt.',
    addressLocality: 'Muratpaşa',
    addressRegion: 'Antalya',
    postalCode: '07000',
    addressCountry: 'TR',
  },
  areaServed: [
    ...company.districts.map((d) => ({ '@type': 'Place', name: `${d}, Antalya` })),
    ...company.regions.map((r) => ({ '@type': 'Place', name: r.name })),
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '18:00',
    },
  ],
  knowsAbout: services.map((s) => s.title),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Hizmetler',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, url: `${SITE_URL}/hizmetler/${s.slug}` },
    })),
  },
}

const faqLd = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

const crumbs = (items: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Ana Sayfa', '/'] as [string, string], ...items].map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
})

const serviceMeta = (s: Service): PageMeta => ({
  path: `/hizmetler/${s.slug}`,
  title: `${s.title} Antalya | Comodo Teknoloji`,
  description: s.answer.slice(0, 158).replace(/\s\S*$/, '') + '…',
  image: `/img/${s.image}`,
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: s.title,
      description: s.answer,
      provider: { '@id': orgId },
      areaServed: ['Antalya', ...company.regions.map((r) => r.name)],
      url: `${SITE_URL}/hizmetler/${s.slug}`,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: s.title,
        itemListElement: s.includes.map((i) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: i.title, description: i.text } })),
      },
    },
    faqLd(s.faqs),
    crumbs([['Hizmetler', '/hizmetler'], [s.title, `/hizmetler/${s.slug}`]]),
  ],
})

const productMeta = (p: Product): PageMeta => ({
  path: `/urunler/${p.slug}`,
  title: `${p.headline.split(':')[0]} | ${p.tag} | Comodo Teknoloji`,
  description: p.answer.slice(0, 158).replace(/\s\S*$/, '') + '…',
  image: `/img/urunler/${p.image}`,
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: p.name,
      applicationCategory: 'BusinessApplication',
      operatingSystem: p.platforms.join(', '),
      description: p.answer,
      featureList: p.modules.map((m) => m.title),
      image: `${SITE_URL}/img/urunler/${p.image}`,
      url: `${SITE_URL}/urunler/${p.slug}`,
      ...(p.url ? { sameAs: [p.url] } : {}),
      publisher: { '@id': orgId },
    },
    faqLd(p.faqs),
    crumbs([['Ürünler', '/urunler'], [p.name, `/urunler/${p.slug}`]]),
  ],
})

export const pages: PageMeta[] = [
  {
    path: '/',
    title: 'Comodo Teknoloji | Antalya Yazılım, Web Sitesi, BT Destek ve Güvenlik Kamerası',
    description:
      'Antalya’da web sitesi, yazılım ve ERP, BT destek, BT danışmanlığı, güvenlik kamera ve network çözümleri tek ekipten. Ücretsiz keşif, 24 saatte teklif.',
    jsonLd: [
      organization,
      { '@context': 'https://schema.org', '@type': 'WebSite', name: company.brand, url: SITE_URL, inLanguage: 'tr-TR', publisher: { '@id': orgId } },
      faqLd(homeFaqs),
    ],
  },
  {
    path: '/hizmetler',
    title: 'Hizmetlerimiz | Comodo Teknoloji Antalya',
    description: 'Web sitesi, yazılım & ERP, BT destek, BT danışmanlığı, güvenlik kamera ve network & siber güvenlik hizmetleri.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, url: `${SITE_URL}/hizmetler/${s.slug}` })),
      },
      crumbs([['Hizmetler', '/hizmetler']]),
    ],
  },
  ...services.map(serviceMeta),
  {
    path: '/urunler',
    title: 'Yazılım Ürünlerimiz: RandevunHazır, Kurye, ComodoRFID, Hotalyze | Comodo Teknoloji',
    description: 'Comodo Teknoloji’nin kendi geliştirdiği yazılımlar: kuaför randevu sistemi, kurye yönetimi, otel RFID envanter, otel itibar yönetimi, sürü yönetimi ve HKS paneli.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${SITE_URL}/urunler/${p.slug}` })),
      },
      crumbs([['Ürünler', '/urunler']]),
    ],
  },
  ...products.map(productMeta),
  {
    path: '/projeler',
    title: 'Projelerimiz | Comodo Teknoloji',
    description: 'Comodo Teknoloji’nin yayındaki web siteleri, tasarım örnekleri ve yazılım projeleri.',
    jsonLd: [crumbs([['Projeler', '/projeler']])],
  },
  {
    path: '/hakkimizda',
    title: 'Hakkımızda | Comodo Teknoloji Antalya',
    description: 'Antalya merkezli yazılım ve teknoloji firması. Tek muhatap, yazılı teslim, işinizi durdurmayan kurulum.',
    jsonLd: [{ '@context': 'https://schema.org', '@type': 'AboutPage', about: { '@id': orgId } }, crumbs([['Hakkımızda', '/hakkimizda']])],
  },
  {
    path: '/iletisim',
    title: 'İletişim & Ücretsiz Keşif | Comodo Teknoloji',
    description: `Ücretsiz keşif ve teklif için bize ulaşın. Telefon: ${company.phone} · ${company.address}`,
    jsonLd: [{ '@context': 'https://schema.org', '@type': 'ContactPage', about: { '@id': orgId } }, crumbs([['İletişim', '/iletisim']])],
  },
]

export const notFoundMeta: PageMeta = {
  path: '/404',
  title: 'Sayfa bulunamadı | Comodo Teknoloji',
  description: 'Aradığınız sayfa bulunamadı.',
  jsonLd: [],
}

export const metaFor = (path: string): PageMeta => {
  const clean = path.replace(/\/+$/, '') || '/'
  return pages.find((p) => p.path === clean) ?? notFoundMeta
}

/** Önceden render edilmiş HTML'e ve tarayıcıda sayfa değişiminde <head> içine yazılan etiketler */
export const headTags = (m: PageMeta) => {
  const url = `${SITE_URL}${m.path === '/' ? '/' : m.path}`
  const img = `${SITE_URL}${m.image ?? '/img/hero.jpg'}`
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:locale" content="tr_TR">`,
    `<meta property="og:site_name" content="Comodo Teknoloji">`,
    `<meta property="og:title" content="${esc(m.title)}">`,
    `<meta property="og:description" content="${esc(m.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${img}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    ...(m.path === '/404' ? ['<meta name="robots" content="noindex">'] : []),
    ...m.jsonLd.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
  ]
    .map((t) => t.replace(/^<(meta|link|script)/, '<$1 data-seo'))
    .join('\n    ')
}
