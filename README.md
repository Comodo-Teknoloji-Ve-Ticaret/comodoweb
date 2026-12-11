# Comodo Teknoloji — yeni web sitesi (frontend demo)

Vite + React + TypeScript. Her sayfa derlemede statik HTML'e önceden render edilir (SEO/GEO: arama ve yapay zekâ botları içeriği JS çalıştırmadan görür).

```bash
cd frontend
npm install
npm run dev        # geliştirme: http://localhost:5173
npm run build      # dist/ : statik HTML sayfalar + sitemap.xml
npm run preview    # derlenmiş siteyi http://localhost:4180 adresinde gösterir
BASE=/ComodoWeb/ npm run build   # GitHub Pages demosu için
```

- İçerik: `frontend/src/data/site.ts` (backend eklenince API'den beslenebilir)
- SEO/GEO: `frontend/src/seo.ts` (title, description, canonical, OG, JSON-LD: Organization/LocalBusiness, Service, FAQPage, BreadcrumbList, SoftwareApplication), `public/robots.txt`, `public/llms.txt`
- Görseller `public/img/`: Unsplash lisanslı örnek fotoğraflar; firmanın kendi ekip/proje fotoğraflarıyla değiştirilmesi önerilir.
- İletişim formu şimdilik talebi WhatsApp mesajı olarak iletir.
