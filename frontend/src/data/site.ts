// Sitedeki tüm içerik tek yerde. İleride backend/panel eklendiğinde bu dosya API'den beslenebilir.

export const SITE_URL = 'https://comodoteknoloji.com'

export const company = {
  brand: 'Comodo Teknoloji',
  legalName: 'Comodo Teknoloji Ticaret Limited Şirketi',
  tagline: 'İşletmenizin teknolojisi tek elden',
  phone: '0507 850 52 87',
  phoneHref: 'tel:+905078505287',
  whatsapp: '905078505287',
  email: 'comodoteknoloji@gmail.com',
  address: 'Kızılsaray, Şarampol Cd. Burak Apt., 07000 Muratpaşa / Antalya',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Comodo+Teknoloji+Muratpa%C5%9Fa+Antalya',
  hours: 'Pzt–Cmt 09:00–18:00 · 7/24 acil destek',
  districts: ['Muratpaşa', 'Kepez', 'Konyaaltı', 'Lara', 'Belek', 'Serik', 'Manavgat', 'Side', 'Alanya', 'Kemer', 'Kaş', 'Kumluca'],
}

export const waLink = (text = 'Merhaba, bilgi almak istiyorum.') =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`

export const stats = [
  { value: '6+', label: 'yıllık deneyim' },
  { value: '200+', label: 'tamamlanan proje' },
  { value: '7/24', label: 'destek ve izleme' },
  { value: '24 saat', label: 'içinde yazılı teklif' },
]

export type IconName =
  | 'globe' | 'code' | 'headset' | 'compass' | 'cctv' | 'network'

export interface Service {
  slug: string
  icon: IconName
  title: string
  short: string // kartta görünen tek cümle
  answer: string // GEO: yapay zekâ asistanlarının alıntılayacağı kısa, net cevap
  image: string
  forWho: string[]
  includes: { title: string; text: string }[]
  steps: string[]
  faqs: { q: string; a: string }[]
  keywords: string
}

export const services: Service[] = [
  {
    slug: 'web-sitesi',
    icon: 'globe',
    title: 'Web Sitesi & Dijital',
    short: 'Google’da ve yapay zekâ asistanlarında bulunan, hızlı ve güvenli web siteleri.',
    answer:
      'Comodo Teknoloji, Antalya’da kurumsal web sitesi, e-ticaret sitesi ve SEO/GEO hizmeti veren bir yazılım firmasıdır. Siteler mobil uyumlu, hızlı ve güvenli kurulur; Google’da ve ChatGPT gibi yapay zekâ asistanlarında bulunacak şekilde yapılandırılır.',
    image: 'web-sitesi.jpg',
    forWho: ['Klinik, hukuk bürosu ve ofisler', 'Otel, restoran ve turizm işletmeleri', 'Üretici ve e-ticaret firmaları', 'Yeni kurulan işletmeler'],
    includes: [
      { title: 'Kurumsal web sitesi', text: 'Markanıza özel tasarım, mobil uyum, hızlı açılış.' },
      { title: 'E-ticaret', text: 'Ürün, sepet, ödeme ve kargo entegrasyonu.' },
      { title: 'SEO + GEO', text: 'Google ve yapay zekâ aramalarında görünürlük, yapılandırılmış veri, llms.txt.' },
      { title: 'Reklam & yerel SEO', text: 'Google Ads, Meta reklamları, Google İşletme Profili.' },
      { title: 'İçerik & çekim', text: 'Blog yazıları, yerinde foto-video çekimi, sosyal medya planı.' },
      { title: 'Güvenlik', text: 'HTTPS, güvenlik başlıkları, bot korumalı formlar, KVKK onayı.' },
    ],
    steps: ['Keşif ve hedef belirleme', 'Site haritası ve içerik', 'Tasarım', 'Geliştirme ve güvenlik', 'SEO / GEO kurulumu', 'Yayın ve büyüme'],
    faqs: [
      { q: 'Web sitesi kaç günde hazır olur?', a: 'Basit kurumsal siteler birkaç haftada yayına alınır. E-ticaret ve çok dilli projelerde süre kapsamla birlikte netleşir.' },
      { q: 'GEO nedir, neden önemli?', a: 'GEO (Generative Engine Optimization), sitenizin ChatGPT, Gemini gibi yapay zekâ asistanlarının cevaplarında kaynak olarak gösterilmesini sağlayan çalışmadır. Müşterileriniz artık yalnızca Google’da değil, bu asistanlarda da arama yapıyor.' },
      { q: 'Siteyi sonradan kendim güncelleyebilir miyim?', a: 'Evet. İhtiyaca göre yönetim paneli kurulur; tüm şifre ve dokümanlar size teslim edilir.' },
    ],
    keywords: 'antalya web sitesi, web tasarım antalya, e-ticaret sitesi, seo antalya, geo optimizasyonu',
  },
  {
    slug: 'yazilim-erp',
    icon: 'code',
    title: 'Yazılım & ERP',
    short: 'İşinize özel yazılım, ERP kurulum ve entegrasyonu, mobil uygulama.',
    answer:
      'Comodo Teknoloji, işletmelere özel yazılım geliştirir, ERP sistemlerini kurar ve mevcut sistemlerle (PMS, muhasebe, HKS, plaka tanıma) entegre eder. Web paneli, iOS ve Android uygulamaları, RFID ve görüntü işleme çözümleri tek ekipten sunulur.',
    image: 'yazilim-erp.jpg',
    forWho: ['Stok, üretim ve satışı Excel’le yürüten firmalar', 'Oteller ve tesisler', 'Hal, tarım ve hayvancılık işletmeleri', 'Birden fazla şubesi olan işletmeler'],
    includes: [
      { title: 'ERP kurulum & entegrasyon', text: 'Stok, satış, muhasebe ve üretimi tek sistemde toplarız.' },
      { title: 'Özel yazılım', text: 'Hazır paketin yetmediği yerde işinize göre yazılım.' },
      { title: 'Mobil uygulama', text: 'iOS ve Android, sahadaki ekip için.' },
      { title: 'RFID takip', text: 'Demirbaş, tekstil ve envanter sayımı dakikalar içinde.' },
      { title: 'Görüntü işleme & yapay zekâ', text: 'Kamera ile kişi/araç sayımı, hata tespiti, İSG kontrolü.' },
      { title: 'Entegrasyonlar', text: 'PMS, HKS, e-fatura, muhasebe ve özel API bağlantıları.' },
    ],
    steps: ['İş süreçlerini dinleme', 'Kapsam ve teklif', 'Prototip', 'Geliştirme', 'Kurulum ve eğitim', 'Destek ve geliştirme'],
    faqs: [
      { q: 'Hazır ERP mi, özel yazılım mı almalıyım?', a: 'Süreçleriniz standartsa hazır ERP daha hızlı ve ekonomiktir. Sektörünüze özgü işler varsa ERP’yi özel modüllerle tamamlarız. Karar öncesi ücretsiz ihtiyaç analizi yapıyoruz.' },
      { q: 'Mevcut programımdaki veriler kaybolur mu?', a: 'Hayır. Veri aktarımı planlanır, eski ve yeni sistem bir süre paralel çalıştırılır.' },
      { q: 'Kendi ürünleriniz var mı?', a: 'Evet: ComodoRFID, Sürü Yönetim Sistemi, HKS Paneli ve Hotalyze. Ürünler sayfasından inceleyebilirsiniz.' },
    ],
    keywords: 'erp yazılımı antalya, özel yazılım geliştirme, mobil uygulama, rfid takip sistemi, yazılım firması antalya',
  },
  {
    slug: 'bt-destek',
    icon: 'headset',
    title: 'BT Destek & Kurulum',
    short: 'Bilgisayar, sunucu, yazıcı ve ağ sorunlarınıza yerinde ve uzaktan destek.',
    answer:
      'Comodo Teknoloji, Antalya’daki işletmelere yerinde ve uzaktan BT desteği verir: bilgisayar, sunucu, yazıcı, e-posta ve ağ kurulumu, periyodik bakım ve 7/24 izleme. Tek seferlik destek veya aylık bakım anlaşması (SLA) seçilebilir.',
    image: 'bt-destek.jpg',
    forWho: ['BT personeli olmayan KOBİ’ler', 'Ofis, klinik ve mağazalar', 'Oteller ve siteler', 'Yeni ofise taşınan firmalar'],
    includes: [
      { title: 'Yerinde & uzaktan destek', text: 'Sorun bildirin, uzaktan bağlanalım ya da gelelim.' },
      { title: 'Kurulum', text: 'Bilgisayar, sunucu, yazıcı, e-posta ve yazılım kurulumu.' },
      { title: 'Bakım anlaşması (SLA)', text: 'Aylık sabit ücret, garantili müdahale süresi.' },
      { title: '7/24 izleme', text: 'Arıza olmadan haber alan sistemler.' },
      { title: 'Yedekleme', text: '3-2-1 kuralıyla otomatik yedek, kolay geri dönüş.' },
      { title: 'Ofis taşıma', text: 'Kablolama, cihaz kurulumu ve kesintisiz geçiş.' },
    ],
    steps: ['Sorunu dinleme', 'Uzaktan ilk müdahale', 'Gerekirse yerinde servis', 'Raporlama', 'Kalıcı çözüm önerisi'],
    faqs: [
      { q: 'Hangi bölgelere yerinde geliyorsunuz?', a: `Antalya genelinde: ${'Muratpaşa, Kepez, Konyaaltı, Lara, Belek, Serik, Manavgat, Side, Alanya, Kemer, Kaş ve Kumluca'}.` },
      { q: 'Tek seferlik destek alabilir miyim?', a: 'Evet. İsterseniz tek seferlik çağrı, isterseniz aylık bakım anlaşması yapabiliriz.' },
      { q: 'Acil durumda ne yapmalıyım?', a: '7/24 acil destek hattımızı arayın veya WhatsApp’tan yazın.' },
    ],
    keywords: 'bt destek antalya, bilgisayar teknik servis antalya, it destek, sunucu kurulumu, bakım anlaşması',
  },
  {
    slug: 'bt-danismanlik',
    icon: 'compass',
    title: 'BT & Güvenlik Danışmanlığı',
    short: 'Yatırımdan önce doğru karar: ihtiyaç analizi, şartname, teklif karşılaştırma.',
    answer:
      'Comodo Teknoloji, teknoloji yatırımı yapacak işletmelere bağımsız BT danışmanlığı verir: ihtiyaç analizi, teknik şartname hazırlama, teklif karşılaştırma, kurulum denetimi ve KVKK / 5651 uyumu. Amaç gereksiz harcamayı önleyip doğru sistemi seçmektir.',
    image: 'bt-danismanlik.jpg',
    forWho: ['Yeni bina veya tesis kuranlar', 'Sistemini yenileyecek oteller ve fabrikalar', 'Birden fazla teklif alıp karar veremeyenler', 'KVKK / 5651 uyumu gereken işletmeler'],
    includes: [
      { title: 'İhtiyaç analizi', text: 'Ne gerekiyor, ne gereksiz — yerinde keşifle netleştiririz.' },
      { title: 'Teknik şartname', text: 'Tedarikçilere verilecek net, karşılaştırılabilir şartname.' },
      { title: 'Teklif karşılaştırma', text: 'Gelen teklifleri kalem kalem değerlendiririz.' },
      { title: 'Kurulum denetimi', text: 'Başka firmanın yaptığı kurulumu test eder, raporlarız.' },
      { title: 'KVKK & 5651', text: 'Loglama, hotspot ve veri güvenliği uyumu.' },
      { title: 'Dijital dönüşüm', text: 'Kâğıt ve Excel süreçlerini dijitale taşıma yol haritası.' },
    ],
    steps: ['Ücretsiz ilk görüşme', 'Yerinde keşif', 'Rapor ve öneriler', 'Şartname / teklif desteği', 'Uygulama denetimi'],
    faqs: [
      { q: 'Danışmanlık için sizden ürün almam gerekir mi?', a: 'Hayır. Danışmanlık hizmeti bağımsızdır; raporu alıp uygulamayı istediğiniz firmaya yaptırabilirsiniz.' },
      { q: '5651 loglama zorunlu mu?', a: 'Misafirlerine internet erişimi sağlayan otel, kafe, site gibi işletmeler için 5651 sayılı kanun gereği zaman damgalı log tutmak zorunludur.' },
    ],
    keywords: 'bt danışmanlığı antalya, bilişim danışmanlığı, teknik şartname, 5651 loglama, kvkk uyum',
  },
  {
    slug: 'guvenlik-kamera',
    icon: 'cctv',
    title: 'Güvenlik Kamera Sistemleri',
    short: 'IP kamera, termal kamera, plaka tanıma ve merkezi izleme kurulumu.',
    answer:
      'Comodo Teknoloji, Antalya’da güvenlik kamera sistemleri kurar: IP ve termal kameralar, plaka tanıma (PTS) ve bariyer, video analitiği ve merkezi izleme. Kamera yerleri DORI standardına göre planlanır; kayıtlar 30, 60 veya 90 gün saklanacak şekilde kurgulanır.',
    image: 'guvenlik-kamera.jpg',
    forWho: ['Otel ve siteler', 'Fabrika ve depolar', 'AVM ve mağazalar', 'Restoran ve kafeler'],
    includes: [
      { title: 'IP kamera sistemleri', text: 'Gece görüşlü, yüksek çözünürlüklü, telefondan izleme.' },
      { title: 'Plaka tanıma & bariyer', text: 'Temassız araç geçişi, giriş-çıkış kayıtları.' },
      { title: 'Termal kamera', text: 'Geniş alan ve çevre güvenliği.' },
      { title: 'Video analitiği', text: 'Kişi/araç sayımı, alan ihlali, yoğunluk haritası.' },
      { title: 'Merkezi izleme', text: 'Birden fazla lokasyonu tek ekrandan izleyin.' },
      { title: 'Bakım', text: 'Periyodik kontrol, kayıt testi, arıza müdahalesi.' },
    ],
    steps: ['Ücretsiz keşif', 'Kamera yerleşim planı (DORI)', 'Teklif', 'Kurulum', 'Test ve eğitim', 'Bakım'],
    faqs: [
      { q: 'Kameraları telefondan izleyebilir miyim?', a: 'Evet. Tüm sistemler mobil uygulama ile güvenli şekilde uzaktan izlenecek biçimde kurulur.' },
      { q: 'Kayıtlar kaç gün saklanır?', a: 'İhtiyaca göre 30, 60 veya 90 gün. Disk kapasitesi kamera sayısı ve kalitesine göre hesaplanır.' },
      { q: 'Hangi markalarla çalışıyorsunuz?', a: 'Hikvision, Dahua ve Hanwha başta olmak üzere ihtiyaca uygun markayı öneriyoruz.' },
    ],
    keywords: 'güvenlik kamerası antalya, kamera sistemi kurulumu, plaka tanıma sistemi, ip kamera, cctv antalya',
  },
  {
    slug: 'network-altyapi',
    icon: 'network',
    title: 'Network & Siber Güvenlik',
    short: 'Kesintisiz Wi-Fi, kablolama, firewall ve fidye yazılımına karşı koruma.',
    answer:
      'Comodo Teknoloji, kurumsal network ve siber güvenlik altyapısı kurar: Wi-Fi 6/7, yönetilebilir switch, yapısal kablolama (CAT6A, fiber), firewall, EDR, yedekleme ve 5651 uyumlu hotspot. Kurulumlar test raporu ve ağ şemasıyla teslim edilir.',
    image: 'network-altyapi.jpg',
    forWho: ['Wi-Fi şikâyeti alan oteller', 'Fabrika ve OSB tesisleri', 'Çok katlı ofisler', 'Fidye yazılımından korunmak isteyen her işletme'],
    includes: [
      { title: 'Kurumsal Wi-Fi', text: 'Saha ölçümüyle planlanmış, kopmayan kablosuz ağ.' },
      { title: 'Yapısal kablolama', text: 'CAT6A, fiber omurga, etiketli kabinler, test raporu.' },
      { title: 'Firewall', text: 'FortiGate, Sophos ile yönetilen güvenlik duvarı.' },
      { title: 'Siber güvenlik', text: 'EDR, e-posta güvenliği, fidye yazılımı koruması.' },
      { title: '5651 & hotspot', text: 'Misafir interneti, zaman damgalı yasal loglama.' },
      { title: 'Merkezi izleme', text: 'Arızayı siz fark etmeden görürüz.' },
    ],
    steps: ['Saha ölçümü', 'Projelendirme', 'Kurulum (kesintisiz)', 'Test ve raporlama', 'Teslim ve eğitim', '7/24 izleme'],
    faqs: [
      { q: 'Kurulum sırasında işimiz durur mu?', a: 'Hayır. Sıfır kesinti politikasıyla blok blok, düşük yoğunluk saatlerinde ve geri dönüş planıyla çalışıyoruz.' },
      { q: 'Hangi markaları kullanıyorsunuz?', a: 'Cisco, Aruba, Ruijie, TP-Link Omada, MikroTik, FortiGate ve Sophos.' },
    ],
    keywords: 'kurumsal network antalya, otel wifi kurulumu, yapısal kablolama, firewall, siber güvenlik antalya',
  },
]

export const products = [
  { name: 'ComodoRFID', tag: 'Otel envanter', text: 'Otel demirbaş ve tekstilini UHF RFID ile oda oda sayın; zimmet, transfer ve kayıp raporu.' },
  { name: 'Sürü Yönetim Sistemi', tag: 'Hayvancılık', text: 'Hayvan kartı, aşı, tohumlama, süt ve kantar takibi; web, mobil ve RFID.' },
  { name: 'HKS Paneli', tag: 'Hal Kayıt Sistemi', text: 'HKS satış, alış ve sevk bildirimleri tek panelden; künye bazlı stok, toplu Excel.' },
  { name: 'Hotalyze', tag: 'Otel itibar yönetimi', text: 'Google, Tripadvisor, HolidayCheck ve diğer platformlardaki yorumlar tek ekranda, tek puanla.' },
]

export const projects = [
  { name: 'MC Raft Antalya', type: 'Web sitesi · 3 dil', url: 'https://mcraftantalya.com/', live: true },
  { name: 'Rich Garage', type: 'Web sitesi · 3D tur, randevu', url: 'https://richgarage.com.tr/', live: true },
  { name: 'Luxury Garage', type: 'Web sitesi · PPF simülatörü', url: 'https://luxurycarantalya.com.tr/', live: true },
  { name: 'Diş Kliniği', type: 'Tasarım örneği', url: '', live: false },
  { name: 'Lüks Emlak', type: 'Tasarım örneği', url: '', live: false },
  { name: 'Hukuk Bürosu', type: 'Tasarım örneği', url: '', live: false },
]

export const brands = ['Cisco', 'Aruba', 'Ruijie', 'TP-Link Omada', 'MikroTik', 'FortiGate', 'Sophos', 'Hikvision', 'Dahua', 'Hanwha']

export const process = [
  { title: 'Ücretsiz keşif', text: 'Dinliyoruz, gerekirse yerinde inceliyoruz.' },
  { title: '24 saatte teklif', text: 'Kalem kalem, yazılı ve net.' },
  { title: 'Kurulum', text: 'İşinizi durdurmadan, planlı şekilde.' },
  { title: 'Teslim + destek', text: 'Şifreler, dokümanlar sizde; 7/24 yanınızdayız.' },
]

export const homeFaqs = [
  { q: 'Comodo Teknoloji ne iş yapar?', a: 'Comodo Teknoloji, Antalya merkezli bir yazılım ve teknoloji firmasıdır. Web sitesi, özel yazılım ve ERP, BT destek ve kurulum, BT danışmanlığı, güvenlik kamera sistemleri, network ve siber güvenlik hizmetlerini tek ekipten verir.' },
  { q: 'Hangi bölgelerde hizmet veriyorsunuz?', a: 'Antalya genelinde yerinde hizmet veriyoruz: Muratpaşa, Kepez, Konyaaltı, Lara, Belek, Serik, Manavgat, Side, Alanya, Kemer, Kaş ve Kumluca. Yazılım ve web projelerinde Türkiye geneline uzaktan çalışıyoruz.' },
  { q: 'Teklif ne kadar sürede hazırlanır?', a: 'Standart keşiften sonra 24 saat içinde yazılı teklif veriyoruz. Çok bloklu otel ve kampüs projelerinde süre 2–3 iş günüdür.' },
  { q: 'Kurulumdan sonra destek veriyor musunuz?', a: 'Evet. Tek seferlik kurulum da yapıyoruz, aylık bakım anlaşmasıyla (SLA) 7/24 izleme ve destek de veriyoruz.' },
  { q: 'Keşif ücretli mi?', a: 'Hayır, ilk görüşme ve keşif ücretsizdir.' },
]
