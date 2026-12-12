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
  // Antalya dışındaki hizmet bölgeleri
  regions: [
    { name: 'Muğla', note: 'Yerinde keşif, kurulum ve destek' },
    { name: 'Marmaris', note: 'Yerinde keşif, kurulum ve destek' },
    { name: 'Denizli', note: 'Yerinde keşif, kurulum ve destek' },
    { name: 'Isparta', note: 'Yerinde keşif, kurulum ve destek' },
  ],
}

export const regionText =
  'Antalya’nın tüm ilçeleri (Muratpaşa, Kepez, Konyaaltı, Lara, Belek, Serik, Manavgat, Side, Alanya, Kemer, Kaş, Kumluca) ile Muğla, Marmaris, Denizli ve Isparta'

export const waLink = (text = 'Merhaba, bilgi almak istiyorum.') =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`

export const stats = [
  { value: '6+', label: 'yıllık deneyim' },
  { value: '200+', label: 'tamamlanan proje' },
  { value: '7/24', label: 'destek ve izleme' },
  { value: '24 saat', label: 'içinde yazılı teklif' },
]

export type IconName = 'web' | 'software' | 'support' | 'consult' | 'camera' | 'security'

export interface ServiceSection {
  title: string
  text: string
  image: string
  bullets: string[]
}

export interface Service {
  slug: string
  icon: IconName
  title: string
  short: string // kartta görünen tek cümle
  answer: string // GEO: yapay zekâ asistanlarının alıntılayacağı kısa, net cevap
  image: string
  highlights: { value: string; label: string }[]
  intro: string[]
  sections: ServiceSection[]
  forWho: string[]
  includes: { title: string; text: string }[]
  steps: { title: string; text: string }[]
  related?: 'projects' | 'products'
  faqs: { q: string; a: string }[]
  keywords: string
}

export const services: Service[] = [
  {
    slug: 'web-sitesi',
    icon: 'web',
    title: 'Web Sitesi & Dijital',
    short: 'Google’da ve yapay zekâ asistanlarında bulunan, hızlı ve güvenli web siteleri.',
    answer:
      'Comodo Teknoloji, Antalya’da kurumsal web sitesi, e-ticaret sitesi ve SEO/GEO hizmeti veren bir yazılım firmasıdır. Siteler mobil uyumlu, hızlı ve güvenli kurulur; Google’da ve ChatGPT gibi yapay zekâ asistanlarında bulunacak şekilde yapılandırılır.',
    image: 'web-sitesi.jpg',
    highlights: [
      { value: '%100', label: 'mobil uyumlu' },
      { value: '< 2 sn', label: 'hedef açılış süresi' },
      { value: 'SEO + GEO', label: 'altyapısı hazır' },
    ],
    intro: [
      'Bugün müşterileriniz sizi önce internette arıyor: Google’da, haritada, hatta ChatGPT’ye “Antalya’da iyi bir diş kliniği” diye sorarak. Web siteniz bu aramalarda görünmüyorsa, o müşteri rakibinize gidiyor.',
      'Biz bir yazılım firması olarak sitenizi yalnızca güzel görünecek şekilde değil; hızlı açılacak, güvenli olacak ve arama motorları ile yapay zekâ asistanları tarafından doğru anlaşılacak şekilde kodluyoruz. Tasarım, içerik, reklam ve ölçümleme aynı ekipten çıkıyor.',
    ],
    sections: [
      {
        title: 'Markanıza özel tasarım',
        text: 'Hazır şablon değil; sektörünüzü, müşterinizi ve rakiplerinizi inceleyerek tasarlıyoruz. Ziyaretçinin aradığını 3 saniyede bulduğu, sizi aramaya ya da WhatsApp’tan yazmaya yönlendiren sade sayfalar.',
        image: 'tasarim.jpg',
        bullets: ['Rakip ve sektör analizi', 'Mobil öncelikli arayüz', 'Tek tıkla arama / WhatsApp / randevu', 'Çok dilli yapı (TR, EN, DE, RU)'],
      },
      {
        title: 'E-ticaret ve online satış',
        text: 'Ürünlerinizi 7/24 satan, stok ve sipariş takibi kolay bir mağaza. Sanal POS, kargo ve e-fatura entegrasyonları kurulu teslim edilir.',
        image: 'eticaret.jpg',
        bullets: ['Sanal POS ve taksit', 'Kargo ve e-fatura entegrasyonu', 'Stok, kampanya ve kupon yönetimi', 'Pazaryeri entegrasyonu'],
      },
      {
        title: 'SEO, GEO ve reklam',
        text: 'Yerel aramalarda üst sıralara çıkmanız için teknik SEO, Google İşletme Profili ve içerik çalışması yapıyoruz. GEO ile sitenizi yapay zekâ asistanlarının kaynak olarak göstereceği şekilde yapılandırıyoruz. Hızlı sonuç için Google ve Meta reklamlarını dönüşüm takibiyle yönetiyoruz.',
        image: 'seo.jpg',
        bullets: ['Teknik SEO ve yapılandırılmış veri (Schema)', 'llms.txt ve yapay zekâ bot erişimi', 'Google Ads ve Meta reklamları', 'Aylık performans raporu'],
      },
    ],
    forWho: ['Klinik, hukuk bürosu ve ofisler', 'Otel, restoran ve turizm işletmeleri', 'Üretici ve e-ticaret firmaları', 'Yeni kurulan işletmeler'],
    includes: [
      { title: 'Alan adı & hosting', text: 'Kurulum, SSL sertifikası ve yedekleme.' },
      { title: 'Kurumsal e-posta', text: 'isim@firmaniz.com adresleri.' },
      { title: 'Güvenlik', text: 'HTTPS, güvenlik başlıkları, bot korumalı formlar.' },
      { title: 'KVKK', text: 'Aydınlatma metni, çerez onayı, form onayları.' },
      { title: 'Yönetim paneli', text: 'İçeriği kendiniz güncelleyin.' },
      { title: 'Analitik', text: 'Ziyaretçi, arama ve dönüşüm takibi.' },
    ],
    steps: [
      { title: 'Keşif', text: 'Hedefinizi, müşterinizi ve rakiplerinizi dinliyoruz.' },
      { title: 'İçerik planı', text: 'Site haritası ve sayfa metinlerini birlikte çıkarıyoruz.' },
      { title: 'Tasarım', text: 'Ana sayfa ve iç sayfa tasarımlarını onayınıza sunuyoruz.' },
      { title: 'Geliştirme', text: 'Kodlama, güvenlik ve hız optimizasyonu.' },
      { title: 'SEO / GEO', text: 'Yapılandırılmış veri, harita kaydı, yapay zekâ erişimi.' },
      { title: 'Yayın ve büyüme', text: 'Yayına alıyor, aylık raporla takip ediyoruz.' },
    ],
    related: 'projects',
    faqs: [
      { q: 'Web sitesi kaç günde hazır olur?', a: 'Basit kurumsal siteler birkaç haftada yayına alınır. E-ticaret ve çok dilli projelerde süre kapsamla birlikte netleşir.' },
      { q: 'GEO nedir, neden önemli?', a: 'GEO (Generative Engine Optimization), sitenizin ChatGPT, Gemini gibi yapay zekâ asistanlarının cevaplarında kaynak olarak gösterilmesini sağlayan çalışmadır. Müşterileriniz artık yalnızca Google’da değil, bu asistanlarda da arama yapıyor.' },
      { q: 'Siteyi sonradan kendim güncelleyebilir miyim?', a: 'Evet. İhtiyaca göre yönetim paneli kurulur; tüm şifre ve dokümanlar size teslim edilir.' },
      { q: 'Mevcut sitemi yenileyebilir misiniz?', a: 'Evet. Mevcut sitenizi analiz edip Google’daki sıralamanızı kaybetmeden (yönlendirmelerle) yeni siteye taşıyoruz.' },
      { q: 'Fiyat neye göre belirleniyor?', a: 'Sayfa sayısı, dil sayısı, e-ticaret ihtiyacı, özel modüller ve içerik/çekim desteğine göre. Keşiften sonra kalem kalem yazılı teklif veriyoruz.' },
    ],
    keywords: 'antalya web sitesi, web tasarım antalya, e-ticaret sitesi, seo antalya, geo optimizasyonu',
  },
  {
    slug: 'yazilim-erp',
    icon: 'software',
    title: 'Yazılım & ERP',
    short: 'İşinize özel yazılım, ERP kurulum ve entegrasyonu, mobil uygulama.',
    answer:
      'Comodo Teknoloji, işletmelere özel yazılım geliştirir, ERP sistemlerini kurar ve mevcut sistemlerle (PMS, muhasebe, HKS, plaka tanıma) entegre eder. Web paneli, iOS ve Android uygulamaları, RFID ve görüntü işleme çözümleri tek ekipten sunulur.',
    image: 'yazilim-erp.jpg',
    highlights: [
      { value: '6', label: 'kendi yazılım ürünümüz' },
      { value: 'Web + Mobil', label: 'iOS ve Android' },
      { value: 'API', label: 'her sisteme entegrasyon' },
    ],
    intro: [
      'Stok bir Excel’de, satış başka bir programda, muhasebe ayrı bir yerde… Bilgiyi birleştirmek için harcanan saatler, yanlış sayımlar ve kaybolan siparişler işletmenize her ay para kaybettiriyor.',
      'Biz önce iş süreçlerinizi dinliyoruz. Hazır bir ERP işinizi görüyorsa onu kurup uyarlıyoruz; görmüyorsa işinize özel yazılımı kendimiz geliştiriyoruz. Sonuç: tek ekrandan yönetilen, sahadaki ekibin telefondan kullandığı bir sistem.',
    ],
    sections: [
      {
        title: 'ERP kurulum ve uyarlama',
        text: 'Stok, satın alma, satış, üretim ve muhasebeyi tek sistemde topluyoruz. Eski verilerinizi aktarıyor, ekibinizi eğitiyor, geçiş döneminde eski ve yeni sistemi paralel çalıştırıyoruz.',
        image: 'erp-depo.jpg',
        bullets: ['Stok ve depo yönetimi', 'Satın alma ve satış süreçleri', 'Üretim planlama', 'E-fatura / e-irsaliye entegrasyonu'],
      },
      {
        title: 'Özel yazılım ve mobil uygulama',
        text: 'Hazır paketin karşılamadığı süreçler için web paneli ve iOS / Android uygulamaları geliştiriyoruz. Sahadaki ekip telefondan veri girer, yönetim anlık raporu görür.',
        image: 'mobil.jpg',
        bullets: ['Web yönetim paneli', 'iOS ve Android uygulama', 'Rol bazlı yetkilendirme', 'Raporlama ve dashboard'],
      },
      {
        title: 'RFID, IoT ve yapay zekâ',
        text: 'Demirbaş ve tekstili RFID ile dakikalar içinde sayıyor, sayaçları uzaktan okuyor, kamera görüntüsünden kişi/araç sayımı ve hata tespiti yapıyoruz.',
        image: 'yapay-zeka.jpg',
        bullets: ['UHF RFID envanter takibi', 'Uzaktan sayaç okuma (IoT)', 'Görüntü işleme ile sayım ve kalite kontrol', 'İSG baret/yelek kontrolü'],
      },
      {
        title: 'Entegrasyonlar',
        text: 'Kullandığınız sistemleri birbirine konuşturuyoruz: otel PMS, muhasebe programı, HKS, e-ticaret, plaka tanıma ve özel API’ler.',
        image: 'entegrasyon.jpg',
        bullets: ['PMS ve muhasebe entegrasyonu', 'HKS resmi web servisleri', 'Pazaryeri ve e-ticaret', 'Özel REST API geliştirme'],
      },
    ],
    forWho: ['Stok, üretim ve satışı Excel’le yürüten firmalar', 'Oteller ve tesisler', 'Hal, tarım ve hayvancılık işletmeleri', 'Birden fazla şubesi olan işletmeler'],
    includes: [
      { title: 'İhtiyaç analizi', text: 'Süreç haritası ve kapsam dokümanı.' },
      { title: 'Prototip', text: 'Geliştirmeden önce ekranları görün.' },
      { title: 'Veri aktarımı', text: 'Excel ve eski programdan güvenli taşıma.' },
      { title: 'Eğitim', text: 'Kullanıcı eğitimi ve kullanım kılavuzu.' },
      { title: 'Bulut / yerel kurulum', text: 'Sunucunuzda veya bulutta çalıştırma.' },
      { title: 'Bakım ve geliştirme', text: 'Yeni ihtiyaçlara göre sürekli gelişim.' },
    ],
    steps: [
      { title: 'Dinleme', text: 'İş süreçlerinizi yerinde inceliyoruz.' },
      { title: 'Kapsam ve teklif', text: 'Modül modül kapsam, süre ve fiyat.' },
      { title: 'Prototip', text: 'Ekran tasarımlarını onaylıyorsunuz.' },
      { title: 'Geliştirme', text: 'Ara teslimlerle, şeffaf ilerleme.' },
      { title: 'Kurulum ve eğitim', text: 'Veri aktarımı, paralel çalışma, eğitim.' },
      { title: 'Destek', text: 'Bakım, güncelleme ve yeni modüller.' },
    ],
    related: 'products',
    faqs: [
      { q: 'Hazır ERP mi, özel yazılım mı almalıyım?', a: 'Süreçleriniz standartsa hazır ERP daha hızlı ve ekonomiktir. Sektörünüze özgü işler varsa ERP’yi özel modüllerle tamamlarız. Karar öncesi ücretsiz ihtiyaç analizi yapıyoruz.' },
      { q: 'Mevcut programımdaki veriler kaybolur mu?', a: 'Hayır. Veri aktarımı planlanır, eski ve yeni sistem bir süre paralel çalıştırılır.' },
      { q: 'Yazılımın kaynak kodu kimde kalır?', a: 'Size özel geliştirilen yazılımlarda kaynak kodu ve dokümantasyon sözleşmeye göre size teslim edilir.' },
      { q: 'Kendi ürünleriniz var mı?', a: 'Evet: RandevunHazır, Kurye Yönetim Sistemi, ComodoRFID, Hotalyze, Sürü Yönetim Sistemi ve HKS Paneli. Ürünler sayfasından inceleyebilirsiniz.' },
    ],
    keywords: 'erp yazılımı antalya, özel yazılım geliştirme, mobil uygulama, rfid takip sistemi, yazılım firması antalya',
  },
  {
    slug: 'bt-destek',
    icon: 'support',
    title: 'BT Destek & Kurulum',
    short: 'Bilgisayar, sunucu, yazıcı ve ağ sorunlarınıza yerinde ve uzaktan destek.',
    answer:
      'Comodo Teknoloji, Antalya, Muğla, Denizli ve Isparta’daki işletmelere yerinde ve uzaktan BT desteği verir: bilgisayar, sunucu, yazıcı, e-posta ve ağ kurulumu, periyodik bakım ve 7/24 izleme. Tek seferlik destek veya aylık bakım anlaşması (SLA) seçilebilir.',
    image: 'bt-destek.jpg',
    highlights: [
      { value: '7/24', label: 'acil destek hattı' },
      { value: 'Uzaktan', label: 'dakikalar içinde bağlantı' },
      { value: 'SLA', label: 'garantili müdahale' },
    ],
    intro: [
      'Bilgisayar açılmıyor, yazıcı çalışmıyor, internet kesildi, e-postalar gitmiyor… Bir BT personeliniz yoksa her arıza işinizi durdurur ve “kimi arayacağız?” sorusu başlar.',
      'Comodo olarak sizin BT departmanınız oluyoruz. Sorunların çoğunu uzaktan bağlanarak dakikalar içinde çözüyor, gerekirse yerinde servis veriyoruz. Bakım anlaşmasıyla sistemlerinizi sürekli izliyor, arızayı siz fark etmeden önlüyoruz.',
    ],
    sections: [
      {
        title: 'Yerinde ve uzaktan teknik destek',
        text: 'Arızayı WhatsApp’tan ya da telefonla bildirin. Önce uzaktan bağlanıp çözmeye çalışıyoruz; olmazsa teknisyenimiz yerinde. Her müdahale raporlanır.',
        image: 'servis.jpg',
        bullets: ['Bilgisayar, yazıcı, tarayıcı arızaları', 'E-posta ve Office sorunları', 'Virüs temizliği', 'Donanım değişimi ve yükseltme'],
      },
      {
        title: 'Kurulum ve ofis taşıma',
        text: 'Yeni açılan ofis, şube veya tesisin tüm BT kurulumunu baştan sona yapıyoruz: kablolama, bilgisayarlar, sunucu, yazıcı, telefon ve kamera. Taşınmalarda işinizi durdurmadan geçiş sağlıyoruz.',
        image: 'ofis-ekip.jpg',
        bullets: ['Bilgisayar ve sunucu kurulumu', 'Kurumsal e-posta ve Microsoft 365', 'Yazıcı / santral kurulumu', 'Kesintisiz ofis taşıma'],
      },
      {
        title: 'Bakım anlaşması, izleme ve yedekleme',
        text: 'Aylık sabit ücretle garantili müdahale süresi, periyodik bakım ve 7/24 izleme. Verileriniz 3-2-1 kuralıyla otomatik yedeklenir; fidye yazılımına veya disk arızasına karşı hazırsınız.',
        image: 'switch.jpg',
        bullets: ['Garantili müdahale süresi (SLA)', 'Periyodik bakım ve güncelleme', '7/24 sistem izleme', '3-2-1 otomatik yedekleme'],
      },
    ],
    forWho: ['BT personeli olmayan KOBİ’ler', 'Ofis, klinik ve mağazalar', 'Oteller ve siteler', 'Yeni ofise taşınan firmalar'],
    includes: [
      { title: 'Envanter çıkarma', text: 'Tüm cihaz ve lisanslarınızın listesi.' },
      { title: 'Lisans yönetimi', text: 'Windows, Office, antivirüs lisansları.' },
      { title: 'Kullanıcı yönetimi', text: 'Yeni personel, şifre, yetki işlemleri.' },
      { title: 'Raporlama', text: 'Aylık müdahale ve durum raporu.' },
      { title: 'Danışmanlık', text: 'Yeni cihaz alımında doğru seçim.' },
      { title: 'Acil hat', text: '7/24 ulaşabileceğiniz destek.' },
    ],
    steps: [
      { title: 'Bildirin', text: 'Telefon, WhatsApp veya e-posta ile.' },
      { title: 'Uzaktan müdahale', text: 'Çoğu sorun dakikalar içinde çözülür.' },
      { title: 'Yerinde servis', text: 'Gerekirse teknisyen yola çıkar.' },
      { title: 'Rapor', text: 'Ne yapıldığı yazılı olarak iletilir.' },
      { title: 'Kalıcı çözüm', text: 'Tekrarlamaması için öneri sunulur.' },
    ],
    faqs: [
      { q: 'Hangi bölgelere yerinde geliyorsunuz?', a: `${regionText}.` },
      { q: 'Tek seferlik destek alabilir miyim?', a: 'Evet. İsterseniz tek seferlik çağrı, isterseniz aylık bakım anlaşması yapabiliriz.' },
      { q: 'Bakım anlaşmasının avantajı nedir?', a: 'Sabit aylık ücret, garantili müdahale süresi, düzenli bakım ve izleme. Arızalar oluşmadan önlenir, her çağrı için ayrı ücret ödemezsiniz.' },
      { q: 'Acil durumda ne yapmalıyım?', a: '7/24 acil destek hattımızı arayın veya WhatsApp’tan yazın.' },
    ],
    keywords: 'bt destek antalya, bilgisayar teknik servis antalya, it destek, sunucu kurulumu, bakım anlaşması',
  },
  {
    slug: 'bt-danismanlik',
    icon: 'consult',
    title: 'BT & Güvenlik Danışmanlığı',
    short: 'Yatırımdan önce doğru karar: ihtiyaç analizi, şartname, teklif karşılaştırma.',
    answer:
      'Comodo Teknoloji, teknoloji yatırımı yapacak işletmelere bağımsız BT danışmanlığı verir: ihtiyaç analizi, teknik şartname hazırlama, teklif karşılaştırma, kurulum denetimi ve KVKK / 5651 uyumu. Amaç gereksiz harcamayı önleyip doğru sistemi seçmektir.',
    image: 'bt-danismanlik.jpg',
    highlights: [
      { value: 'Bağımsız', label: 'ürün satma zorunluluğu yok' },
      { value: 'Yazılı', label: 'rapor ve şartname' },
      { value: 'KVKK + 5651', label: 'uyum desteği' },
    ],
    intro: [
      'Üç firmadan teklif aldınız; biri 40 kamera, biri 25 kamera öneriyor, fiyatlar arasında iki kat fark var. Hangisi doğru? Teknoloji yatırımında yanlış karar hem para hem zaman kaybettirir.',
      'Danışmanlık hizmetimizde tarafsız bir göz olarak yanınızdayız. Gerçek ihtiyacınızı yerinde tespit ediyor, tedarikçilere verilecek net bir şartname hazırlıyor ve gelen teklifleri kalem kalem karşılaştırıyoruz.',
    ],
    sections: [
      {
        title: 'İhtiyaç analizi ve yol haritası',
        text: 'Mevcut altyapınızı yerinde inceliyor, sorunları ve riskleri raporluyoruz. Ardından bütçenize uygun, öncelik sırasına konmuş bir yatırım planı çıkarıyoruz.',
        image: 'atolye.jpg',
        bullets: ['Yerinde altyapı denetimi', 'Risk ve sorun raporu', 'Önceliklendirilmiş yatırım planı', 'Dijital dönüşüm yol haritası'],
      },
      {
        title: 'Şartname ve teklif karşılaştırma',
        text: 'Tedarikçilerin aynı şeyi fiyatlayabilmesi için net bir teknik şartname hazırlıyoruz. Gelen teklifleri marka, model, adet ve işçilik bazında karşılaştırıp size yazılı öneri sunuyoruz.',
        image: 'sartname.jpg',
        bullets: ['Teknik şartname hazırlama', 'Kalem kalem teklif karşılaştırma', 'Kurulum denetimi ve kabul testi', 'Otel, fabrika ve site projeleri'],
      },
      {
        title: 'KVKK, 5651 ve siber güvenlik uyumu',
        text: 'Misafirlerine internet veren işletmeler 5651 sayılı kanun gereği log tutmak zorunda. Kişisel verileri işleyen herkes KVKK’ya uymak zorunda. Eksiklerinizi tespit edip uyumlu hale getiriyoruz.',
        image: 'siber.jpg',
        bullets: ['5651 loglama ve hotspot denetimi', 'KVKK teknik tedbirler', 'Siber güvenlik risk analizi', 'Personel farkındalık eğitimi'],
      },
    ],
    forWho: ['Yeni bina veya tesis kuranlar', 'Sistemini yenileyecek oteller ve fabrikalar', 'Birden fazla teklif alıp karar veremeyenler', 'KVKK / 5651 uyumu gereken işletmeler'],
    includes: [
      { title: 'Keşif raporu', text: 'Fotoğraflı, maddeli durum tespiti.' },
      { title: 'Bütçe planı', text: 'Öncelik sırasına göre maliyet.' },
      { title: 'Şartname', text: 'Tedarikçiye verilecek teknik doküman.' },
      { title: 'Teklif analizi', text: 'Karşılaştırma tablosu ve öneri.' },
      { title: 'Kabul testi', text: 'Kurulum sonrası doğrulama.' },
      { title: 'Uyum kontrolü', text: 'KVKK ve 5651 kontrol listesi.' },
    ],
    steps: [
      { title: 'İlk görüşme', text: 'Ücretsiz, ihtiyacınızı dinliyoruz.' },
      { title: 'Yerinde keşif', text: 'Altyapıyı inceliyor, ölçüm yapıyoruz.' },
      { title: 'Rapor', text: 'Bulgular ve önerilerle yazılı rapor.' },
      { title: 'Şartname / teklif', text: 'Tedarik sürecinde yanınızdayız.' },
      { title: 'Denetim', text: 'Kurulumu test edip kabul ediyoruz.' },
    ],
    faqs: [
      { q: 'Danışmanlık için sizden ürün almam gerekir mi?', a: 'Hayır. Danışmanlık hizmeti bağımsızdır; raporu alıp uygulamayı istediğiniz firmaya yaptırabilirsiniz.' },
      { q: '5651 loglama zorunlu mu?', a: 'Misafirlerine internet erişimi sağlayan otel, kafe, site gibi işletmeler için 5651 sayılı kanun gereği zaman damgalı log tutmak zorunludur.' },
      { q: 'Başka firmanın yaptığı kurulumu kontrol eder misiniz?', a: 'Evet. Kurulum denetimi ve kabul testi yaparak şartnameye uygunluğu yazılı olarak raporluyoruz.' },
    ],
    keywords: 'bt danışmanlığı antalya, bilişim danışmanlığı, teknik şartname, 5651 loglama, kvkk uyum',
  },
  {
    slug: 'guvenlik-kamera',
    icon: 'camera',
    title: 'Güvenlik Kamera Sistemleri',
    short: 'IP kamera, termal kamera, plaka tanıma ve merkezi izleme kurulumu.',
    answer:
      'Comodo Teknoloji, Antalya, Muğla, Denizli ve Isparta’da güvenlik kamera sistemleri kurar: IP ve termal kameralar, plaka tanıma (PTS) ve bariyer, video analitiği ve merkezi izleme. Kamera yerleri DORI standardına göre planlanır; kayıtlar 30, 60 veya 90 gün saklanacak şekilde kurgulanır.',
    image: 'guvenlik-kamera.jpg',
    highlights: [
      { value: 'DORI', label: 'standardında planlama' },
      { value: '30–90 gün', label: 'kayıt saklama' },
      { value: 'Mobil', label: 'telefondan canlı izleme' },
    ],
    intro: [
      'Kamera var ama olay anında yüz seçilmiyor, plaka okunmuyor, kayıt 3 gün önce silinmiş… Yanlış planlanmış bir kamera sistemi, ihtiyaç anında işe yaramaz.',
      'Biz kamera yerlerini ölçerek planlıyoruz: her noktada neyi görmek istediğinizi (algılama, tanıma, kimlik tespiti) belirleyip doğru lens ve çözünürlüğü seçiyoruz. Kayıt süresini, disk kapasitesini ve uzaktan izlemeyi baştan hesaplıyoruz.',
    ],
    sections: [
      {
        title: 'IP ve termal kamera sistemleri',
        text: 'Gece görüşlü, yüksek çözünürlüklü IP kameralar ve geniş alan güvenliği için termal kameralar. Tüm sistem telefondan güvenli şekilde izlenir.',
        image: 'guvenlik-kamera.jpg',
        bullets: ['DORI standardına göre yerleşim planı', 'Gece görüş ve renkli gece kameraları', 'Termal çevre güvenliği', 'Mobil uygulama ile canlı izleme'],
      },
      {
        title: 'Plaka tanıma ve bariyer sistemleri',
        text: 'Site, otel, fabrika ve otopark girişlerinde temassız araç geçişi. Tanımlı plakalar otomatik geçer, tüm giriş-çıkışlar kayıt altına alınır.',
        image: 'otopark.jpg',
        bullets: ['Plaka tanıma kamerası (PTS)', 'Bariyer ve bollard entegrasyonu', 'Misafir araç yönetimi', 'Giriş-çıkış raporları'],
      },
      {
        title: 'Video analitiği ve merkezi izleme',
        text: 'Kameralarınızı akıllı hale getiriyoruz: kişi ve araç sayımı, alan ihlali alarmı, yoğunluk haritası. Birden fazla lokasyonu tek ekrandan izleyin.',
        image: 'yapay-zeka.jpg',
        bullets: ['Kişi / araç sayımı', 'Alan ihlali ve hat geçme alarmı', 'Yoğunluk ve ısı haritası', 'Çok lokasyonlu merkezi izleme'],
      },
    ],
    forWho: ['Otel ve siteler', 'Fabrika ve depolar', 'AVM ve mağazalar', 'Restoran ve kafeler'],
    includes: [
      { title: 'Keşif ve plan', text: 'Kat planı üzerinde kamera yerleşimi.' },
      { title: 'Kayıt cihazı', text: 'Doğru disk kapasitesiyle NVR.' },
      { title: 'Kablolama', text: 'Etiketli, düzenli altyapı.' },
      { title: 'Kesintisiz güç', text: 'Elektrik kesintisinde kayıt devam eder.' },
      { title: 'Eğitim', text: 'İzleme, kayıt arama, dışa aktarma.' },
      { title: 'Bakım', text: 'Periyodik kontrol ve kayıt testi.' },
    ],
    steps: [
      { title: 'Ücretsiz keşif', text: 'Alanı yerinde inceliyoruz.' },
      { title: 'Yerleşim planı', text: 'DORI’ye göre kamera noktaları.' },
      { title: 'Teklif', text: 'Marka, model ve adetleriyle.' },
      { title: 'Kurulum', text: 'İşinizi aksatmadan, planlı.' },
      { title: 'Test ve eğitim', text: 'Görüş açıları ve kayıt kontrolü.' },
      { title: 'Bakım', text: 'Periyodik kontrol ve destek.' },
    ],
    faqs: [
      { q: 'Kameraları telefondan izleyebilir miyim?', a: 'Evet. Tüm sistemler mobil uygulama ile güvenli şekilde uzaktan izlenecek biçimde kurulur.' },
      { q: 'Kayıtlar kaç gün saklanır?', a: 'İhtiyaca göre 30, 60 veya 90 gün. Disk kapasitesi kamera sayısı ve kalitesine göre hesaplanır.' },
      { q: 'DORI nedir?', a: 'IEC 62676-4 standardındaki algılama, gözlem, tanıma ve kimlik tespiti seviyeleridir. Her kamera noktası, o noktada ne görmek istediğinize göre bu seviyelere göre planlanır.' },
      { q: 'Hangi markalarla çalışıyorsunuz?', a: 'Hikvision, Dahua ve Hanwha başta olmak üzere ihtiyaca uygun markayı öneriyoruz.' },
      { q: 'Mevcut analog kameralarımı değiştirmem gerekir mi?', a: 'Her zaman değil. Mevcut sistemi inceleyip yükseltme ile mi, yenileme ile mi daha ekonomik olacağını raporluyoruz.' },
    ],
    keywords: 'güvenlik kamerası antalya, kamera sistemi kurulumu, plaka tanıma sistemi, ip kamera, cctv antalya, muğla kamera, denizli kamera',
  },
  {
    slug: 'network-altyapi',
    icon: 'security',
    title: 'Network & Siber Güvenlik',
    short: 'Kesintisiz Wi-Fi, kablolama, firewall ve fidye yazılımına karşı koruma.',
    answer:
      'Comodo Teknoloji, kurumsal network ve siber güvenlik altyapısı kurar: Wi-Fi 6/7, yönetilebilir switch, yapısal kablolama (CAT6A, fiber), firewall, EDR, yedekleme ve 5651 uyumlu hotspot. Kurulumlar test raporu ve ağ şemasıyla teslim edilir.',
    image: 'network-altyapi.jpg',
    highlights: [
      { value: 'Wi-Fi 6/7', label: 'saha ölçümlü planlama' },
      { value: 'Fluke', label: 'test raporlu kablolama' },
      { value: 'Sıfır kesinti', label: 'kurulum politikası' },
    ],
    intro: [
      'Misafirler Wi-Fi’dan şikâyet ediyor, ofiste internet sürekli kopuyor, kabinde hangi kablonun nereye gittiğini kimse bilmiyor… Üstüne bir de fidye yazılımı riski.',
      'Biz ağınızı ölçerek tasarlıyor, düzenli ve etiketli kuruyor, test raporuyla teslim ediyoruz. Güvenlik duvarı, uç nokta koruması ve yedeklemeyle işletmenizi siber saldırılara karşı katmanlı olarak koruyoruz.',
    ],
    sections: [
      {
        title: 'Kurumsal Wi-Fi ve network',
        text: 'Saha ölçümüyle erişim noktası yerlerini belirliyor, yönetilebilir switch ve merkezi yönetimle kopmayan, hızlı bir ağ kuruyoruz. Oteller için oda oda kapsama garantisi.',
        image: 'switch.jpg',
        bullets: ['Saha ölçümü (site survey)', 'Wi-Fi 6 / 7 erişim noktaları', 'Yönetilebilir switch ve VLAN', 'Merkezi yönetim ve izleme'],
      },
      {
        title: 'Zayıf akım ve yapısal kablolama',
        text: 'CAT6A ve fiber omurga ile uzun ömürlü altyapı. Her kablo etiketli, her kabin düzenli; teslimde Fluke test raporu ve ağ şeması veriyoruz.',
        image: 'teknisyen.jpg',
        bullets: ['CAT6A ve fiber optik', 'Etiketli rack kabin düzeni', 'Fluke test raporu', 'Ağ şeması ve IP planı'],
      },
      {
        title: 'Siber güvenlik ve 5651',
        text: 'Firewall, EDR, e-posta güvenliği ve 3-2-1 yedeklemeyle katmanlı koruma. Misafir interneti için 5651 uyumlu, zaman damgalı loglama ve hotspot.',
        image: 'siber.jpg',
        bullets: ['FortiGate / Sophos firewall', 'EDR uç nokta koruması', 'Fidye yazılımına karşı yedekleme', '5651 loglama ve hotspot'],
      },
    ],
    forWho: ['Wi-Fi şikâyeti alan oteller', 'Fabrika ve OSB tesisleri', 'Çok katlı ofisler', 'Fidye yazılımından korunmak isteyen her işletme'],
    includes: [
      { title: 'Saha ölçümü', text: 'Kapsama ve parazit analizi.' },
      { title: 'Proje çizimi', text: 'Kat planı üzerinde ağ tasarımı.' },
      { title: 'Test raporu', text: 'Her hat için ölçüm sonucu.' },
      { title: 'Dokümantasyon', text: 'Ağ şeması, IP planı, şifreler.' },
      { title: 'Eğitim', text: 'Yönetim paneli kullanımı.' },
      { title: 'İzleme', text: '7/24 arıza takibi.' },
    ],
    steps: [
      { title: 'Saha ölçümü', text: 'Mevcut durumu ölçüyoruz.' },
      { title: 'Projelendirme', text: 'Kat planı, malzeme listesi, teklif.' },
      { title: 'Kurulum', text: 'Blok blok, düşük yoğunluk saatlerinde.' },
      { title: 'Test', text: 'Fluke testleri, kapsama ölçümü.' },
      { title: 'Teslim', text: 'Şema, IP planı, eğitim.' },
      { title: 'İzleme', text: '7/24 izleme ve SLA destek.' },
    ],
    faqs: [
      { q: 'Kurulum sırasında işimiz durur mu?', a: 'Hayır. Sıfır kesinti politikasıyla blok blok, düşük yoğunluk saatlerinde ve geri dönüş planıyla çalışıyoruz.' },
      { q: 'Hangi markaları kullanıyorsunuz?', a: 'Cisco, Aruba, Ruijie, TP-Link Omada, MikroTik, FortiGate ve Sophos.' },
      { q: 'Fidye yazılımına karşı en önemli önlem nedir?', a: 'Ağdan ayrı tutulan, düzenli test edilen yedek (3-2-1 kuralı). Buna firewall, EDR ve personel farkındalığı eklenince risk büyük ölçüde azalır.' },
    ],
    keywords: 'kurumsal network antalya, otel wifi kurulumu, yapısal kablolama, firewall, siber güvenlik antalya',
  },
]

export interface Product {
  name: string
  tag: string
  text: string
  image: string
  url?: string
}

export const products: Product[] = [
  { name: 'RandevunHazır', tag: 'Kuaför & salon randevu', text: 'Kuaför ve güzellik salonları için online randevu, WhatsApp hatırlatma, kasa, stok ve paket takibi; tek panelden.', image: 'randevunhazir.jpg', url: 'https://randevunhazır.com' },
  { name: 'Kurye Yönetim Sistemi', tag: 'Kurye & teslimat', text: 'Siparişleri kuryelere atayın, teslimat durumunu anlık takip edin, kurye ve teslimat raporlarını tek ekranda görün.', image: 'kurye.jpg' },
  { name: 'ComodoRFID', tag: 'Otel envanter', text: 'Otel demirbaş ve tekstilini UHF RFID ile oda oda sayın; zimmet, transfer ve kayıp raporu.', image: 'comodorfid.jpg' },
  { name: 'Hotalyze', tag: 'Otel itibar yönetimi', text: 'Google, Tripadvisor, HolidayCheck ve diğer platformlardaki yorumlar tek ekranda, tek puanla.', image: 'hotalyze.jpg' },
  { name: 'Sürü Yönetim Sistemi', tag: 'Hayvancılık', text: 'Hayvan kartı, aşı, tohumlama, süt ve kantar takibi; web, mobil ve RFID küpe.', image: 'suru.jpg' },
  { name: 'HKS Paneli', tag: 'Hal Kayıt Sistemi', text: 'HKS satış, alış ve sevk bildirimleri tek panelden; künye bazlı stok, toplu Excel.', image: 'hks.jpg' },
]

export interface Project {
  name: string
  type: string
  url: string
  image: string
  live: boolean // "Yayında" rozeti
  group: 'live' | 'sample' // Projeler sayfasındaki bölüm
}

export const projects: Project[] = [
  // Yayındaki web siteleri
  { name: 'MC Raft Antalya', type: 'Rafting firması · 3 dil, aktivite paketleri', url: 'https://mcraftantalya.com/', image: 'mcraft.jpg', live: true, group: 'live' },
  { name: 'Rich Garage', type: 'Araç bakım & detailing · 3D tur, simülatör', url: 'https://richgarage.com.tr/', image: 'richgarage.jpg', live: true, group: 'live' },
  { name: 'Luxury Garage', type: 'PPF & cam filmi · PPF simülatörü, teklif formu', url: 'https://luxurycarantalya.com.tr/', image: 'luxurygarage.jpg', live: true, group: 'live' },
  { name: 'KTL Lojistik', type: 'Lojistik firması · teklif formu, yönetim paneli', url: 'https://ktllojistik.com/', image: 'ktl.jpg', live: true, group: 'live' },
  // Sektörel tasarım ve yazılım örnekleri
  { name: 'Diş Kliniği', type: 'Klinik tasarım örneği · online randevu', url: 'https://comodo-teknoloji-ve-ticaret.github.io/dental/', image: 'dental.jpg', live: false, group: 'sample' },
  { name: 'KTL Lojistik', type: 'Lojistik sektörü · kurumsal site + yönetim paneli', url: 'https://ktllojistik.com/', image: 'ktl.jpg', live: true, group: 'sample' },
  { name: 'Diyetisyen Kliniği', type: 'Sağlık tasarım örneği · randevu, hesaplayıcı', url: 'https://comodo-teknoloji-ve-ticaret.github.io/diyetisyen/', image: 'diyetisyen.jpg', live: false, group: 'sample' },
  { name: 'MC Raft Antalya', type: 'Turizm & aktivite sektörü · çok dilli site', url: 'https://mcraftantalya.com/', image: 'mcraft.jpg', live: true, group: 'sample' },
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
  { q: 'Hangi bölgelerde hizmet veriyorsunuz?', a: `Yerinde hizmet bölgelerimiz: ${regionText}. Yazılım ve web projelerinde Türkiye geneline uzaktan çalışıyoruz.` },
  { q: 'Teklif ne kadar sürede hazırlanır?', a: 'Standart keşiften sonra 24 saat içinde yazılı teklif veriyoruz. Çok bloklu otel ve kampüs projelerinde süre 2–3 iş günüdür.' },
  { q: 'Kurulumdan sonra destek veriyor musunuz?', a: 'Evet. Tek seferlik kurulum da yapıyoruz, aylık bakım anlaşmasıyla (SLA) 7/24 izleme ve destek de veriyoruz.' },
  { q: 'Keşif ücretli mi?', a: 'Hayır, ilk görüşme ve keşif ücretsizdir.' },
]

/** "RandevunHazır" → "randevunhazir": ürün kartlarının sayfa içi bağlantı kimliği */
export const slugify = (s: string) =>
  s.toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
