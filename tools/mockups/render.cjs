// Temsili ürün ekranlarını mock.html'den WebP olarak üretir.
// Kullanım: node tools/mockups/render.cjs <puppeteer-core yolu>
const path = require('path')
const puppeteer = require(process.argv[2] || 'puppeteer-core')
const OUT = path.resolve(__dirname, '../../frontend/public/img/urunler/ekran')
const FILE = 'file://' + path.resolve(__dirname, 'mock.html')
const desktop = ['kurye-operasyon', 'kurye-rapor', 'rfid-sayim', 'rfid-transfer', 'hotalyze-ozet', 'hotalyze-yorum', 'hotalyze-donem', 'suru-hayvan', 'suru-pano', 'hks-satis', 'hks-stok', 'hks-gelen']
const mobile = ['kurye-mobil', 'rfid-mobil', 'suru-mobil']
;(async () => {
  const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' })
  const p = await b.newPage()
  for (const [list, vp] of [[desktop, { width: 1440, height: 900, deviceScaleFactor: 1.25 }], [mobile, { width: 390, height: 844, deviceScaleFactor: 2 }]]) {
    await p.setViewport(vp)
    for (const id of list) {
      await p.setViewport(vp)
      await p.goto(`${FILE}#${id}`, { waitUntil: 'load' })
      await p.reload({ waitUntil: 'load' })
      if (vp.width > 400) {
        // Masaüstü ekranı içerik yüksekliğine göre kırp (altta boşluk kalmasın)
        const h = await p.evaluate(() => { const c = document.querySelector('.content'); return Math.ceil(c.lastElementChild.getBoundingClientRect().bottom + 28) })
        await p.setViewport({ ...vp, height: Math.max(560, Math.min(h, 900)) })
        await p.reload({ waitUntil: 'load' })
      }
      await p.screenshot({ path: `${OUT}/${id}.webp`, type: 'webp', quality: 82 })
      console.log('✓', id)
    }
  }
  await b.close()
})()
