export const featured = [
  {
    "num": "01",
    "name": "Olsera Backoffice",
    "type": "Omnichannel Marketplace",
    "year": "Recent",
    "status": "RECENT",
    "desc": "Omnichannel marketplace backoffice platform for managing products, orders, transactions, inventory, and connected sales channels.",
    "img": "/img/portfolio/omnichannel-marketplace-olsera-backoffice.png",
    "title": "Olsera Backoffice"
  },
  {
    "num": "02",
    "name": "Javamifi",
    "type": "Commerce Platform",
    "year": "2017-19",
    "status": "SHIPPED",
    "desc": "System analysis and planning; purchase, cart, and transaction workflows; CMS and POS implementation; payment gateway and GlocalMe integration; and additional platform features.",
    "img": "/img/portfolio/01javamifi.png",
    "title": "Javamifi"
  },
  {
    "num": "03",
    "name": "E-Koperasi",
    "type": "Government Service",
    "year": "2019-20",
    "status": "SHIPPED",
    "desc": "Website development and maintenance of core features for a government cooperative platform.",
    "img": "/img/portfolio/ekoperasi.jpg",
    "title": "E-Koperasi Pemerintah Kota Pasuruan"
  },
  {
    "num": "04",
    "name": "Medivac Asia",
    "type": "Content / CMS",
    "year": "2017-19",
    "status": "SHIPPED",
    "desc": "Dynamic front-end content and a CMS to support efficient back-office content management.",
    "img": "/img/portfolio/02medivac.png",
    "title": "Medivac Asia"
  },
  {
    "num": "05",
    "name": "Disolonline",
    "type": "Commerce / POS",
    "year": "2017-19",
    "status": "SHIPPED",
    "desc": "Dynamic front-end content, transaction workflows, and POS functionality for the back-office platform.",
    "img": "/img/portfolio/03disolo.png",
    "title": "Disolonline"
  },
  {
    "num": "06",
    "name": "Niveamen Topskor",
    "type": "Content / CMS",
    "year": "2017-19",
    "status": "SHIPPED",
    "desc": "Dynamic front-end content and a CMS to support efficient back-office content management.",
    "img": "/img/portfolio/04niveamen.png",
    "title": "Niveamen Topskor"
  }
]

export const archivePreviews = [
  ['Rilis ID', '06rilis'],
  ['Watyutink', '07watyutink'],
  ['Utakatiotak', '08uao'],
  ['Epaper Topskor', '09epaper'],
  ['Lemeleh', '12lemeleh'],
  ['Detik Brandstudio', '13brandstudio'],
  ['Oulu', '14oulu'],
].map(([name, file], i) => ({
  name,
  img: `/img/portfolio/${file}.png`,
  num: String(i + 1).padStart(2, '0'),
}))

export const archive = archivePreviews.map(({ name }) => name)
