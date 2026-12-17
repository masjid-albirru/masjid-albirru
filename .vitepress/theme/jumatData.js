/**
 * Sumber tunggal jadwal petugas sholat Jum'at Masjid Al-Birru.
 *
 * Satu spreadsheet publik, satu tab per tahun (2026, 2027, ...). Tab dipilih
 * otomatis berdasarkan tahun berjalan, jadi begitu tahun berganti tidak ada
 * yang perlu diubah di kode — cukup tab tahun barunya ditambahkan di sheet.
 *
 * Catatan isi sheet yang tidak terbaca dari nama kolomnya:
 *  - Dua baris pertama tab adalah judul ("PETUGAS SALAT JUMAT ..." dan
 *    "TAHUN 2027"), baris judul itu jumlah kolomnya tidak selalu sama dengan
 *    baris header. Header asli ditandai sel "TANGGAL" di kolom 1.
 *  - Tab 2026 punya satu baris kosong di antara judul dan header, tab 2027
 *    tidak. Karena itu pencarian header dilakukan dengan memindai baris,
 *    bukan mengandalkan nomor baris tetap.
 *  - Nama kolom memakai ejaan "KHOTIB", bukan "Khatib".
 *  - Sheet ini tidak punya kolom Tema.
 *  - Tanggal ditulis dalam bahasa Indonesia ("01 Januari 2027", "3 Desember
 *    2027") — hari satu digit tidak dipadding.
 */

const SHEET_BASE =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vQb_NTZ1zx160mUncloRTT-32qDwFoFYcY6HytdQTbr3LCbzuvWUwbqmhC2tL2LTrO2w9hZX7H87Mff/pub'

/** Tab di spreadsheet, urut sesuai urutan tab di sheet. */
export const TAB_TAHUN = [
  { tahun: 2026, gid: '0' },
  { tahun: 2027, gid: '1649449664' },
]

export const NAMA_BULAN = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
]

/** URL CSV satu tab. */
export function urlCSV(gid) {
  return `${SHEET_BASE}?gid=${gid}&single=true&output=csv`
}

/** Pecah satu baris CSV, sadar tanda kutip, supaya "Ust. Achmad, S.Kom." tetap satu kolom. */
export function pisahBaris(line) {
  const cols = []
  let cur = ''
  let dalamKutip = false
  for (const ch of line) {
    if (ch === '"') dalamKutip = !dalamKutip
    else if (ch === ',' && !dalamKutip) { cols.push(cur.trim()); cur = '' }
    else cur += ch
  }
  cols.push(cur.trim())
  return cols
}

export function barisCSV(text) {
  return text.replace(/^\uFEFF/, '').trim().split(/\r?\n/).map(pisahBaris)
}

/** Samakan singkatan bulan dari sheet ke indeks 0-11. */
export function indeksBulan(nama) {
  const n = String(nama ?? '').trim().toLowerCase()
  if (!n) return -1
  if (n.startsWith('agst') || n === 'ags' || n === 'agu') return 7
  if (n === 'sept' || n === 'spt') return 8
  if (n === 'okt') return 9
  if (n === 'nov') return 10
  if (n === 'des') return 11
  return NAMA_BULAN.findIndex(b => b.toLowerCase() === n)
}

/** Tanggal: "01 Januari 2027", "3 Desember 2027", "08-02-2026". */
export function parseTanggalID(v) {
  const s = String(v ?? '').trim()
  if (!s) return null
  let m = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/)
  if (m) return { hari: +m[1], bulan: +m[2], tahun: +m[3] }
  m = s.match(/^(\d{1,2})\s+([A-Za-z]+)(?:\s+(\d{4}))?$/)
  if (m) {
    const bi = indeksBulan(m[2])
    if (bi >= 0) return { hari: +m[1], bulan: bi + 1, tahun: m[3] ? +m[3] : null }
  }
  return null
}

/** "01 Januari 2027" -> Date lokal. Null bila tidak terbaca. */
export function keDate(v) {
  const t = parseTanggalID(v)
  if (!t) return null
  const d = new Date(t.tahun, t.bulan - 1, t.hari)
  d.setHours(0, 0, 0, 0)
  return d
}

/**
 * Baca satu tab jadi daftar baris jadwal.
 * Kolom dicari lewat nama header, bukan indeks tetap, supaya tahan kalau
 * urutan kolom di sheet berubah.
 */
export function parseJadwal(text) {
  const baris = barisCSV(text)

  let mulai = -1
  for (let i = 0; i < baris.length; i++) {
    if (baris[i].some(s => /^tanggal$/i.test(s.trim()))) { mulai = i; break }
  }
  if (mulai < 0) return []

  const header = baris[mulai].map(h => h.trim().toLowerCase())
  const cari = (...nama) => {
    for (const n of nama) {
      const i = header.indexOf(n)
      if (i >= 0) return i
    }
    return -1
  }
  const kTanggal = cari('tanggal')
  const kKhatib = cari('khotib', 'khatib')
  const kImam = cari('imam')
  const kMuadzin = cari('muadzin')
  const kTema = cari('tema')

  const hasil = []
  for (const c of baris.slice(mulai + 1)) {
    const tanggalMentah = (c[kTanggal] ?? '').trim()
    if (!tanggalMentah) continue
    const tanggal = keDate(tanggalMentah)
    if (!tanggal) continue

    hasil.push({
      tanggal,
      tanggalMentah,
      khatib: kKhatib >= 0 ? (c[kKhatib] ?? '').trim() : '',
      imam: kImam >= 0 ? (c[kImam] ?? '').trim() : '',
      muadzin: kMuadzin >= 0 ? (c[kMuadzin] ?? '').trim() : '',
      tema: kTema >= 0 ? (c[kTema] ?? '').trim() : '',
    })
  }

  return hasil.sort((a, b) => a.tanggal - b.tanggal)
}

/**
 * Tab yang dipakai untuk tanggal acuan: tahun berjalan kalau tabnya ada,
 * kalau belum ada ambil tahun terdekat yang tersedia.
 * Tahun ini 2027 -> tab 2027. Tahun 2028 (belum ada tabnya) -> tab 2027
 * supaya jadwal terakhir yang diketahui tetap tampil, bukan halaman kosong.
 */
export function tabUntukTahun(tahun, daftarTab = TAB_TAHUN) {
  const cocok = daftarTab.find(t => t.tahun === tahun)
  if (cocok) return cocok
  const lebihAwal = daftarTab.filter(t => t.tahun <= tahun)
  if (lebihAwal.length) return lebihAwal[lebihAwal.length - 1]
  return daftarTab[0]
}

/** Ambil jadwal satu tab; kegagalan jaringan dilempar ke pemanggil. */
export async function ambilJadwal(gid) {
  const res = await fetch(urlCSV(gid))
  if (!res.ok) throw new Error(`Gagal memuat tab ${gid}`)
  return parseJadwal(await res.text())
}

/**
 * Ambil jadwal yang relevan dengan hari ini: tab tahun berjalan ditambah tab
 * tahun-tahun sesudahnya yang sudah ada di sheet.
 *
 * Tab tahun depan sengaja ikut ditarik karena dua alasan:
 *  - Jadwal setahun biasanya sudah dibagikan sebelum tahunnya masuk, jadi
 *    jamaah sudah bisa melihat jadwal 2027 selagi masih Desember 2026.
 *  - Jum'at pertama Januari bisa jatuh di tanggal yang masih tahun lama, dan
 *    sebaliknya Jum'at terakhir Desember tetap perlu tampil saat tahun sudah
 *    berganti.
 *
 * Tab tahun-tahun sebelumnya tidak ditarik: itu jadi arsip, bukan jadwal
 * mendatang, dan mulai 2027 arsip 2026 tidak perlu ikut diunduh.
 */
export async function ambilJadwalTahunBerjalan(sekarang = new Date()) {
  const tahun = sekarang.getFullYear()
  const relevan = TAB_TAHUN.filter(t => t.tahun >= tahun)
  // Kalau tab tahun ini belum dibuat, pakai tab terdekat yang tersedia
  // supaya tetap ada data untuk ditampilkan.
  const dipakai = relevan.length ? relevan : [tabUntukTahun(tahun)]

  const hasil = await Promise.all(
    dipakai.map(t => ambilJadwal(t.gid).catch(() => []))
  )

  return {
    tahun: dipakai[0].tahun,
    jadwal: hasil.flat().sort((x, y) => x.tanggal - y.tanggal),
  }
}

/** Jum'at terdekat (termasuk hari ini bila sekarang Jum'at). */
export function jumatTerdekat(sekarang = new Date()) {
  const d = new Date(sekarang)
  d.setHours(0, 0, 0, 0)
  const selisih = (5 - d.getDay() + 7) % 7
  d.setDate(d.getDate() + selisih)
  return d
}

/**
 * "3 Desember 2027" dari objek Date.
 *
 * Menyusun sendiri dari NAMA_BULAN, bukan lewat toLocaleDateString('id-ID').
 * Di sebagian browser/WebView locale id-ID tidak terpasang, dan hasilnya
 * string kosong — tanggal hilang tanpa error apa pun.
 */
export function formatTanggal(date) {
  if (!(date instanceof Date)) return ''
  const t = date.getTime()
  if (Number.isNaN(t)) return ''
  return `${date.getDate()} ${NAMA_BULAN[date.getMonth()]} ${date.getFullYear()}`
}
