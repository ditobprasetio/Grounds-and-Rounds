# Grounds and Rounds — Design & Motion Spec

Dokumen ini mencatat arah visual, token, komponen, dan spesifikasi motion situs
Grounds and Rounds. Sumber kebenaran konten tetap `docs/specs/SPEC-grounds-and-rounds.md`
dan tujuh file JSON di `content/` (site, beranda, menu, tentang, event, privasi, not-found).

## 0. Status Final — Revisi 4 (18 Desember 2026)

Revisi 4 mempertahankan desain baseline pra-revamp `df61120`, preloader bounce,
dan wordmark footer, lalu menambahkan Motion Reveal System serta pengurangan
elemen visual AI-slop. Dependency motion tetap hanya **`gsap`** (`^3.15.1`);
tidak ada Lenis, ScrollTrigger, Three.js, Hairline, atau dependency baru.

### Motion Reveal System final

- **Preloader → hero (`components/preloader/Preloader.tsx` + inline boot script di `app/layout.tsx`):**
  - Kunjungan pertama: inline script kecil di awal `<body>` (sebelum header/hero)
    memeriksa `sessionStorage` dan `prefers-reduced-motion`, lalu memasang
    `html[data-hero-hold="true"]` dan `html[data-boot-cover="true"]` sebelum
    paint. Karena script mengubah atribut root `<html>` sebelum hidrasi, elemen
    `<html>` di `app/layout.tsx` memakai `suppressHydrationWarning` (pola resmi
    React/Next untuk pre-hydration root attribute seperti theme/boot cover) agar
    tidak memicu hydration mismatch di development; atribut dinamis ini tetap
    dibersihkan fail-safe dan tidak di-suppress pada elemen lain. Inisialisasi
    DOM `ScrollReveal` (state reveal, wrapper baris, stagger order) ditunda
    sampai sinyal `site:page-hydrated` dari `PageHydrationSignal` di dalam page
    (fail-safe 1,5 dtk), sehingga mutasi atribut tidak pernah berjalan sebelum
    React selesai memvalidasi hidrasi server; navigasi client-side berikutnya
    tetap memakai layout effect sinkron.
    `html[data-boot-cover="true"]::before` adalah boot cover fixed
    full-screen (`z-index: 300`, latar forest + radial lime yang sama dengan
    `.preloader-backdrop`) dan `body { visibility: hidden; }` sehingga header,
    hero, dan konten lain tidak terlihat sepersepsinya pun sebelum overlay React
    aktif. Saat Preloader aktif, `data-boot-cover` dilepas sinkron (overlay sudah
    ter-commit) sehingga transisi boot→overlay hanya mengganti latar identik.
    Elemen `[data-hero-reveal]` ditahan opacity 0 selama overlay pekat;
    SSR/repeat/no-JS/reduced-motion tidak mendapat state hidden. Fail-safe
    inline: bila tidak ada `.preloader` dalam 3 dtk (hidrasi gagal) hold + boot
    dibersihkan; pengaman akhir 6,5 dtk; cleanup preloader tidak lagi memuat
    cabang mati `if (!finished)`.
  - Logo bounce (squash/stretch + bayangan), wordmark mask, exit 3,9–4,4 dtk.
    Pendaratan logo dihitung dari `getBoundingClientRect()` logo vs
    `.site-header .brand-mark`; kontak rect akhir terukur `dx=0, dy=0, dw=0`
    (logo 40 px = brand-mark 40 px). Wordmark turun keluar mask, backdrop
    memudar.
  - Saat selesai (sekitar 4,4 dtk) Preloader meng-unmount overlay, unlock scroll,
    dan mengirim event `site:preloader-done` pada macrotask berikutnya. Total
    hero intro selesai ~5,06 dtk dari mount (~5,2 dtk dari navigasi).
  - Fail-safe 4,8 dtk; reduced-motion skip total; no-JS tidak merender overlay;
    `sessionStorage` sekali per session; cleanup GSAP context/timeline/listener.
- **Hero reveal (`components/motion/ScrollReveal.tsx`):** GSAP timeline setelah
  event preloader dengan urutan: garis court/latar halus → headline per baris
  (`translateY(110%) → 0`) → sweep lime kata aksen (`background-size`) →
  subtitle → CTA → foto/visual → badge orbit → kartu skor → maskot. Durasi
  total ~0,65 dtk. Hero di halaman Menu/Tentang/Event/Privasi memakai word mask
  `RevealText`; 404 memakai fade panel.
- **Scroll reveal (`ScrollReveal.tsx` + CSS):** IntersectionObserver sekali
  (`threshold 0.12`, `rootMargin: 0 0 -17% 0`), elemen di atas fold tidak di-arm.
  **Navigasi client-side:** layout effect sinkron mereset `data-reveal-state`
  pada semua elemen aktif (`getClientRects().length > 0`, sehingga DOM route
  lama yang disembunyikan Activity tidak ikut), memposisikan halaman baru ke
  atas secara instan (`window.scrollTo(0, 0)`; CSS global
  `scroll-behavior: auto`) atau ke target hash dengan `scroll-margin-top` bila
  ada hash, baru meng-arm elemen di bawah 84% viewport. Back/forward (`popstate`)
  tidak dipaksa ke atas agar scroll restoration browser tetap mungkin.
  `prepareStaggerGroup` dijalankan ulang tiap arm; elemen viewport saat ini
  menjadi `done` (langsung terlihat), elemen bawah fold `armed` dan replay saat
  kembali ke route yang sama. Footer persisten ikut di-reset/arm tiap route.
  Anchor same-page memakai handler klik smooth `window.scrollTo({behavior:
  "smooth"})` (reduced-motion native instan); route hash `/menu#...` tetap
  mendarat di target.
  Trigger lebih dekat: `rootMargin: "0px 0px -17% 0px"` (viewport efektif
  berhenti di ~83% tinggi) dan batas arming `rect.top > 0.84 * innerHeight`;
  elemen di sekitar/atas fold tidak di-arm. Varian dan durasi final:
  `fade-rise` (opacity + translateY 22 px, **0,86 dtk**), `text-reveal`
  (**per baris literal** di dalam mask `.line-mask > .line-inner`; `RevealText`
  merender teks utuh sebagai `span[data-line-reveal]`, lalu `ScrollReveal`
  mengukur posisi kata via `Range` setelah mount/font siap/resize dan membungkus
  tiap baris visual menjadi mask; bukan per huruf, tidak menduplikasi teks, body
  copy tidak di-split; durasi **0,9 dtk**, stagger **85 ms/baris**), 
  `stagger-random` (urutan deterministik `[0,3,1,4,2,5,6,7]`, delay **55 ms/item**,
  durasi **0,7 dtk**, maks 6 item per grup, total ~1,03 dtk), `image-reveal`
  (opacity + scale 1,035→1, **0,9 dtk**), dan `wordmark` (inner footer naik dari
  mask, **1,0 dtk** + delay 80 ms).
  Penerapan: Beranda (highlights, Rally steps/line, menu teaser, vibe, location,
  event teaser, CTA), Menu (notes, kategori per viewport, daftar item, galeri,
  video), Tentang (story/quote, galeri, video, fasilitas, lokasi, CTA), Event
  (empty state, jenis acara, FAQ, CTA), Privasi (heading/section ringan), 404
  (fade playful).
- **Navigasi (`components/layout/HeaderNav.tsx`):** indikator desktop
  (`translate3d` + `scaleX`, 380 ms) diukur dari link aktif; initial load/resize
  snap tanpa terbang; mobile indicator vertikal 320 ms, behavior panel baseline
  (Escape/klik luar) tetap. `aria-current`, fokus, dan kontras tetap.
- **Tombol/CTA:** hover baseline (angkat + shadow + ikon geser/rotasi), press
  `scale(0.97)` + translate, focus ring 3 px.
- **Route transition (`components/motion/PageEnter.tsx`):** wrapper enter-only
  230 ms (opacity + translateY 8 px) saat `pathname` berubah; tanpa fase exit,
  tanpa preloader, reduced-motion skip, konten SSR selalu ada.
- **Footer reveal (`SiteFooter.tsx`):** kolom footer `stagger-random` (4 item)
  lalu wordmark membesar dari mask `.footer-mega-inner` (~0,9 dtk). Back-to-top
  menuju `#konten` sehingga kembali ke `scrollY 0` (bukan berhenti di offset
  sticky header).
- **Reduced motion/no-JS:** semua animasi, transform reveal, indikator, dan hold
  hero dipaksa final; preloader tidak tampil; tanpa JS tidak ada overlay/state
  hidden; axe 0.

### Anti-Slop Visual final

- Kartu border + hard shadow dipertahankan hanya pada hero score/foto, 3
  highlight Beranda, feature card gelap kategori Main Course di Menu, dan
  empty-state Event.
- FAQ, jenis acara, fasilitas, kategori menu non-Main-Course, notes Menu,
  info lokasi, dan section Privasi memakai layout terbuka dengan garis/leader
  tanpa kotak/shadow.
- Ikon/nomor dekoratif dihapus dari highlights, jenis acara, fasilitas, dan
  header kategori Menu; nomor hanya tersisa di Rally steps dan kategori Menu.
  Ikon/panah dipertahankan untuk aksi/link nyata dan catatan kecil.
- Pill/badge dikurangi: harga Menu tetap pill, note menjadi baris teks tenang
  dengan ikon/pemisah, `priceNote` menjadi teks bergaris bawah lime.
- Glow/blob/ring/gradasi generik dihapus (ring menu/event, blob tentang, sun
  location, ring CTA/event teaser, glow 404, `.rally-glow` beserta CSS mati
  dekorasi terkait); hero memakai latar krem + garis
  court, Menu memakai tekstur halftone tipis, 404 memakai garis court tipis,
  maskot Event mempertahankan frame padel-racket baseline: `event-hero-blob`
  radius `999px 999px 999px 60px` + shadow `10px 10px 0 ink`; `event-teaser-blob`
  radius `999px 999px 999px 32px` + shadow `8px 8px 0 ink`.
- Caption foto (Menu/Tentang) menjadi DM Sans 13 px sentence case tanpa uppercase
  mono; heading footer/info/label memakai DM Sans sentence case; mono uppercase
  dibatasi untuk harga/status/index tertentu.
- Foto non-hero memakai frame lebih ringan (tanpa hard shadow), sementara hero
  photo utama tetap memiliki aksen shadow tegas. Palet krem–lime–forest–ink,
  Bricolage/DM Sans/Space Mono, maskot, bubble, ticker, dan bahasa Indonesia
  santai dipertahankan.

### Hasil verifikasi final

- `npm run lint`, `npx tsc --noEmit`, `npm run build`: lulus.
- Preloader first visit: durasi terukur **4381–4416 ms**; hero reveal selesai
  **~5028–5060 ms** dari mount. Anti-flash time-series: sampel pertama 25 ms
  sudah `data-boot-cover="true"`, `data-hero-hold="true"`, `body visibility:
  hidden`, pseudo `::before` content `""` z-index 300, hero opacity 0, header
  tidak terlihat (overlay belum ada); transisi boot→overlay pada ~124 ms
  memiliki overlay sudah true dan body visible (tidak ada frame kosong); paint
  ~128 ms; LCP observer Playwright **4680 ms** (sesuai tradeoff >4,4 dtk); no
  page error; selama overlay hold true dan hero opacity 0; akhirnya opacity 1,
  hold hilang; pendaratan logo `dx=0, dy=0, dw=0` (40 px vs 40 px); reload dan
  navigasi internal tidak menampilkan overlay; reduced-motion dan no-JS aman.
- Heading per baris: di 1440 `#highlights-title` menjadi 2 `.line-mask >
  .line-inner` ("Dari servis pertama sampai" / "kopi terakhir."), di 360 menjadi
  3 baris; seluruh `[data-line-reveal]` punya mask/inner, `textContent` sama
  dengan teks asli (`data-line-text`), 1 `h1`/1 heading duplikat 0, overflow 0.
- Scroll reveal timing/trigger terukur: heading `#highlights-title` tetap
  `armed` pada top 774 px (86% vh) dan 738 px (82% vh), baru `visible` pada
  684 px (76% vh); durasi animasi terukur line 900 ms, stagger item 700 ms,
  fade-rise 860 ms (+delay 90 ms), image-reveal 900 ms, wordmark 1000 ms
  (+delay 80 ms); setelah scroll penuh 0 armed, 0 hidden reveal/stagger/image.
- Navigasi client-side (Playwright, skip preloader): Menu→Tentang→Menu saat
  halaman sebelumnya di-scroll menghasilkan `scrollY 0` instan (`maxY 0` pada
  semua sampel), `belowFoldVisible 0`, `visible 0`, semua elemen bawah fold
  `armed` (Menu 20 armed, Tentang 24 armed + 2 done), footer `armed`, tanpa
  `massVisible`; saat di-scroll reveal kembali `visible` dan tidak ada hidden.
  Direct load `/menu` & `/tentang`: 20/24 armed, 0 visible, setelah scroll penuh
  0 armed/0 hidden. Route hash `/menu#freshly-brewed-coffee` dan direct
  `/menu#tea` mendarat di target top 180 px; same-page chip `#non-coffee` top
  180 + active benar (9/9 chip), Event `#jenis-event` top 110, back-to-top
  `scrollY 0`.
- Frame maskot: computed home `event-teaser-blob` radius
  `999px 999px 999px 32px`, shadow `8px 8px 0 ink`; event `event-hero-blob`
  radius `999px 999px 999px 60px`, shadow `10px 10px 0 ink`. `.rally-glow` 0.
  Anchor/scroll-spy Menu 9/9 benar, back-to-top `scrollY 0`, indikator
  desktop/mobile sejajar, footer reveal dan wordmark tampil.
- Browser matrix 6 route × 360/768/1440/2560: overflow 0, 0 error console/page,
  seluruh reveal aktif setelah scroll, 0 elemen tersembunyi.
- Axe-core 6 route × desktop/mobile: **0 violation**.
- Lighthouse mobile lokal first visit (preloader + hero reveal aktif):
  - `/`: Performance 97, Accessibility 100, Best Practices 100, SEO 100,
    LCP tersimulasi 2,5 dtk, TBT 20 ms, CLS 0, FCP 0,9 dtk (`observedLCP` trace
    Lighthouse 145 ms — trace berhenti sebelum hero reveal dan menangkap kandidat
    overlay/boot; LCP observer nyata Playwright 4,68 dtk).
  - `/menu`: Performance 97, Accessibility 100, Best Practices 100, SEO 100,
    LCP tersimulasi 2,6 dtk, TBT 30 ms, CLS 0, FCP 0,9 dtk (`observedLCP` 166 ms
    dengan catatan trace yang sama).
- Repeat visit Lighthouse lokal:
  - Cold cache + sessionStorage seeded via CDP: `/` 98/100/100/100 LCP 2,3 dtk,
    TBT 10 ms, CLS 0; `/menu` 97/100/100/100 LCP 2,6 dtk, TBT 20 ms, CLS 0
    (fluktuasi cold cache; quality gate hangat di bawah).
  - Warm persistent profile run 2: `/` 100/100/100/100 LCP 0,7 dtk, TBT 0 ms,
    CLS 0; `/menu` 100/100/100/100 LCP 0,7 dtk, TBT 0 ms, CLS 0.
- Optimasi performa non-visual: poster video `public/images/video-*.jpg`
  dioptimasi, gambar hero memakai `quality={65}` dan `sizes 86vw` (layout/foto
  tetap sama).

## 0. Status Final — Revisi 3 (18 Desember 2026)

Revisi 3 mengembalikan seluruh desain halaman, layout, warna, tipografi, ornamen,
foto, interaksi, dan motion ke baseline pra-revamp (`df61120`). Dari eksperimen
revamp, hanya dua hal yang dipertahankan:

1. **Preloader baru** (`components/preloader/Preloader.tsx`, client-only).
2. **Wordmark footer** `Grounds and Rounds` di bawah footer lama
   (`components/layout/SiteFooter.tsx`, kelas `.footer-mega`).

Yang dihapus total dari kode dan dependency: `three`, `@types/three`,
`@lucasmarkes/hairline`, `lenis`, scene WebGL, Hairline, `ParallaxGroup`,
`SmoothScroll`, `RouteTransition`, `RallySection`, preloader coin/tagline, dan
perubahan visual revamp lain. Dependency motion final hanya **`gsap`** (`^3.15.1`)
untuk timeline preloader; situs tidak memakai ScrollTrigger, pin/scrub, atau
smooth scroll tambahan. Motion situs kembali ke baseline (CSS animation,
transition, Web Animations API, `IntersectionObserver`).

### Preloader final

- Overlay full-screen `position: fixed`, `z-index: 200` (di atas header sticky),
  latar forest dengan palet lama krem/lime/forest/ink. Tidak ada tagline atau teks
  marketing tambahan; status aksesibel `role="status"` + teks sr-only
  "Memuat halaman Grounds and Rounds".
- Sekali per browser session (`sessionStorage` key `gr-preloader-seen`). Reload
  dalam session sama dan navigasi internal tidak memunculkan overlay. Jika
  `sessionStorage` gagal, preloader tetap jalan sekali untuk dokumen tersebut.
- Logo/maskot (`logo-mark.png`) memantul vertikal seperti bola padel dengan
  squash-and-stretch dan bayangan lantai yang mengikuti tinggi pantulan
  (GSAP timeline di `Preloader.tsx`). Tidak ada coin spin, ring, orbit, atau
  ornamen court.
- Wordmark `Grounds and Rounds` muncul dari mask clip (translate Y) berwarna lime
  dengan hard shadow ink; tetap statis setelah reveal.
- Total koreografi **~4,4 detik** (pantulan selesai ~3,64 dtk; exit mulai 3,9 dtk;
  selesai 4,4 dtk). Fail-safe timer `4800 ms` memaksa unmount dan melepas scroll
  lock bila timeline gagal/tertunda.
- Exit: logo mengecil dan terbang ke posisi nyata `.site-header .brand-mark`
  (diukur via `getBoundingClientRect`, `transform-origin: top left`, scale
  rasio lebar), wordmark turun keluar dari mask/ter-clip, backdrop forest
  memudar halus menampilkan hero. Overlay di-unmount setelah selesai sehingga logo
  header asli terlihat di posisi yang sama.
- Scroll lock hanya saat overlay tampil (`html`/`body` overflow hidden,
  `data-scroll-locked="true"`, event `site:scroll-lock`), dilepas di `finish` dan
  cleanup. Tidak memindahkan fokus paksa.
- `prefers-reduced-motion: reduce`: preloader dilewati total dan sessionStorage
  tidak diubah. JavaScript nonaktif: tidak ada overlay di SSR; hero tetap tampil.
  Perubahan media query ke reduced saat berjalan langsung menutup overlay.

### Wordmark footer final

- `SiteFooter` baseline mendapat `<p className="footer-mega" aria-hidden="true">`
  berisi `site.brand.name` setelah blok konten footer dan sebelum baris
  copyright/privasi/back-to-top. Tidak ada perubahan tautan/fakta/struktur footer.
- Gaya: Bricolage Grotesque 800, lime di atas ink, `text-shadow` forest, ukuran
  `clamp(1.55rem, 8.4vw, 7rem)`, line-height 0.82, letter-spacing -0.055em,
  `white-space: nowrap`, `overflow: hidden`, lebar 100% container. Diuji 360–2560px
  tanpa overflow horizontal.

### Catatan performa final (lokal)

- Lighthouse mobile lokal first visit (preloader 4,4 dtk aktif): `/` Performance
  96, A11y 100, BP 100, SEO 100, LCP 2,7 dtk, TBT 20 ms, CLS 0; `/menu`
  Performance 96, A11y 100, BP 100, SEO 100, LCP 2,8 dtk, TBT 20 ms, CLS 0.
- Kunjungan berulang tanpa preloader diukur via Playwright (sessionStorage sudah
  terisi, viewport mobile 412×823): `/` LCP ~108 ms, `/menu` LCP ~84 ms, TBT 0,
  CLS 0 pada lingkungan lokal tanpa throttling. Lighthouse CLI repeat terpisah
  tidak dijalankan karena tiap run memakai profil baru dan menghapus storage;
  angka repeat ini adalah pengukuran lokal non-Lighthouse.
- Axe-core 6 route × desktop 1440/mobile 360: 0 violation. `lint`, `tsc --noEmit`,
  dan `build` lulus. Browser matrix 360/768/1440/2560: tanpa overflow, tanpa
  console/page error, preloader first visit ~4,4 dtk, reload/internal tidak
  tampil, reduced/no-JS aman, anchor & scroll-spy Menu lama benar.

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
Web Animations API, dan IntersectionObserver; dependency animasi tambahan hanya
`gsap` untuk timeline preloader (tanpa ScrollTrigger/Lenis); semua listener
dibersihkan saat unmount. Target 60fps; tidak ada animasi yang menunda LCP.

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
