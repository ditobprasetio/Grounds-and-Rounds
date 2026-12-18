# Spec: Grounds and Rounds — Landing Page Coffee Shop

## Objective

Membangun website landing page untuk Grounds and Rounds, coffee shop di Bintaro, yang meningkatkan kunjungan langsung dan lead request event melalui SEO lokal dan CTA yang jelas.

Pengunjung utama:

- Pemain padel dan pengunjung area olahraga sekitar.
- Warga sekitar Bintaro dan Tangerang Selatan yang mencari coffee shop atau tempat nongkrong.

Tujuan bisnis:

- Meningkatkan penjualan lewat kunjungan langsung (tidak ada order online).
- Mendapatkan request event lewat WhatsApp.
- Mudah ditemukan di Google untuk pencarian lokal seperti "coffee shop Bintaro" dan "cafe Bintaro".

Struktur halaman:

| Route | Halaman | Fokus |
| --- | --- | --- |
| `/` | Beranda | Positioning, visual brand, teaser menu, lokasi, CTA kunjungan |
| `/menu` | Menu | Daftar menu lengkap dalam teks HTML untuk SEO, CTA lokasi |
| `/tentang` | Tentang | Cerita, suasana, fasilitas, lokasi, peta, kontak, jam buka |
| `/event` | Event | Daftar event (kosong saat ini), jenis acara, request acara/komunitas via WhatsApp |
| `/privasi` | Privasi | Penjelasan data pihak ketiga, hosting, dan kontak |
| 404 | Not Found | Halaman kustom untuk route tidak dikenal dengan tautan kembali |

Tidak ada halaman detail event, form, backend, database, CMS, analytics, atau pembayaran online.

## Tech Stack

- Next.js `16.5.2`, App Router.
- React `19.3.1`.
- TypeScript strict, path alias `@/*`.
- Tailwind CSS `4.3.3` lewat `@tailwindcss/turbopack`.
- Konten dari file JSON di `content/`, di-import langsung oleh halaman.
- Deploy di Vercel. Rilis awal memakai subdomain Vercel; domain kustom menyusul.
- Konfigurasi Next yang sudah ada: `cacheComponents: true`, `partialPrefetching: true`, `experimental.agentFeedback: true`, `poweredByHeader: false`, dan security headers untuk semua route (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Content-Security-Policy: frame-ancestors 'none'`, `Permissions-Policy`, `Strict-Transport-Security`).
- Repo akan publik. `references-assets/` di-ignore lewat `.gitignore`; aset runtime disajikan dari `public/`. `docs/` tetap di repo.
- Next.js versi ini punya breaking changes. Baca panduan relevan di `node_modules/next/dist/docs/` sebelum menulis kode.

Tidak menambah dependency baru tanpa persetujuan. Tidak ada package analytics, form, CMS, atau UI kit.

## Commands

```bash
# Development
npm run dev

# Build produksi
npm run build

# Start build produksi
npm run start

# Lint
npm run lint

# Type check
npx tsc --noEmit
```

Repo belum punya script test. Verifikasi memakai build, lint, type check, dan pengecekan browser. Menambah framework test atau dependency lain masuk kategori "Ask first".

## Project Structure

```
app/
  layout.tsx              → Root layout, lang="id", header/footer, metadata global
  page.tsx                → Beranda
  globals.css             → Token warna, font, style dasar
  menu/page.tsx           → Halaman Menu
  tentang/page.tsx        → Halaman Tentang
  event/page.tsx          → Halaman Event
  privasi/page.tsx        → Halaman Kebijakan Privasi
  not-found.tsx           → Halaman 404 kustom
  sitemap.ts              → Sitemap (5 route termasuk /privasi)
  robots.ts               → Robots
components/
  layout/                 → Header, footer, mobile nav
  ui/                     → Komponen presentasional yang dipakai ulang
  sections/               → Section per halaman
  motion/                 → Motion interaktif (RallyTrack, Ticker, AmbientVideo, dll)
content/
  site.json               → Data global, alamat, jam, kontak, SEO OG, JSON-LD
  beranda.json            → Konten Beranda
  menu.json               → Kategori, item menu, dan galeri
  tentang.json            → Konten Tentang
  event.json              → Daftar event, eventsSectionTitle, jenis acara, CTA, FAQ
  privasi.json            → Konten Kebijakan Privasi
  not-found.json          → Konten halaman 404
lib/
  content.ts              → Helper typed content dan validasi konten
  site.ts                 → URL situs, validasi URL/koordinat/WhatsApp, metadata, JSON-LD
  facility-icons.ts       → Sumber tunggal ikon fasilitas
types/
  content.ts              → Tipe konten JSON
public/
  images/                 → Aset visual hasil optimasi dari references-assets + OG cover
docs/
  specs/                  → Spec produk dan spec motion/visual delta
  design/grounds-and-rounds-spec.md → Arah visual, token, dan motion spec
references-assets/        → Sumber aset asli lokal, tidak diubah, di-ignore dari git
```

Catatan publikasi: checklist peluncuran, laporan QA, dan catatan proses internal lain disimpan di luar repo publik; repo hanya memuat kode, aset runtime, dan dokumentasi produk/desain.

Aturan struktur:

- Semua teks konten yang bisa diedit berasal dari file JSON di `content/`. Jangan hardcode teks marketing di komponen.
- Satu file JSON per halaman, ditambah `content/site.json` untuk data global yang dipakai lintas halaman. Total tujuh file: `site`, `beranda`, `menu`, `tentang`, `event`, `privasi`, `not-found`.
- Konten JSON diimpor dengan path alias atau path relatif dan diberi tipe dari `types/content.ts`, supaya kesalahan field terdeteksi saat type check/build. Validasi semantik berjalan untuk semua file konten (menu, tentang, event, privasi, not-found, site).
- `references-assets/` tetap utuh di disk, di-ignore dari git, dan tidak di-import kode. Aset yang dipakai situs disalin dan dioptimasi ke `public/`.

## Konten JSON

### `content/site.json`

Data global: nama brand, tagline singkat, deskripsi default, nomor WhatsApp, pesan default WhatsApp, alamat, koordinat, URL Google Maps, jam buka, Instagram, item navigasi, dan teks footer.

### `content/beranda.json`

Hero (judul, subjudul, CTA), highlight brand, teaser kategori menu, section suasana/lokasi, teaser event, dan CTA akhir.

### `content/menu.json`

Kategori menu dan item. Setiap item punya nama dan harga. Untuk minuman dengan dua harga (hot/ice), simpan keduanya secara eksplisit. Contoh bentuk:

```json
{
  "categories": [
    {
      "id": "freshly-brewed-coffee",
      "name": "Freshly Brewed Coffee",
      "tagline": "Anytime you need it",
      "items": [
        { "name": "Grounds Milk Latte", "prices": { "hot": 32000, "ice": 35000 } },
        { "name": "Cappuccino", "prices": { "hot": 32000, "ice": 35000 } }
      ]
    }
  ]
}
```

Sumber isi menu adalah `references-assets/menu.pdf` (resolusi tinggi, 2 halaman), dengan `references-assets/menu.jpeg` sebagai cadangan. Transkripsi semua kategori, item, dan harga persis seperti sumber, termasuk main course. Harga ditampilkan dalam format Rupiah, misalnya `Rp32.000`. Bila ada harga yang ambigu, tanyakan ke user sebelum mengarang.

### `content/tentang.json`

Cerita brand, positioning, suasana, fasilitas, info lokasi, kontak, jam buka, dan peta Google.

### `content/event.json`

Array `events` (boleh kosong) berisi `title`, `date`, `description`, `id` opsional; judul daftar `eventsSectionTitle` dipakai saat `events` tidak kosong; daftar jenis acara yang bisa di-request; pesan template WhatsApp untuk request acara/komunitas; dan FAQ. Saat `events` kosong, halaman menampilkan empty state dengan maskot dan ilustrasi. Fokus halaman adalah request acara/komunitas, bukan sewa tempat.

### `content/privasi.json`

Konten halaman Kebijakan Privasi: tidak ada form/analytics/cookie sendiri, log hosting, embed Google Maps, tautan WhatsApp/Instagram, dan kontak resmi.

### `content/not-found.json`

Konten halaman 404: judul, pesan, label CTA, dan daftar tautan internal.

## Fakta dan Konten Terkunci

- Nama: Grounds and Rounds.
- Bahasa situs: Indonesia. Atribut `<html lang="id">`.
- Positioning: coffee shop di Bintaro dengan suasana fun dan sporty, terbuka untuk siapa saja yang ingin ngopi, nongkrong, atau santai — pemain padel maupun bukan, warga sekitar maupun pengunjung dari luar area. Fokus komunikasi adalah merek Grounds and Rounds; jangan menyebut nama venue atau pemilik lain di konten client, metadata, alt text, maupun template WhatsApp kecuali benar-benar diperlukan.
- Tidak memakai label eyebrow/kicker kecil di atas heading di halaman mana pun.
- Ticker marquee seamless di widescreen tanpa celah.
- Tidak ada mention nama venue/pemilik lain di konten client, metadata, alt text, atau template WhatsApp; fokus pada merek Grounds and Rounds.
- WhatsApp: `+62 878-8066-8141`, link `https://wa.me/6287880668141`.
- Jam buka: setiap hari, 08.00–22.00.
- Alamat tampil: Grounds and Rounds, Jl. Jombang Raya No.41A, Pd. Pucung, Kec. Pd. Aren, Kota Tangerang Selatan, Banten 15414.
- Koordinat: `-6.2911693, 106.7045855`.
- Google Maps: `https://maps.app.goo.gl/EjpuokfgLg32fyij8`.
- Instagram: `https://www.instagram.com/grounds__and__rounds/`.
- CTA utama Beranda, Menu, Tentang: arahkan ke lokasi (Google Maps). CTA utama Event: WhatsApp.
- Semua item menu tersedia setiap jam buka.
- Tidak ada event sebelumnya. Halaman Event menampilkan empty state, tetapi cabang `events` non-kosong harus berfungsi dengan judul `eventsSectionTitle`.
- Harga tidak ditambah biaya lain. Tidak ada promo yang ditampilkan.
- Halaman Privasi tersedia dan ditautkan di footer; halaman 404 kustom tersedia dan memakai `robots: noindex, nofollow`.
- Security headers terpasang untuk semua route; `X-Powered-By` dimatikan.
- Semua nominal/istilah menu mengikuti `menu.pdf`, termasuk "You C 1000 Orange".

## Brand dan Desain

Referensi visual ada di `references-assets/`: `logo.png`, `logo.jpeg`, `logo.jpg`, `menu.pdf`, `menu.jpeg`, `Vibe1.jpeg`, `Vibe2.jpeg`, `snapshot01.jpg`–`snapshot18.jpg`, `snapshot03.mp4`, `snapshot04.mp4`, `snapshot06.mp4`, `snapshot10.mp4`, `snapshot12.mp4`, dan `snapgram.io_0ivi5v7j13k6.mp4`.

Arah desain:

- Palet dari aset: krem sebagai latar, lime/olive sebagai aksen utama, hijau tua untuk blok dan teks kontras, hitam sebagai aksen kecil.
- Karakter playful dan sporty. Maskot senyum dan bentuk bulat boleh jadi elemen dekoratif.
- Motif pendukung boleh memakai bahasa visual lapangan padel: garis court, bola, raket, skor, dan tipografi display yang tebal, selama tetap selaras dengan logo dan menu.
- Foto interior dan suasana dipakai untuk membangun kepercayaan dan konteks lokasi.
- Gaya visual mengikuti aset brand yang sudah ada. Frontend mengeksplorasi tema yang cocok dengan referensi ini dan mendokumentasikannya di `docs/design/grounds-and-rounds-spec.md`; hindari template coffee shop generik.
- Mobile-first, rapi di lebar 360px sampai desktop.
- Aksesibilitas: kontras teks AA, fokus keyboard terlihat, urutan heading benar, alt text deskriptif, navigasi bisa dipakai tanpa mouse, hormati `prefers-reduced-motion`.
- Video hanya dipakai bila tidak membebani LCP. Wajib punya poster, muted, tanpa suara otomatis, dan tidak autoplay saat `prefers-reduced-motion`.
- Manfaatkan foto dan video baru di `references-assets/` untuk memperkaya galeri, section suasana, menu, dan event. Video ambient harus lazy: `preload="none"` atau metadata, diputar saat masuk viewport, dijeda saat keluar viewport, dan menampilkan poster bila tidak diputar. Jangan memakai `snapshot06.mp4` karena berisi teks dan letterbox.

Motion dan animasi:

- Situs harus terasa hidup dan menyenangkan, bukan sekadar fade-in standar di setiap section. Minimal ada tiga momen motion khas yang tersebar di Beranda, Menu, Tentang, dan/atau Event.
- Punya minimal satu signature motion yang terkait brand, misalnya maskot yang bereaksi saat scroll atau hover, elemen bulat/bola yang bergerak mengikuti scroll, ticker teks sporty, atau transisi section dengan garis court. Signature ini harus tetap berfungsi di mobile dan tidak mengganggu pembacaan.
- Ticker marquee harus mulus tanpa celah di semua lebar layar, termasuk widescreen 2560px ke atas, dengan kecepatan wajar dan mode reduced-motion yang tetap menampilkan seluruh teks.
- Micro-interaction pada tombol CTA, kartu menu, link navigasi, dan elemen yang bisa diklik. Fokus keyboard tetap terlihat.
- Utamakan CSS animation/transition, Web Animations API, dan IntersectionObserver. Dependency animasi baru harus disetujui dulu.
- Animasikan properti yang murah (`transform`, `opacity`), target 60fps, jangan memicu layout shift, dan jangan menunda LCP.
- Saat `prefers-reduced-motion: reduce`, hentikan atau sederhanakan animasi; konten tetap terbaca dan fungsional.
- Detail motion (nama, pemicu, durasi, easing, fallback reduced-motion) dicatat di `docs/design/grounds-and-rounds-spec.md`.

## Aturan CTA dan Link

- Tombol lokasi membuka Google Maps di tab baru dengan `rel="noopener noreferrer"`.
- Section lokasi di Beranda dan halaman Tentang menampilkan Google Maps embed yang responsif, lazy-load, ber-title aksesibel, dan tidak menunda LCP.
- Tombol WhatsApp membuka `wa.me` dengan pesan yang di-encode dari JSON. Nomor tujuan selalu `6287880668141`.
- Request event memakai template pesan khusus, misalnya menanyakan ketersediaan tempat dan tanggal. Teks template ada di `content/event.json`.
- Link Instagram membuka profil di tab baru.
- Tidak ada form kontak, input data pribadi, atau nomor telepon selain WhatsApp resmi.

## SEO dan Structured Data

- Setiap halaman punya `title` dan `meta description` unik dalam bahasa Indonesia, relevan dengan kata kunci:
  - Beranda: "coffee shop Bintaro", "cafe Bintaro", "tempat nongkrong Bintaro".
  - Menu: "menu coffee shop Bintaro", nama kategori/menu populer.
  - Tentang: "tentang Grounds and Rounds", "suasana Grounds and Rounds", "fasilitas Grounds and Rounds", "lokasi Grounds and Rounds".
  - Event: "event Bintaro", "acara komunitas Bintaro", "request event Bintaro".
  - Privasi: kebijakan privasi Grounds and Rounds.
- `metadataBase` diambil dari env `NEXT_PUBLIC_SITE_URL` (wajib https di produksi); fallback lokal hanya untuk dev. Jangan hardcode domain final yang belum dibeli.
- Canonical URL per halaman.
- Open Graph dan Twitter card dengan gambar dari aset brand yang sumbernya di `content/site.json`.
- `sitemap.ts` mencakup lima route (`/`, `/menu`, `/tentang`, `/event`, `/privasi`); `robots.ts` mengizinkan indexing.
- JSON-LD tipe `CafeOrCoffeeShop` atau `LocalBusiness` di Beranda/Tentang: nama, alternateName, deskripsi, logo, alamat, geo, jam buka, URL, `sameAs` Instagram, `hasMenu` ke `/menu`, `priceRange`, `hasMap`, `areaServed`, `currenciesAccepted`. Nilai yang bisa berubah diambil dari `content/site.json`.
- Menu dirender sebagai teks HTML, bukan gambar saja, supaya bisa diindeks.
- Structured data harus valid dan tidak memuat klaim/rating palsu.
- Konten Google Business Profile mengikuti fakta bisnis di situs: nama, kategori, deskripsi, jam buka, alamat, nomor telepon/WhatsApp, foto, dan link situs. Pembuatan profil dilakukan manual oleh pemilik.

## Code Style

- TypeScript strict. Tidak memakai `any` untuk data konten.
- Komponen React function component, default Server Component. `"use client"` hanya bila memang butuh state atau browser API.
- Nama file komponen PascalCase; helper dan file konten lowercase/kebab-case.
- Konten dibaca lewat helper typed, misalnya `getSiteContent()` dan `getMenuContent()`, bukan import JSON mentah yang tersebar di banyak komponen.
- Styling memakai utility Tailwind dan token di `globals.css`. Hindari inline style kecuali nilai dinamis.
- Teks UI statis (label tombol sistem seperti "Buka menu") tetap wajar; teks marketing dan konten halaman berasal dari JSON.

## Testing Strategy

- Tidak ada unit test framework di awal.
- Wajib lulus: `npm run lint`, `npx tsc --noEmit`, `npm run build`.
- Verifikasi manual di browser untuk 5 halaman (`/`, `/menu`, `/tentang`, `/event`, `/privasi`) dan 404 pada viewport mobile dan desktop, termasuk 360px dan layar lebar.
- Cek hasil HTML produksi untuk memastikan menu, metadata, JSON-LD, dan link CTA muncul.
- QA melakukan reproduksi bug dan regresi setelah implementasi. Menambah Playwright atau framework test lain harus disetujui dulu.

## Boundaries

- Always:
  - Baca dokumen Next.js 16 di `node_modules/next/dist/docs/` sebelum menulis kode.
  - Ambil konten dari file JSON di `content/`.
  - Jalankan lint, type check, dan build sebelum melapor selesai.
  - Jaga data kontak, alamat, jam buka, dan link tetap konsisten di semua halaman.
  - Optimasi gambar dan video.
- Ask first:
  - Menambah dependency atau framework test.
  - Mengubah konfigurasi Next.js, Tailwind, atau TypeScript.
  - Mengubah struktur konten JSON di luar spec.
  - Memakai aset di luar `references-assets/`.
- Never:
  - Menambah backend, database, CMS, form, analytics, cookie banner, atau order online.
  - Menambah halaman detail event.
  - Hardcode konten marketing di komponen.
  - Mengubah atau menghapus file di `references-assets/`.
  - Commit atau push.
  - Menampilkan rating, testimoni, atau klaim yang tidak ada sumbernya.

## Success Criteria

1. `npm run lint`, `npx tsc --noEmit`, dan `npm run build` lulus tanpa error.
2. Route `/`, `/menu`, `/tentang`, `/event`, `/privasi` tampil 200, statis, dan 404 kustom untuk route tak dikenal; tidak overflow horizontal di 360px maupun desktop, tidak ada banner/heading yang terpotong.
3. Semua konten halaman (termasuk privasi dan 404) bisa diubah lewat tujuh file JSON (`site`, `beranda`, `menu`, `tentang`, `event`, `privasi`, `not-found`) tanpa mengedit komponen. Field JSON yang salah tipe atau hilang membuat type check/build gagal.
4. Header dan footer tampil konsisten di semua halaman (termasuk tautan privasi). Navigasi berfungsi di mobile dan desktop, state aktif punya pembeda non-warna, kontras dan fokus keyboard terlihat (termasuk FAQ).
5. Tombol lokasi membuka Google Maps. Google Maps embed (`loading="lazy"`, title aksesibel, `referrerPolicy` ketat) tampil di section lokasi Beranda dan halaman Tentang. Semua tombol WhatsApp memakai nomor `6287880668141` dan pesan sesuai konteks. Link Instagram mengarah ke `grounds__and__rounds`.
6. Halaman Menu menampilkan semua kategori, item, dan harga dari `menu.pdf` sebagai teks, dengan format Rupiah; item hot/ice menampilkan kedua harga; catatan menu (jam, harga, hot/ice) tampil rapi satu kali.
7. Halaman Event menampilkan empty state dengan maskot/ilustrasi saat kosong, memakai `eventsSectionTitle` dan daftar item saat `events` terisi, menampilkan daftar jenis acara, FAQ, dan CTA WhatsApp request acara/komunitas. Tidak ada route detail event dan tidak ada klaim "sewa tempat".
8. Setiap halaman punya title, meta description, canonical, OG/Twitter metadata. `sitemap.xml` memuat 5 URL dan `robots.txt` tersedia. JSON-LD LocalBusiness valid berisi nama, alternateName, logo, alamat, geo, jam buka, URL, Instagram, hasMenu, priceRange, hasMap, areaServed, currenciesAccepted. Halaman 404 `noindex, nofollow`.
9. Security headers terkirim di semua route (termasuk 404) dan `X-Powered-By` tidak ada. Validasi URL/koordinat/WhatsApp di `lib/site.ts` menolak input JSON berbahaya; tidak ada secret/dependency baru.
10. Target Lighthouse mobile setelah deploy: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO 100.
11. Ada minimal tiga momen motion khas dan satu signature motion yang terasa playful/sporty, dengan fallback `prefers-reduced-motion` yang tetap menampilkan seluruh konten. Ticker adaptif seamless di 1440px sampai 3440px. Detail tercatat di `docs/design/grounds-and-rounds-spec.md`.
12. Verifikasi final dan checklist peluncuran dicatat internal di luar repo publik; repo publik hanya memuat kode, aset runtime, dan dokumentasi produk/desain.
13. Tidak ada backend, form, analytics, dependency baru, mention nama venue lain, eyebrow/kicker, atau perubahan di `references-assets/`.

## Asumsi

1. Grounds and Rounds hanya punya satu lokasi, di Jl. Jombang Raya No.41A, Bintaro.
2. Harga di `menu.pdf` berlaku saat ini dan semua item tersedia sepanjang jam buka.
3. Rilis awal memakai URL Vercel; domain kustom ditambahkan kemudian lewat env.
4. Halaman kebijakan privasi diperlukan karena ada embed Google Maps dan tautan pihak ketiga; tanpa form, analytics, atau cookie sendiri.
5. Instagram adalah satu-satunya sosial media yang ditautkan.
6. Aset asli tetap di `references-assets/` secara lokal dan di-ignore dari git; salinan teroptimasi untuk produksi ada di `public/`.
7. Draf Google Business Profile hanya dokumen, bukan proses otomatis.
8. `NEXT_PUBLIC_SITE_URL` wajib diset ke URL https produksi di Vercel Production sebelum deploy; fallback lokal hanya untuk development.

## Open Questions

Tidak ada.
