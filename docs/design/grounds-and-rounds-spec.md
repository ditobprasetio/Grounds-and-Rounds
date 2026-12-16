# Grounds and Rounds — Design & Motion Spec

Dokumen ini mencatat arah visual, token, komponen, dan spesifikasi motion situs
Grounds and Rounds. Sumber kebenaran konten tetap `docs/specs/SPEC-grounds-and-rounds.md`
dan tujuh file JSON di `content/` (site, beranda, menu, tentang, event, privasi, not-found).

## 1. Arah Visual

**Konsep:** *court-side coffee club*. Situs terasa seperti poster klub padel yang
playful: krem hangat seperti kertas menu, lime cerah dari maskot dan lapangan,
hijau tua dari logo dan menu, serta hitam-hijau sebagai tinta. Bahasa visual
lapangan padel (garis court, net, bola, skor, nomor punggung) dipakai sebagai
ornamen dan ritme layout, bukan sebagai template coffee shop generik.

Prinsip:

- **Editorial-sporty, bukan minimalis dingin.** Headline display sangat tebal
  dengan garis bawah stabilo lime, label monospace kecil bergaya papan skor, dan
  kartu bergaris tegas dengan *hard shadow*.
- **Maskot sebagai tuan rumah.** Maskot senyum dari `logo.png` muncul di hero
  (bisa diklik), footer, teaser event, dan empty state event.
- **Foto sebagai bukti suasana.** Foto interior, counter, minuman, pastry, dan
  suasana Grounds and Rounds dipakai bergantian dalam frame bulat/arch dan
  kartu miring terkontrol.
- **Mobile-first.** Semua grid satu kolom di 360px, melebar ke 2–4 kolom di
  tablet/desktop. Tidak ada overflow horizontal di 360px.
- **Video ambient hanya di bawah fold.** Hero LCP tetap gambar statis dengan
  `preload` + `fetchPriority="high"`. Video ambient memakai poster teroptimasi,
  `muted`, `loop`, `playsInline`, tanpa kontrol suara, `preload="none"`, dan baru
  diputar lewat IntersectionObserver saat terlihat (lihat Motion Spec).

## 2. Design Token

Definisi di `app/globals.css` (`:root` + `@theme inline`).

### Warna

| Token | Hex | Pemakaian |
| --- | --- | --- |
| `--cream` | `#F7F2DF` | Latar utama halaman |
| `--cream-deep` | `#ECE1C2` | Band alternatif (menu teaser, story, event types) |
| `--paper` | `#FFFDF5` | Kartu, badge, permukaan di atas krem |
| `--lime` | `#C3DB2E` | Aksen utama, highlight, tombol primer, bola |
| `--lime-bright` | `#D8EF4A` | Hover/aktif lime, fokus di atas gelap |
| `--green` | `#27643B` | Teks sekunder di krem, label/harga/caption |
| `--forest` | `#143E29` | Blok gelap, border kartu, shadow keras |
| `--ink` | `#14231A` | Teks utama, outline, footer |
| `--muted` | `#3F5C48` | Paragraf sekunder di krem (kontras AA) |
| `--line` | `rgba(20,35,26,.18)` | Garis putus-putus item menu |
| `--line-light` | `rgba(247,242,223,.24)` | Garis di atas blok gelap |

Aturan kontras:

- Teks utama selalu `--ink` di cream/paper/lime, atau `--paper` di forest/ink.
- Lime tidak dipakai sebagai warna teks di atas krem; lime hanya untuk teks di
  atas forest/ink atau latar tombol dengan teks `--ink`.
- Fokus keyboard: outline 3px `--forest` di latar terang, `--lime-bright` di
  dalam `.on-dark`/footer.

### Tipografi

| Peran | Font | Variabel | Catatan |
| --- | --- | --- | --- |
| Display | Bricolage Grotesque (variable, 800) | `--font-bricolage` | Headline, judul section, nama kategori |
| Body | DM Sans (variable) | `--font-dm-sans` | Paragraf, tombol, navigasi |
| Mono label | Space Mono (400/700) | `--font-space-mono` | Badge, harga, nomor skor, caption |

Skala utama: `display-title` memakai `clamp(2.1rem, 5vw, 3.7rem)`; hero
`clamp(2.9rem, 8vw, 5.6rem)`. Label monospace kecil dipakai untuk harga, badge,
nomor skor, dan caption (0.75rem uppercase, letter-spacing 0.05–0.12em).
Eyebrow/kicker di atas heading dihapus dari UI dan JSON. Harga memakai format
Rupiah `Rp32.000` dari helper `formatRupiah`.

### Bentuk, Border, Shadow

- Radius: pill 999px untuk tombol/badge/chip; kartu 20–28px; frame foto hero
  arch `999px 999px 38px 38px`.
- Border: 2px solid `--ink` pada kartu, tombol, badge.
- Hard shadow: `6px 6px 0 var(--forest)` pada kartu, `4px 4px 0` pada tombol,
  `3–4px` pada badge kecil. Di latar gelap shadow/aksen memakai `--lime`.
- Container: `.container-shell` max-width 1220px, padding inline
  `clamp(1.25rem, 4vw, 3rem)`.
- Section: `.section-pad` padding block `clamp(4rem, 8vw, 7rem)`.

### Ikonografi & Ornamen

- SVG inline: garis court, net, bola padel, raket, pin lokasi, ikon fasilitas,
  ikon WhatsApp/Instagram, panah.
- Ornamen dekoratif selalu `aria-hidden="true"`: lingkaran lime, ring putus-putus,
  garis court di hero/event, blob maskot.
- Rotasi badge melingkar di hero memakai teks dari `ticker.items` di JSON.

### Pemetaan Aset

| File `public/images/` | Sumber `references-assets/` | Pemakaian |
| --- | --- | --- |
| `hero-court.jpg` | `snapshot13.jpg` | Hero Beranda (LCP, preload) |
| `court-croissant.jpg` | `snapshot14.jpg` | Hero Menu |
| `barista.jpg` | `snapshot15.jpg` | Hero Tentang (foto kecil) |
| `court-green-drink.jpg` | `snapshot16.jpg` | Galeri Tentang |
| `drinks-toast.jpg` | `snapshot17.jpg` | Galeri Tentang |
| `hands-drinks.jpg` | `snapshot18.jpg` | Galeri Tentang |
| `interior-main.jpg` | `Vibe1.jpeg` | Galeri Tentang |
| `interior-side.jpg` | `Vibe2.jpeg` | Galeri Tentang |
| `counter-customer.jpg` | `snapshot01.jpg` | Hero Tentang (LCP, preload) |
| `table-pastries.jpg` | `snapshot02.jpg` | Suasana Beranda (utama) |
| `iced-coffee-pair.jpg` | `snapshot07.jpg` | Suasana Beranda (sekunder) |
| `main-course-bowls.jpg` | `snapshot05.jpg` | Galeri Menu |
| `cireng-smoothie.jpg` | `snapshot08.jpg` | Galeri Menu |
| `pastry-iced-coffee.jpg` | `snapshot11.jpg` | Galeri Menu |
| `matcha-croissant-table.jpg` | `snapshot09.jpg` | Galeri Tentang |
| `video-signage-pastry.jpg` | poster frame `snapshot04.mp4` | Poster video Tentang |
| `video-barista-counter.jpg` | poster frame `snapshot12.mp4` | Poster video Tentang |
| `video-mie-ayam.jpg` | poster frame `snapshot10.mp4` | Poster video Menu |
| `og-cover.jpg` | komposisi `logo-mark.png` + warna brand, tanpa badge teks | Open Graph/Twitter 1200×630 |
| `logo-mark.png` | crop maskot dari `logo.png` | Header, maskot hero, empty state, footer |
| `logo.png` | `logo.png` (dioptimasi) | Aset logo lengkap |

### Video Ambient

| File `public/videos/` | Sumber | Penempatan |
| --- | --- | --- |
| `mie-ayam.mp4` | `snapshot10.mp4` (2,0 dtk) | Galeri Menu (kartu video) |
| `signage-to-pastry.mp4` | `snapshot04.mp4` (7,8 dtk) | Section video Tentang (portrait) |
| `barista-counter.mp4` | `snapshot12.mp4` (3,2 dtk) | Section video Tentang (landscape) |

`snapshot06.mp4` tidak dipakai karena mengandung teks dan letterbox.
`snapgram.io_0ivi5v7j13k6.mp4` tersedia sebagai cadangan flatlay court.
Video tidak pernah dipasang di hero LCP.

## 3. Motion Spec

Prinsip: animasi hanya `transform`/`translate`/`opacity`, memakai CSS animation,
Web Animations API, dan IntersectionObserver; tidak ada dependency animasi baru;
semua listener dibersihkan saat unmount. Target 60fps; tidak ada animasi yang
menunda LCP.

### Signature Motion — "Rally Ball" (Beranda)

- **Komponen:** `components/motion/RallyTrack.tsx` (client), merender section
  `rallyStrip` dari `content/beranda.json`.
- **Pemicu:** scroll halaman saat section melewati viewport.
- **Perilaku:** bola padel lime bergerak dari kiri ke kanan di sepanjang garis
  court, memantul (`sin`) tiga kali, berotasi hingga 900°, sementara garis court
  terisi (`scaleX`) dan tiga kartu langkah menyala (`data-active`) sesuai
  progres. Progres dihitung dari posisi `getBoundingClientRect()` section.
- **Teknis:** listener scroll/resize pasif + `requestAnimationFrame` (satu frame
  pending), `ResizeObserver` untuk lebar track, update via CSS variable `--rally`
  dan `transform: translate3d(...) rotate(...)`. Cleanup: `cancelAnimationFrame`,
  `removeEventListener`, `ResizeObserver.disconnect`.
- **Reduced motion:** listener gerak tidak menggerakkan bola; bola statis di
  tengah, garis terisi 50%, semua langkah `data-active="true"`. Perubahan media
  query ditangani saat runtime.

### Momen Motion Lainnya

1. **Sporty Ticker (Beranda)** — `components/ui/Ticker.tsx` (client).
   - Marquee horizontal dua grup identik; jumlah salinan chunk per grup adaptif
     dihitung dari lebar container dan lebar satu chunk (ResizeObserver +
     useLayoutEffect): `ceil(container / chunk) + 1`, minimal 2, maksimal 40.
     Durasi proporsional `lebarGrup / 55px/s` (minimal 12s) sehingga loop
     `translateX(0 → -50%)` selalu seamless di 1440px, 2560px, 3440px, dan saat
     daftar item di `content/beranda.json` lebih sedikit. SSR merender 2 salinan
     awal lalu menyesuaikan sebelum paint.
   - Berhenti saat hover (`animation-play-state: paused`).
   - Reduced motion: animasi mati, track menjadi satu baris statis, grup
     duplikat dan chunk ke-2 dst. `display:none`, item wrap ke beberapa baris
     tanpa duplikat; teks aksesibel sekali lewat `.sr-only`.
2. **Court Rise (semua halaman)** — `components/motion/ScrollReveal.tsx` +
   `[data-reveal]`.
   - IntersectionObserver (`threshold: 0.12`, `rootMargin: 0 0 -8% 0`) memberi
     `data-reveal-state="visible"` saat elemen masuk viewport.
   - Animasi `reveal-rise`: `opacity 0→1`, `translate 0 22px → 0`, durasi 0.7s,
     easing `cubic-bezier(0.16, 1, 0.3, 1)`, stagger 60–90ms per item lewat
     `--reveal-delay`.
   - Elemen yang sudah terlihat saat load diberi state `done` (tanpa animasi)
     agar tidak menunda LCP / menyebabkan kilatan.
   - Reduced motion: semua elemen langsung `done`, `opacity: 1`, `translate: none`.
3. **Orbit Badge (Beranda) + Maskot Melayang (Event/empty state)** — CSS.
   - `orbit-spin`: rotasi SVG badge melingkar 360° linear 26s infinite.
   - `mascot-bob`: `translateY(-9px)` + rotasi ±1.5°, 4.8s ease-in-out untuk
     maskot dekoratif di teaser Event dan empty state Event (maskot tombol hero
     memakai Mascot Boop, bukan bob).
   - Reduced motion: `animation: none`.
4. **Mascot Boop (Beranda)** — `components/motion/MascotButton.tsx`.
   - Tombol maskot memakai `aria-label` dari JSON dan gambar `alt=""` agar
     nama aksesibel tidak ganda.
   - Klik/tap maskot memicu Web Animations API: rotate -9° → 7° → 0, scale
     1.08, 520ms, `cubic-bezier(0.34, 1.56, 0.64, 1)`.
   - Reduced motion: handler langsung return (tidak ada gerakan).
   - Hover: scale 1.04 + rotate -3° (transisi 0.2s); fokus keyboard memakai
     ring fokus.
5. **Event Ball Bounce (Event)** — CSS.
   - Bola di hero dan empty state memantul `translateY(-14px)` + rotasi 12°,
     2.7s ease-in-out infinite; maskot memakai `mascot-bob`.
   - Reduced motion: `animation: none`, ilustrasi tetap tampil statis.
6. **Menu Category Nav (Menu)** — `components/motion/MenuCategoryNav.tsx`.
   - Scroll-spy memakai listener scroll pasif + `requestAnimationFrame` (bukan
     IntersectionObserver): tiap section diberi skor rasio visibilitas dan
     jarak `rect.top` ke garis referensi, lalu dipilih skor tertinggi agar
     deterministik di grid 2 kolom.
   - Klik chip mengunci id aktif sampai scroll selesai (settle ~140ms) supaya
     tidak di-override di tengah smooth scroll; chip aktif otomatis digulir ke
     tengah daftar horizontal (`scrollTo` pada list, bukan halaman).
   - Klik chip = anchor native ke kategori dengan `scroll-margin-top: 180px`
     (kompensasi tinggi header + nav).
   - Reduced motion: gulir chip/list dan smooth scroll memakai `auto`, state
     aktif tetap berfungsi.
7. **Mobile Menu Panel (semua halaman)** — `components/layout/HeaderNav.tsx`.
   - Panel turun dengan `panel-in` (opacity + translateY -8px → 0), 0.22s
     ease-out. Escape menutup dan mengembalikan fokus ke tombol; klik luar
     menutup panel.
   - Reduced motion: animasi panel mati.
8. **Ambient Video (Menu & Tentang)** — `components/motion/AmbientVideo.tsx`.
   - `<video muted loop playsInline preload="none" poster={...}>` tanpa kontrol
     suara, dengan `aria-label` dan caption dari JSON. Poster JPEG teroptimasi
     tampil sebelum video diputar atau saat video tidak dijalankan.
   - IntersectionObserver (`threshold: 0.35`) memutar video hanya saat kartu
     terlihat dan memanggil `pause()` saat keluar viewport; `visibilitychange`
     juga menjeda saat tab tersembunyi.
   - Reduced motion: video tidak pernah dipanggil `play()`, hanya poster diam.
     Saat unmount: observer dihentikan, listener dilepas, dan video dijeda;
     tidak ada mutasi `src`/`load()` agar aman di React StrictMode dan prop
     change.
   - Tidak ada video di hero LCP; hero tetap gambar dengan `preload` +
     `fetchPriority="high"`.
9. **Micro-interactions**
   - Tombol `.btn`: hover `translate(-2px, -2px)` + shadow membesar (0.18s),
     active `translate(1px, 1px)`, ikon bergeser 3px + rotate -6° (0.2s).
   - Kartu highlight/feature/facility: angkat 3–4px + shadow (0.25s).
   - Baris menu: hover menggeser 4px + latar lime transparan (0.25s); pill harga
     hover terangkat + rotasi -1.5° (0.18s).
   - Link navigasi: hover pill lime; halaman aktif pill forest/paper
     (`aria-current="page"`).
   - FAQ: ikon plus berputar 45° saat `<details>` terbuka (0.22s); buka/tutup
     memakai elemen native.
   - Galeri Tentang: hover meluruskan tilt dan mengangkat frame (0.3s).

Semua durasi di atas tunduk pada aturan global `prefers-reduced-motion: reduce`
di akhir `app/globals.css`: durasi animasi/transisi dipaksa ~0, ticker/bola/
maskot/orbit dimatikan, reveal dipaksa terlihat.

## 4. Aksesibilitas

- `<html lang="id">`, satu `<h1>` per halaman, urutan heading `h1 → h2 → h3`.
- Skip link "Lewati ke konten utama" ke `<main id="konten">`.
- Navigasi memakai `<nav aria-label>`, tombol mobile dengan `aria-expanded`,
  `aria-controls`, label buka/tutup, dukungan Escape + klik luar.
- Semua gambar konten punya alt deskriptif dari JSON; gambar dekoratif `alt=""`
  dan ornamen SVG `aria-hidden="true"`. Empty state event memakai `role="img"`
  dengan `aria-label` dari JSON.
- Semua tautan eksternal `target="_blank"` + `rel="noopener noreferrer"` dan
  indikator "membuka tab baru" untuk screen reader.
- Harga menu dual ditampilkan sebagai teks "Hot"/"Ice" + nominal Rupiah, bukan
  warna saja. FAQ memakai `<details>/<summary>` native.
- Fokus keyboard memakai `:focus-visible` 3px dengan offset; kontras teks
  memenuhi AA pada pasangan warna yang dipakai.
- Reduced motion menonaktifkan gerak tanpa menyembunyikan konten apa pun.

## 5. Catatan Implementasi & Deviasi

- `next/image` memakai `preload` + `fetchPriority="high"` untuk gambar hero
  (bukan `priority` yang deprecated di Next.js 16).
- Hero tetap gambar statis dengan `preload` + `fetchPriority="high"`; video
  ambient hanya ada di body (galeri Menu dan section video Tentang) dengan
  poster teroptimasi, `preload="none"`, lazy play via IntersectionObserver, dan
  tidak autoplay saat `prefers-reduced-motion`.
- Halaman Beranda dan Tentang memakai Google Maps embed lewat
  `components/ui/GoogleMapEmbed.tsx`; URL dibangun helper `getMapEmbedUrl()` di
  `lib/site.ts` dari `location.latitude`/`longitude`. Atribut iframe:
  `loading="lazy"`, `referrerPolicy="strict-origin-when-cross-origin"`,
  `allow="fullscreen"`, title aksesibel dari `site.location.mapTitle`, bingkai
  border/shadow sesuai tema dengan placeholder lembut saat lazy load. Tombol
  "Buka rute di Google Maps" tetap tersedia.
- Tidak ada eyebrow/kicker di UI maupun JSON; heading langsung memakai
  `display-title` tanpa jarak kosong bekas label.
- Galeri Menu dan section video Tentang memakai frame dengan hover lift dan
  caption monospace; galeri Tentang 6 foto tersusun 3 kolom di desktop.
- `og-cover.jpg` 1200×630 dibuat ulang tanpa badge/pill teks di kiri atas agar
  bersih dan tidak terkesan promosi pihak lain; judul, tagline, jam buka, garis
  court, lokasi, maskot, dan bentuk dekoratif dipertahankan.
- Harga `Grounds Milk Latte` ice (`Rp35.000`) dan `Butterscotch Latte` ice
  (`Rp38.000`) dikoreksi dari `references-assets/menu.pdf` resolusi tinggi.
- JSON-LD `CafeOrCoffeeShop` dipasang di Beranda dan Tentang dengan `@id` sama;
  `priceRange` dihitung dari harga menu (`Rp10.000–Rp50.000`), dengan
  `alternateName`, `hasMap`, dan `areaServed`.
- Semua konten marketing berasal dari `content/*.json`; label sistem kecil
  (mis. "Hot", "Ice", "membuka tab baru") ada di komponen.
- Copy publik dan metadata tidak lagi menyebut nama venue/lokasi lain; fokus
  pada Grounds and Rounds dan lokal Bintaro. Alamat tetap Jl. Jombang Raya
  No.41A, Pd. Pucung, Kec. Pd. Aren, Kota Tangerang Selatan, Banten 15414.
- Halaman `/privasi` memakai `content/privasi.json` + `getPrivasiContent()`:
  menjelaskan tidak ada form/analytics/cookie sendiri, hosting Vercel, embed
  Google Maps, tautan WhatsApp/Instagram, dan kontak WhatsApp resmi. Link
  "Kebijakan Privasi" ada di footer; `/privasi` masuk sitemap prioritas rendah.
- Halaman 404 kustom ada di `app/not-found.tsx` dan memakai tujuh file JSON:
  copy, CTA Beranda, dan daftar tautan berasal dari `content/not-found.json`
  lewat `getNotFoundContent()`. Metadata 404 memakai `robots: noindex, nofollow`
  agar tidak kontradiktif dengan robots halaman utama.
- Halaman Event difokuskan ke request acara/komunitas (bukan sewa tempat).
  `content/event.json` punya `eventsSectionTitle`; item event minimal berisi
  `title`, `date`, `description`. `emptyState` hanya dirender saat `events`
  kosong, sedangkan saat terisi judul dan kartu event memakai
  `eventsSectionTitle`.
- Pembersihan ringan: ornamen blob/ring non-fungsional dikurangi (highlights
  blob, menu teaser circle, facilities glow, footer orbit dihapus) dan
  `data-reveal` hanya dipertahankan pada hero, heading section, CTA utama, dan
  elemen tunggal; kartu/daftar berulang tampil langsung. Dekorasi lain
  (location sun, event teaser rings, cta rings, menu hero ring, tentang hero
  blob, not-found glow) dipertahankan.
- Hero Beranda di <=420px memakai layout maskot/score yang dirapatkan agar
  bubble maskot tidak menimpa kartu `hero-score`. Poster video portrait Tentang
  memakai frame meja pastry yang lebih jelas dan caption sejajar lebar frame
  (figure max-width 300px). FAQ memakai ring fokus inset dan hover ikon hanya
  saat tertutup; ikon terbuka tetap forest/paper. Frame peta punya placeholder
  lembut saat lazy load.
- Kontrak konten diperketat: `hours.note`, `footer.hoursTitle`,
  `footer.addressTitle` dihapus; `MenuCategory.tone` dan ikon fasilitas memakai
  literal union dengan daftar tunggal di `lib/facility-icons.ts`. Metadata/JSON-LD
  mengambil `brand.alternateName`, `brand.logo`, `seo.ogImage`,
  `location.areaServed`, dan `location.currenciesAccepted` dari JSON. URL embed
  peta dibangun dari koordinat di `lib/site.ts`; `fullAddress` diturunkan dari
  komponen alamat. `lib/site.ts` memvalidasi format/konsistensi WhatsApp,
  allowlist https + host resmi Maps/Instagram, serta rentang koordinat.
- Setiap info jam/harga di halaman Menu cukup muncul sekali: `MenuHero` hanya
  judul + subtitle deskriptif; blok `menu-notes` di atas grid memuat
  `allDayNote`, `priceNote`, dan `dualPriceNote`.
- Harga menu sudah diverifikasi terhadap `references-assets/menu.pdf` resolusi
  tinggi (termasuk koreksi Grounds Milk Latte ice Rp35.000 dan Butterscotch
  Latte ice Rp38.000); tidak ada harga yang masih pending konfirmasi.
