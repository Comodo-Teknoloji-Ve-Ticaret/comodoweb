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
  slug: string
  name: string
  tag: string
  /** Kart üzerindeki kısa metin */
  text: string
  image: string
  /** Ürünün kendi web sitesi (varsa) */
  url?: string
  /** Detay sayfası başlığı */
  headline: string
  /** GEO: yapay zekâ asistanlarının alıntılayabileceği kısa özet */
  answer: string
  intro: string[]
  specs: string[]
  highlights: { value: string; label: string }[]
  modules: { title: string; text: string }[]
  forWho: string[]
  platforms: string[]
  faqs: { q: string; a: string }[]
  /** Ürün ekranları: gerçek ekran görüntüsü (real) ya da örnek verilerle temsili arayüz */
  shots: Shot[]
}

export interface Shot {
  image: string
  title: string
  text: string
  points: string[]
  phone?: boolean
}

export const products: Product[] = [
  {
    slug: 'randevunhazir',
    name: 'RandevunHazır',
    tag: 'Kuaför & salon randevu',
    text: 'Kuaför ve güzellik salonları için online randevu, WhatsApp hatırlatma, kasa, stok ve paket takibi; tek panelden.',
    image: 'randevunhazir.jpg',
    url: 'https://randevunhazır.com',
    headline: 'RandevunHazır: Salonunuz için online randevu ve işletme yönetimi',
    answer:
      'RandevunHazır, Comodo Teknoloji’nin kuaför, berber ve güzellik salonları için geliştirdiği online randevu ve salon yönetim programıdır. Müşteriler salonun bağlantısından 7/24 randevu alır; randevu takvimi, WhatsApp hatırlatma, müşteri kartı, kasa ve adisyon, personel primleri, stok ve paket satışı tek panelden yönetilir. Tek paket, sabit aylık fiyatla sunulur.',
    intro: [
      'Defter ve telefonla randevu tutmak, yoğun saatlerde kaçan aramalar ve unutulan randevular salonların en çok vakit kaybettiği işlerdir. RandevunHazır bu işleri tek bir panelde toplar.',
      'Salonunuza özel bir randevu bağlantısı oluşturulur. Müşteriniz bu bağlantıdan uygun saati ve personeli seçerek randevusunu gece 11’de bile alabilir; randevu öncesi WhatsApp hatırlatması gider.',
    ],
    specs: ['Online randevu sayfası', 'WhatsApp hatırlatma', 'Kasa & adisyon', 'Stok & paket', 'Çoklu şube', 'Web + mobil uyumlu'],
    highlights: [
      { value: '7/24', label: 'online randevu' },
      { value: 'Tek paket', label: 'tüm özellikler dahil' },
      { value: 'Aynı gün', label: 'kurulum ve geçiş' },
    ],
    modules: [
      { title: 'Online randevu sayfası', text: 'Salonunuza özel bağlantı; müşteri hizmeti, personeli ve saati kendisi seçer.' },
      { title: 'WhatsApp hatırlatma', text: 'Randevu öncesi müşteriye hatırlatma mesajı; unutulan randevu azalır.' },
      { title: 'Randevu takvimi', text: 'Personel bazlı günlük ve haftalık takvim, sürükle-bırak düzenleme.' },
      { title: 'Müşteri kartı ve boya formülü', text: 'Geçmiş işlemler, notlar ve boya formülleri müşteri kartında saklanır.' },
      { title: 'Kasa ve adisyon', text: 'Hizmet ve ürün satışları, ödeme tipleri ve günlük kasa kapanışı.' },
      { title: 'Personel primleri', text: 'Personel bazında yapılan işlemler ve prim hesabı.' },
      { title: 'Stok ve paket satışı', text: 'Ürün stoğu ve seanslı paket satışları; kalan seans takibi.' },
      { title: 'Raporlar', text: 'Ciro, hizmet, personel ve müşteri raporları.' },
      { title: 'Çoklu şube ve yetkiler', text: 'Birden fazla şube ve kullanıcı rolleriyle yetkilendirme.' },
    ],
    forWho: ['Kuaför ve berberler', 'Güzellik ve bakım salonları', 'Tırnak ve kirpik stüdyoları', 'Randevuyla çalışan her salon'],
    platforms: ['Web paneli', 'Mobil uyumlu randevu sayfası', 'WhatsApp'],
    shots: [
      { image: 'rh-takvim.webp', title: 'Personel bazlı randevu takvimi', text: 'Her personelin günü yan yana görünür. Randevuyu sürükleyerek taşır, kenarından çekerek uzatırsınız; online gelen randevular ayrıca işaretlenir.', points: ['Gün ve hafta görünümü', 'Beklenen ciro ve doluluk anlık', 'Onay bekleyen online randevular'] },
      { image: 'rh-mobil.webp', phone: true, title: 'Müşterinin gördüğü randevu sayfası', text: 'Salonunuza özel bağlantıdan müşteri şubeyi, hizmeti, personeli ve saati seçer; uygulama indirmeden telefondan randevu alır.', points: ['5 adımda randevu', 'Fiyat ve süre baştan görünür', '“Fark etmez” ile en uygun uzman'] },
      { image: 'rh-musteriler.webp', title: 'Müşteri kartı ve segmentler', text: 'Ziyaret sayısı, harcama, bakiye ve sıradaki randevu tek listede. VIP, borçlu, doğum günü ve uzun süredir gelmeyen müşterileri tek tıkla ayırın.', points: ['Gelmeme (no-show) takibi', 'Veresiye / bakiye', 'CSV dışa aktarım'] },
      { image: 'rh-raporlar.webp', title: 'Ciro ve performans raporları', text: 'Günlük ciro, ödeme yöntemleri, doluluk, gelmeme oranı ve en çok kazandıran hizmetler; şube bazında filtrelenir.', points: ['Bugün, 7 gün, 30 gün, ay', 'Şube karşılaştırma', 'En çok kazandıran hizmet ve ürünler'] },
      { image: 'rh-stok.webp', title: 'Stok ve kritik seviye uyarısı', text: 'Satış ve salon kullanımı ürünleri marka ve kategoriye göre izlenir; azalan ürünler otomatik uyarı verir.', points: ['Excel’den toplu ürün aktarımı', 'Kritik seviye uyarısı', 'Stok değeri (alış)'] },
    ],
    faqs: [
      { q: 'RandevunHazır’ı satın almadan deneyebilir miyim?', a: 'Evet. Demo salon üzerinden tüm özellikleri deneyebilirsiniz; bize WhatsApp’tan yazmanız yeterli.' },
      { q: 'Kurulum ne kadar sürer?', a: 'Hesabınızı birlikte kuruyoruz; hizmetler ve personel tanımlandıktan sonra aynı gün online randevu almaya başlayabilirsiniz.' },
      { q: 'Fiyatlandırma nasıl?', a: 'Tek paket ve sabit aylık fiyat; tüm özellikler dahildir. Güncel fiyat randevunhazır.com’da yer alır.' },
    ],
  },
  {
    slug: 'kurye-yonetim-sistemi',
    name: 'Kurye Yönetim Sistemi',
    tag: 'Kurye & teslimat',
    text: 'Siparişleri kuryelere atayın, teslimat durumunu anlık takip edin, kurye ve teslimat raporlarını tek ekranda görün.',
    image: 'kurye.jpg',
    headline: 'Kurye Yönetim Sistemi: Sipariş, kurye ve teslimat tek ekranda',
    answer:
      'Kurye Yönetim Sistemi, Comodo Teknoloji’nin teslimat yapan işletmeler için geliştirdiği yazılımdır. Siparişler kuryelere atanır, teslimat durumu anlık izlenir, kurye ve teslimat raporları tek ekranda görülür.',
    intro: [
      'Telefonla ve mesajla yürütülen kurye operasyonunda hangi siparişin kimde olduğu, ne zaman teslim edildiği kolayca kaybolur. Kurye Yönetim Sistemi bu bilgiyi tek ekranda toplar.',
      'Sistem işletmenizin iş akışına göre uyarlanır; ihtiyaçlarınızı bir demo görüşmesinde birlikte netleştiriyoruz.',
    ],
    specs: ['Sipariş atama', 'Anlık durum takibi', 'Kurye raporları', 'Teslimat raporları', 'Web paneli'],
    highlights: [
      { value: 'Tek ekran', label: 'sipariş ve kurye takibi' },
      { value: 'Anlık', label: 'teslimat durumu' },
      { value: 'Uyarlanabilir', label: 'iş akışınıza göre' },
    ],
    modules: [
      { title: 'Sipariş atama', text: 'Gelen siparişleri uygun kuryeye atayın, atamaları tek listeden yönetin.' },
      { title: 'Teslimat takibi', text: 'Her siparişin durumu (yolda, teslim edildi vb.) anlık olarak görünür.' },
      { title: 'Kurye raporları', text: 'Kurye bazında teslimat sayısı ve performans raporları.' },
      { title: 'Teslimat raporları', text: 'Günlük, haftalık ve dönemsel teslimat özetleri.' },
    ],
    forWho: ['Paket servis yapan restoranlar', 'Kurye firmaları', 'Teslimat yapan mağaza ve marketler'],
    platforms: ['Web paneli'],
    shots: [
      { image: 'kurye-operasyon.webp', title: 'Canlı operasyon panosu', text: 'Siparişler bekleyen, yolda ve teslim edildi sütunlarında akar. Hangi siparişin hangi kuryede olduğunu ve kaç dakikadır yolda olduğunu tek bakışta görürsünüz.', points: ['Sipariş atama', 'Anlık durum', 'Ortalama teslim süresi'] },
      { image: 'kurye-mobil.webp', phone: true, title: 'Kurye ekranı', text: 'Kurye aktif teslimatın adresini, ödeme bilgisini ve tahmini varışı telefonundan görür; teslim ettiğinde tek dokunuşla işaretler.', points: ['Adres ve not', 'Kapıda ödeme bilgisi', 'Tek dokunuşla teslim'] },
      { image: 'kurye-rapor.webp', title: 'Kurye ve teslimat raporları', text: 'Günlük teslimat sayısı, zamanında teslim oranı ve kurye bazında performans; Excel’e aktarılabilir.', points: ['Kurye performansı', 'Zamanında teslim oranı', 'Dönemsel karşılaştırma'] },
    ],
    faqs: [
      { q: 'Sistem kendi iş akışımıza uyarlanabilir mi?', a: 'Evet. Demo görüşmesinde iş akışınızı dinliyor, sistemi buna göre uyarlıyoruz.' },
    ],
  },
  {
    slug: 'comodorfid',
    name: 'ComodoRFID',
    tag: 'Otel envanter',
    text: 'Otel demirbaş ve tekstilini UHF RFID ile oda oda sayın; zimmet, transfer ve kayıp raporu.',
    image: 'comodorfid.jpg',
    headline: 'ComodoRFID: Otel RFID envanter ve tekstil takibi',
    answer:
      'ComodoRFID, otellerin demirbaş ve tekstil envanterini UHF RFID etiketlerle izleyen web ve Android tabanlı envanter sistemidir. Oda oda sayım yapar, zimmet ve çamaşırhane transferlerini kaydeder, kaybolan ürünü raporlar; elle sayımın saatlerini dakikalara indirir.',
    intro: [
      'Otellerde havlu, nevresim ve demirbaş sayımı elle yapıldığında saatler sürer ve kayıplar ancak sezon sonunda fark edilir. ComodoRFID her ürünü bir RFID etiketle tanımlar.',
      'Android el terminaliyle oda içi okutulduğunda eksik ve fazla ürünler anında listelenir; çamaşırhane, depo ve tedarikçi arasındaki her hareket irsaliyesiyle kayda geçer.',
    ],
    specs: ['UHF 865–868 MHz', 'EPC Gen2 etiket', 'Web paneli', 'Android el terminali', 'Zebra etiket yazıcı', 'Excel içe/dışa aktarım'],
    highlights: [
      { value: '~40 sn', label: 'bir odanın tüm okuması*' },
      { value: '200+', label: 'etiket tek okutmada*' },
      { value: 'Oda oda', label: 'eksik / fazla raporu' },
    ],
    modules: [
      { title: 'RFID etiketli demirbaş', text: 'EPC kodu, stok kartı ve grup bilgisiyle her ürünün kimliği.' },
      { title: 'Oda içeriği ve zimmet', text: 'Oda stok hedefi; departman ve personel zimmeti.' },
      { title: 'Hızlı sayım', text: 'Oda, kat ve lokasyon bazında sayım; eksik ve fazla listesi.' },
      { title: 'Transfer ve irsaliye', text: 'Çamaşırhane, depo ve tedarikçi arası transferler; cari ve irsaliye.' },
      { title: 'Arıza ve durum takibi', text: 'Lekeli, yırtık, bozuk ürünlerin durumu ve takibi.' },
      { title: 'Etiket yazıcı entegrasyonu', text: 'Zebra yazıcı, şablon ve etiket kodlama.' },
    ],
    forWho: ['Oteller ve resortlar', 'Otel zincirleri', 'Kendi çamaşırhanesi olan tesisler', 'Hastane ve klinikler', 'Yurt ve misafirhaneler'],
    platforms: ['Web yönetim paneli', 'Android el terminali (internet beklemeden okur, RSSI ile kayıp ürün arama)'],
    shots: [
      { image: 'rfid-sayim.webp', title: 'Kat kat, oda oda sayım', text: 'El terminaliyle okunan her oda haritada renklenir: tam, eksik ya da fazla. Eksik ürünün EPC kodu ve en son görüldüğü yer listelenir.', points: ['Oda bazında eksik / fazla', 'EPC ile ürün kimliği', 'Son görüldüğü lokasyon'] },
      { image: 'rfid-mobil.webp', phone: true, title: 'Android el terminali', text: 'Oda içinde tek okutmada yüzlerce etiket okunur; hedef ile okunan karşılaştırılır. Kayıp ürün, sinyal gücüyle (RSSI) yaklaşarak bulunur.', points: ['İnternet beklemeden okuma', 'Hedef / okunan karşılaştırması', 'RSSI ile kayıp ürün arama'] },
      { image: 'rfid-transfer.webp', title: 'Transfer ve irsaliye', text: 'Kat ofisi, çamaşırhane, depo ve tedarikçi arasındaki her hareket irsaliyesiyle kaydedilir; dönüşü bekleyen ürün sayısı anlık görünür.', points: ['Çamaşırhane döngüsü', 'Hasarlı iade', 'Excel’e aktarım'] },
    ],
    faqs: [
      { q: 'Bir odanın sayımı ne kadar sürer?', a: 'Ürün testlerimizdeki tipik değerlere göre standart bir otel odasının tüm tekstil ve demirbaşı yaklaşık 40 saniyede okunabilir; tek okutmada 200’den fazla etiket aynı anda okunur.' },
      { q: 'Hangi donanımlar gerekiyor?', a: 'UHF RFID etiketler, Android RFID el terminali ve etiket basmak için Zebra yazıcı. Keşifte ihtiyacı birlikte çıkarıyoruz.' },
      { q: 'Fiyat nasıl belirlenir?', a: 'Fiyat, oda ve ürün sayısına göre işletmenize özel teklifle belirlenir.' },
    ],
  },
  {
    slug: 'hotalyze',
    name: 'Hotalyze',
    tag: 'Otel itibar yönetimi',
    text: 'Google, Tripadvisor, HolidayCheck ve diğer platformlardaki yorumlar tek ekranda, tek puanla.',
    image: 'hotalyze.jpg',
    headline: 'Hotalyze: Otelinizin 9 platformdaki tüm yorumları tek ekranda',
    answer:
      'Hotalyze, otelin Google, Tripadvisor, HolidayCheck, Expedia, Agoda, OtelPuan, TopHotels, Zoover ve Check24’teki yorumlarını otomatik toplayan ve puanları tek 10’luk ölçekte birleştiren online itibar analiz platformudur. Yorumlar olumlu, nötr ve olumsuz olarak sınıflanır; dönemler karşılaştırılır.',
    intro: [
      'Her platform farklı ölçek kullanır: Google 5, HolidayCheck 6, Expedia 10 üzerinden puanlar. Bu yüzden otelin genel itibarını tek bakışta görmek zordur.',
      'Hotalyze tüm puanları ortak 10’luk ölçeğe çevirir; 7,5 ve üzeri olumlu, 5 ve altı olumsuz, arası nötr kabul edilir. Böylece tüm platformlar aynı eşikle değerlendirilir.',
    ],
    specs: ['9 yorum platformu', 'Ortak 10’luk ölçek', 'Otomatik duygu sınıflaması', 'Çoklu otel', '3 seviyeli yetki', 'Dönem karşılaştırma'],
    highlights: [
      { value: '9', label: 'yorum platformu' },
      { value: '10’luk', label: 'ortak puan ölçeği' },
      { value: 'Birkaç gün', label: 'içinde ilk rapor' },
    ],
    modules: [
      { title: 'Konsolide itibar özeti', text: 'Tüm platformların birleşik puanı ve dağılımı tek ekranda.' },
      { title: 'Platform detay raporları', text: 'Her platform için puan, yorum sayısı ve eğilim.' },
      { title: 'Yorum takibi', text: 'Yeni yorumlar, olumlu / nötr / olumsuz sınıflamasıyla listelenir.' },
      { title: 'Dönem karşılaştırma', text: 'İki dönemin puan ve yorum performansını karşılaştırın.' },
      { title: 'Ekip ve yetki', text: 'Üç seviyeli yetki ile ekip üyeleri kendi görmesi gerekeni görür.' },
      { title: 'Modüler paketler', text: 'İhtiyacınız olan modüllerle abonelik.' },
    ],
    forWho: ['Oteller ve resortlar', 'Otel zincirleri ve yönetim şirketleri', 'Misafir ilişkileri ekipleri', 'Otel satış ve pazarlama ekipleri'],
    platforms: ['Web paneli'],
    shots: [
      { image: 'hotalyze-ozet.webp', title: 'Tek ekranda konsolide itibar', text: '9 platformun puanı ortak 10’luk ölçeğe çevrilir; otelin genel puanı ve olumlu / nötr / olumsuz dağılımı tek ekranda görünür.', points: ['9 platform', 'Ortak 10’luk ölçek', 'Duygu dağılımı'] },
      { image: 'hotalyze-yorum.webp', title: 'Yorum takibi', text: 'Tüm platformlardan gelen yorumlar tek listede, orijinal puanı ve 10’luk karşılığıyla. En çok geçen konular hangi alanda iyileşme gerektiğini gösterir.', points: ['Olumlu / nötr / olumsuz filtre', 'Konu bazlı analiz', 'Haftalık özet'] },
      { image: 'hotalyze-donem.webp', title: 'Dönem karşılaştırma', text: 'Bu sezonu geçen sezonla karşılaştırın: puan, yorum sayısı ve olumlu oranındaki değişim tek grafikte.', points: ['İki dönem yan yana', 'Aylık eğilim', 'Değişim yüzdeleri'] },
    ],
    faqs: [
      { q: 'Hangi platformlar destekleniyor?', a: 'Google, Tripadvisor, HolidayCheck, Expedia, Agoda, OtelPuan, TopHotels, Zoover ve Check24.' },
      { q: 'Farklı ölçekler nasıl birleştiriliyor?', a: 'Tüm puanlar ortak 10’luk ölçeğe çevrilir; 7,5 ve üzeri olumlu, 5 ve altı olumsuz, arası nötr sayılır.' },
      { q: 'İlk rapor ne zaman hazır olur?', a: 'Otel bilgileriniz tanımlandıktan sonra ilk raporunuz birkaç gün içinde hazır olur.' },
    ],
  },
  {
    slug: 'suru-yonetim-sistemi',
    name: 'Sürü Yönetim Sistemi',
    tag: 'Hayvancılık',
    text: 'Hayvan kartı, aşı, tohumlama, süt ve kantar takibi; web, mobil ve RFID küpe.',
    image: 'suru.jpg',
    headline: 'Sürü Yönetim Sistemi: RFID, kantar ve mobil uygulamayla sürünüz tek ekranda',
    answer:
      'Sürü Yönetim Sistemi, büyükbaş işletmelerinin hayvan kartından sağlık kayıtlarına, tohumlamadan süt verimine, kantardan ilaç stoğuna kadar tüm süreçlerini tek platformda toplayan yazılımdır. Web paneli, iOS/Android uygulaması, RFID el terminali ve kantar istasyonu aynı veri tabanıyla çalışır.',
    intro: [
      'Defterde, Excel’de ve farklı programlarda tutulan sürü kayıtları; aşı tarihlerinin kaçmasına, süt ve tartım verisinin kaybolmasına yol açar.',
      'Sürü Yönetim Sistemi’nde dört platform tek merkezi sunucu ve tek veri tabanı kullanır. RFID küpe okunduğunda hayvanın kartı açılır, kantarda tartım çevrimdışı da kaydedilir.',
    ],
    specs: ['Web paneli', 'iOS & Android', 'UHF RFID el terminali', 'Kantar istasyonu', '12+ entegre modül', 'Çevrimdışı kantar'],
    highlights: [
      { value: '12+', label: 'entegre modül' },
      { value: '4', label: 'platform, tek veri tabanı' },
      { value: 'RFID', label: 'küpe ile hızlı kayıt' },
    ],
    modules: [
      { title: 'Hayvan kartı', text: 'Kimlik, soy, grup ve tüm geçmiş tek kartta.' },
      { title: 'Sağlık & tedavi', text: 'Hastalık, tedavi ve ilaç kayıtları.' },
      { title: 'Aşı takibi', text: 'Aşı takvimi ve yaklaşan aşı uyarıları.' },
      { title: 'Üreme yönetimi', text: 'Tohumlama, gebelik ve doğum takibi.' },
      { title: 'Süt üretimi', text: 'Hayvan ve grup bazında süt verimi.' },
      { title: 'Tartım & gelişim', text: 'Kantar entegrasyonuyla tartım ve gelişim grafikleri.' },
      { title: 'Stok & depo', text: 'Yem ve ilaç stoğu.' },
      { title: 'Uyarı, rapor ve toplu işlem', text: 'Bildirimler, raporlar, grafikler ve toplu işlemler; ayrıca sürüden çıkış ve buzağı besleme modülleri.' },
    ],
    forWho: ['Süt sığırcılığı işletmeleri', 'Besi çiftlikleri', 'Kooperatifler ve üretici birlikleri', 'Veteriner hekimler', 'Tarım yatırımcıları'],
    platforms: ['Web paneli', 'iOS ve Android uygulaması', 'RFID el terminali', 'Windows kantar istasyonu'],
    shots: [
      { image: 'suru-hayvan.webp', title: 'Hayvan kartı', text: 'Küpe numarasıyla açılan kartta hayvanın süt verimi, tartımı, üreme durumu, aşı takvimi ve tüm geçmişi bir arada.', points: ['Süt verimi grafiği', 'Sağlık ve aşı geçmişi', 'Üreme durumu'] },
      { image: 'suru-mobil.webp', phone: true, title: 'Mobil uygulama ve RFID', text: 'RFID küpe okutulduğunda hayvanın kartı telefonda açılır; aşı, tartım, tohumlama ve tedavi kaydı ahırda, anında girilir.', points: ['Küpe okutunca kart açılır', 'Hızlı kayıt butonları', 'Yaklaşan işlemler'] },
      { image: 'suru-pano.webp', title: 'Çiftlik panosu ve uyarılar', text: 'Toplam hayvan, sağmal sayısı, günlük süt ve bugünün uyarıları ilk ekranda: yaklaşan aşılar, gebelik kontrolleri, kritik stok.', points: ['Haftalık süt üretimi', 'Aşı ve doğum uyarıları', 'Toplu işlemler'] },
    ],
    faqs: [
      { q: 'Resmî hayvan kayıt sisteminin yerine geçer mi?', a: 'Hayır. Sürü Yönetim Sistemi işletmenin kendi yönetim aracıdır; resmî kayıt yükümlülükleri ayrıca devam eder.' },
      { q: 'İnternet olmadan çalışır mı?', a: 'Kantar istasyonu çevrimdışı tartım kaydedebilir; bağlantı geldiğinde veriler merkeze aktarılır.' },
      { q: 'Sistem nerede çalışır?', a: 'Bulutta veya işletmenizin kendi sunucusunda kurulabilir.' },
    ],
  },
  {
    slug: 'hks-paneli',
    name: 'HKS Paneli',
    tag: 'Hal Kayıt Sistemi',
    text: 'HKS satış, alış ve sevk bildirimleri tek panelden; künye bazlı stok, toplu Excel.',
    image: 'hks.jpg',
    headline: 'HKS Yönetim Paneli: Hal Kayıt Sistemi bildirimleri tek panelden',
    answer:
      'HKS Yönetim Paneli, sebze-meyve halindeki alım, satış ve sevk işlemlerini Ticaret Bakanlığı’nın resmî Hal Kayıt Sistemi’ne (HKS) bildiren, birden fazla firmanın aynı anda kullanabildiği web tabanlı yönetim platformudur. Künye bazlı stok, satış, sevk, raporlama ve muhasebe/ERP aktarımı tek ekrandadır.',
    intro: [
      'HKS bildirimlerini tek tek elle girmek hem zaman alır hem de hata riskini artırır. HKS Paneli resmî web servisleriyle doğrudan çalışır.',
      'Satışları sepetle veya Excel şablonuyla toplu bildirin; künye bazlı stok otomatik güncellensin, faturalar Logo, Netsis ve Mikro’ya aktarılsın.',
    ],
    specs: ['HKS resmî web servisleri', 'Çok firmalı', 'Excel ile toplu bildirim', 'Künye bazlı stok', 'Logo · Netsis · Mikro', 'Mobil uyumlu'],
    highlights: [
      { value: 'Sınırsız', label: 'firma, tek kurulum' },
      { value: 'Toplu', label: 'Excel ile bildirim' },
      { value: '3 ERP', label: 'Logo, Netsis, Mikro' },
    ],
    modules: [
      { title: 'HKS bağlantısı', text: 'Ticaret Bakanlığı HKS resmî web servisleriyle bildirim.' },
      { title: 'Üreticiler & alıcılar', text: 'Cari kartlar ve sık kullanılan kayıtlar.' },
      { title: 'Gelen bildirimler', text: 'Size yapılan bildirimler ve künye bazlı stok girişi.' },
      { title: 'Satış & sevk', text: 'Sepetli satış ve Excel şablonuyla toplu bildirim.' },
      { title: 'Fatura & ERP', text: 'e-Fatura / e-İrsaliye ve Logo, Netsis, Mikro aktarımı.' },
      { title: 'Aktivite kaydı ve firma özeti', text: 'Kim, ne zaman, hangi işlemi yaptı; firma bazında özet.' },
    ],
    forWho: ['Hal komisyoncuları', 'Sebze-meyve tüccarları', 'Üretici birlikleri ve kooperatifler', 'Market ve zincir tedarikçileri', 'Muhasebe büroları'],
    platforms: ['Web tabanlı panel (mobil uyumlu)'],
    shots: [
      { image: 'hks-satis.webp', title: 'Sepetle satış ve sevk bildirimi', text: 'Künyeleri sepete ekleyin, alıcıyı seçin ve tek tuşla HKS’ye bildirin. Stok ve sicil kontrolleri gönderimden önce yapılır, fatura ERP’ye aktarılır.', points: ['Künye ve sicil kontrolü', 'Excel şablonuyla toplu bildirim', 'Logo, Netsis, Mikro aktarımı'] },
      { image: 'hks-stok.webp', title: 'Künye bazlı stok', text: 'Gelen bildirimlerle stok otomatik oluşur; her künyede gelen, satılan ve kalan miktar görünür.', points: ['Açık künye takibi', 'Kalan miktar', 'Excel’e aktarım'] },
      { image: 'hks-gelen.webp', title: 'Gelen bildirimler', text: 'Üreticilerden ve kooperatiflerden size yapılan bildirimler durumlarıyla listelenir; miktar farkları işaretlenir.', points: ['Stoğa alındı / kontrol bekliyor', 'Miktar farkı uyarısı', 'Haftalık giriş grafiği'] },
    ],
    faqs: [
      { q: 'Birden fazla firmayı tek hesaptan yönetebilir miyim?', a: 'Evet. Platform çok firmalıdır; tek kurulumda sınırsız firma, firma yöneticisi ve kullanıcı rolleriyle çalışır.' },
      { q: 'Hangi muhasebe programlarıyla çalışır?', a: 'Logo Tiger / Go, Netsis ve Mikro’ya aktarım yapılır.' },
      { q: 'Fiyat nasıl belirlenir?', a: 'Firma ve kullanıcı sayısına göre teklif veriyoruz. Bildirim yükümlülüklerinizi HKS duyurularından ve mali müşavirinizden doğrulamanızı öneririz.' },
    ],
  },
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
