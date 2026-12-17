import { defineConfig, type HeadConfig } from 'vitepress'

const SITE_URL = 'https://masjid-albirru.id'
const OG_IMAGE = `${SITE_URL}/images/albirru.jpg`

const dataMasjid = {
  '@context': 'https://schema.org',
  '@type': 'Mosque',
  name: 'Masjid Al-Birru',
  url: `${SITE_URL}/`,
  image: OG_IMAGE,
  logo: `${SITE_URL}/images/albirru-transparent.png`,
  telephone: '+62-813-9992-8319',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jl. Sirnagalih No.21, Cinangka, Kec. Sawangan',
    addressLocality: 'Kota Depok',
    addressRegion: 'Jawa Barat',
    postalCode: '16516',
    addressCountry: 'ID',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -6.3763781,
    longitude: 106.7576088,
  },
  sameAs: [
    'https://www.youtube.com/@masjidal-birru',
    'https://www.instagram.com/masjid.albirru/',
    'https://wa.me/6281399928319',
  ],
}

export default defineConfig({
  base: '/',
  title: 'Masjid Al-Birru',
  titleTemplate: ':title | Masjid Al-Birru',
  description: 'Website Resmi Masjid Al-Birru - Informasi, Berita, Acara & Laporan Keuangan',
  lang: 'id-ID',
  cleanUrls: true,

  sitemap: {
    hostname: SITE_URL,
  },

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/images/albirru-transparent.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/images/albirru-transparent.png' }],
    ['meta', { name: 'theme-color', content: '#0f6b78' }],
    ['meta', { name: 'google-site-verification', content: '1emjbuqq75S_nTzZjTeG1A33ePkcZmvxhn0qxSrQA3k' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'id_ID' }],
    ['meta', { property: 'og:site_name', content: 'Masjid Al-Birru' }],
    ['meta', { property: 'og:image', content: OG_IMAGE }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    [
      'script',
      {
        defer: true,
        type: 'module',
        src: 'https://static.cloudflareinsights.com/beacon.min.js',
        'data-cf-beacon': '{"token": "476a93ee439a45c0b02e1a863f55f82e", "spa": true}',
      },
    ],
  ],

  themeConfig: {
    logo: '/images/albirru-transparent.png',
    siteTitle: 'Masjid Al-Birru',

    nav: [
      { text: 'Beranda', link: '/' },
      { text: 'Berita & Blog', link: '/blog/' },
      { text: 'Acara', link: '/acara/' },
      {
        text: 'Keuangan',
        link: '/keuangan/'
      },
      {
        text: 'LAZIRU',
        items: [
          { text: 'Tentang LAZIRU', link: '/laziru/' },
          { text: 'Santunan Sembako', link: '/laziru/santunan-sembako' },
          { text: 'Santunan Yatim', link: '/laziru/santunan-yatim' },
          { text: 'Santunan Sakit', link: '/laziru/santunan-sakit' },
          { text: 'Santunan Kematian', link: '/laziru/santunan-kematian' },
          { text: 'Pembiayaan UMKM', link: '/laziru/pembiayaan-umkm' },
          { text: 'Beasiswa Tahfidz', link: '/laziru/beasiswa-tahfidz' },
        ]
      },
      {
        text: 'Masjid',
        items: [
          { text: 'Tentang Kami', link: '/tentang/' },
          { text: 'Pengurus', link: '/tentang/pengurus' },
          // { text: 'Fasilitas', link: '/tentang/fasilitas' },
          { text: 'Jadwal Imam', link: '/jadwal-imam' },
          { text: 'Jadwal Petugas Sholat Jum\'at', link: '/jadwal-petugas-jumat' },
          { text: 'Galeri', link: '/galeri/' },
          { text: 'Kontak', link: '/tentang/kontak' },
        ]
      },
      { text: 'Wakaf Tanah', link: '/wakaf-tanah' },
      { text: 'Qurban', link: '/qurban' },
    ],

    sidebar: {
      '/blog/': [
        {
          text: 'Blog & Berita',
          items: [
            { text: 'Semua Artikel', link: '/blog/' },
            // kalau mau nanti ada kategori khusus bisa ditambahkan di sini, misalnya:
            // { text: 'Kajian Islam', link: '/blog/kajian/' },
            // { text: 'Kegiatan Masjid', link: '/blog/kegiatan/' },
            // { text: 'Pengumuman', link: '/blog/pengumuman/' },
          ]
        }
      ],
      '/acara/': [
        {
          text: 'Acara & Kegiatan',
          items: [
            { text: 'Semua Acara', link: '/acara/' },
            // { text: 'Jadwal Sholat Jum\'at', link: '/acara/jumat' },
            // { text: 'Kajian Rutin', link: '/acara/kajian-rutin' },
            // { text: 'Ramadan', link: '/acara/ramadan' },
            // { text: 'Hari Besar Islam', link: '/acara/hari-besar' },
          ]
        }
      ],
      '/jadwal-imam': [
        {
          text: 'Jadwal Imam',
          items: [
            { text: 'Jadwal Imam Harian', link: '/jadwal-imam' },
            { text: 'Jadwal Petugas Sholat Jum\'at', link: '/jadwal-petugas-jumat' },
          ]
        }
      ],
      '/jadwal-petugas-jumat': [
        {
          text: 'Jadwal Imam',
          items: [
            { text: 'Jadwal Imam Harian', link: '/jadwal-imam' },
            { text: 'Jadwal Petugas Sholat Jum\'at', link: '/jadwal-petugas-jumat' },
          ]
        }
      ],
      '/keuangan/': [
        {
          text: 'Laporan Keuangan',
          items: [
            { text: 'Keuangan Masjid', link: '/keuangan/' },
            { text: 'Program Donasi', link: '/donasi' },
          ]
        }
      ],
      '/donasi': [
        {
          text: 'Donasi',
          items: [
            { text: 'Program Donasi & Infak', link: '/donasi' },
          ]
        }
      ],
      '/tentang/': [
        {
          text: 'Tentang Masjid',
          items: [
            { text: 'Profil Masjid', link: '/tentang/' },
            { text: 'Struktur Pengurus', link: '/tentang/pengurus' },
            { text: 'Kontak & Lokasi', link: '/tentang/kontak' },
          ]
        }
      ],
      '/galeri/': [
        {
          text: 'Galeri',
          items: [
            { text: 'Galeri Masjid', link: '/galeri/' },
          ]
        }
      ],
      '/laziru/': [
        {
          text: 'LAZIRU',
          items: [
            { text: 'Tentang LAZIRU', link: '/laziru/' },
            { text: 'Santunan Sembako', link: '/laziru/santunan-sembako' },
            { text: 'Santunan Yatim', link: '/laziru/santunan-yatim' },
            { text: 'Santunan Sakit', link: '/laziru/santunan-sakit' },
            { text: 'Santunan Kematian', link: '/laziru/santunan-kematian' },
            { text: 'Pembiayaan UMKM', link: '/laziru/pembiayaan-umkm' },
            { text: 'Beasiswa Tahfidz', link: '/laziru/beasiswa-tahfidz' },
          ]
        }
      ],
    },

    socialLinks: [
      { icon: 'youtube', link: 'https://www.youtube.com/@masjidal-birru' },
      { icon: 'instagram', link: 'https://www.instagram.com/masjid.albirru/' },
      { icon: {
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>'
        }, link: 'https://wa.me/6281399928319' }
    ],

    /* Footer kustom dirender via slot #layout-bottom (Layout.vue) */

    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: 'Cari...',
                buttonAriaLabel: 'Cari artikel'
              },
              modal: {
                noResultsText: 'Tidak ada hasil untuk',
                resetButtonTitle: 'Hapus pencarian',
                footer: {
                  selectText: 'untuk memilih',
                  navigateText: 'untuk navigasi',
                  closeText: 'untuk menutup'
                }
              }
            }
          }
        }
      }
    },

    // editLink: {
    //   pattern: 'https://github.com/USERNAME/masjid-al-ikhlas/edit/main/docs/:path',
    //   text: 'Edit halaman ini di GitHub'
    // },

    lastUpdated: {
      text: 'Terakhir diperbarui',
      formatOptions: {
        dateStyle: 'full',
        timeStyle: 'short'
      }
    },

    docFooter: {
      prev: 'Sebelumnya',
      next: 'Selanjutnya'
    },

    outline: {
      label: 'Daftar Isi',
      level: [2, 3]
    },

    returnToTopLabel: 'Kembali ke atas',
    sidebarMenuLabel: 'Menu',
    darkModeSwitchLabel: 'Tema',
    lightModeSwitchTitle: 'Mode Terang',
    darkModeSwitchTitle: 'Mode Gelap',
  },

  srcDir: 'docs',

  markdown: {
    theme: {
      light: 'github-light',
      dark: 'github-dark'
    },
    lineNumbers: false,
  },

  // canonical, og:url, dan judul/deskripsi sosial per halaman.
  // Judul dari frontmatter dipakai ulang agar tiap halaman punya sinyal unik.
  transformHead({ page, pageData, title, description }) {
    const head: HeadConfig[] = []

    if (pageData.isNotFound) return head

    const path = ('/' + page.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')) || '/'
    const canonical = SITE_URL + path

    head.push(['link', { rel: 'canonical', href: canonical }])
    head.push(['meta', { property: 'og:url', content: canonical }])
    head.push(['meta', { property: 'og:title', content: title }])
    head.push(['meta', { property: 'og:description', content: description }])
    head.push(['meta', { name: 'twitter:title', content: title }])
    head.push(['meta', { name: 'twitter:description', content: description }])
    head.push([
      'script',
      { type: 'application/ld+json' },
      JSON.stringify(dataMasjid),
    ])

    return head
  },

  ignoreDeadLinks: true,
})
