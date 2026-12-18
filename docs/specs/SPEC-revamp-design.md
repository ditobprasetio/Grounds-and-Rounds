# Spec: Motion Reveal, Preloader, Wordmark Footer, dan Visual Polish — Grounds and Rounds

Status: Approved — 18 Desember 2026
Baseline desain: commit pra-revamp `df61120`
Spec produk induk: `docs/specs/SPEC-grounds-and-rounds.md`
Design reference: `docs/design/grounds-and-rounds-spec.md`

## Objective

Meningkatkan kualitas gerak dan polish visual situs Grounds and Rounds tanpa meninggalkan desain pra-revamp yang fun, playful, dan sporty. Fokus pekerjaan:

1. Menyempurnakan preloader dan transisi masuk hero.
2. Menambahkan motion reveal yang terarah di konten, navigasi, tombol, dan footer.
3. Mengurangi pola visual yang terasa AI-slop tanpa menghilangkan identitas merek.

## Scope

Yang dipertahankan dari kondisi saat ini:

- Seluruh layout, warna, font, foto, konten, dan motion baseline pra-revamp.
- Preloader bounce logo sekali per browser session, durasi ~4,4 dtk, dengan pendaratan logo ke pojok kiri atas header.
- Wordmark besar `Grounds and Rounds` di bagian bawah footer.

Yang dikerjakan dalam spec ini:

- Koreografi preloader → hero reveal yang mulus.
- Text reveal, scroll reveal, stagger grid, image reveal, tab indicator, micro-interaction tombol, route transition, dan footer reveal.
- Pengurangan penggunaan kartu/pill/ikon/glow generik sesuai bagian Anti-Slop.

Di luar scope:

- Tidak menambah route, backend, form, analytics, order online, atau dependency baru.
- Tidak mengubah fakta bisnis: nama, menu, harga, alamat, koordinat, jam buka, WhatsApp, Instagram, dan Google Maps.
- Tidak mengembalikan layout flat hasil revamp atau menambah scene 3D/UI kit berat.
- Tidak melakukan commit/push; user menangani git.

## Tech Stack dan Dependency

- Next.js `16.5.2` App Router, React `19.3.1`, TypeScript strict, Tailwind CSS v4.
- Konten dari tujuh file JSON di `content/`; halaman, metadata, JSON-LD, sitemap, dan robots tetap Server Component/SSR.
- Dependency tambahan untuk motion: `gsap` saja. Jangan menambah library animasi, smooth scroll, 3D, atau icon lain.
- Motion memakai GSAP, CSS, Web Animations API, dan IntersectionObserver yang sudah ada.
- Tidak ada Lenis, ScrollTrigger pin/scrub, atau orkestrator global yang memindai seluruh DOM tiap route.

## Final Preloader dan Footer (sudah terpasang)

- Preloader full-screen sekali per session, latar forest dengan aksen lime/krem.
- Logo bounce seperti bola padel dengan squash-and-stretch dan bayangan; tanpa tagline.
- Wordmark muncul dari mask; saat exit logo mengecil dan mendarat tepat di posisi `.site-header .brand-mark`, wordmark turun keluar, lalu overlay membuka.
- **Tanpa flash halaman sebelum preloader (first visit):** inline boot script sebelum paint memasang penahan pada root dan menutup seluruh viewport dengan latar preloader sehingga header, hero, dan konten lain tidak tampil sepersekian detik pun sebelum overlay aktif. Penutup boot dilepas setelah overlay preloader siap, dengan fail-safe; no-JS, reduced-motion, dan repeat visit tidak pernah memasang penutup boot. Karena script mengubah atribut `<html>` sebelum hidrasi, root `<html>` wajib memakai `suppressHydrationWarning` agar tidak memicu peringatan hydration mismatch di console development; jangan menghilangkan boot cover atau menggantinya dengan cara yang menimbulkan flash.
- Fail-safe maksimal ~4,8 dtk; scroll lock hanya selama overlay; reduced-motion dan no-JS aman.
- Footer menampilkan wordmark besar `Grounds and Rounds` di bagian bawah sebelum baris copyright/privasi/back-to-top, tanpa overflow 360–2560px; tautan dan fakta footer baseline dipertahankan.

## Motion Reveal System

Prinsip: satu momen pembuka kuat, sisanya gerak yang membantu orientasi dan memberi feedback. Tidak semua elemen dianimasikan dengan intensitas sama.

### 1. Preloader → Hero

- Hanya pada kunjungan pertama per session, konten hero di atas fold ditahan kosong sementara di balik overlay preloader (tanpa flash).
- Setelah exit preloader, hero masuk berurutan sekitar 0,7–0,9 dtk:
  - garis court/ornamen latar halus;
  - headline per baris;
  - sweep lime pada kata aksen;
  - subtitle;
  - CTA;
  - foto/visual dan kartu skor;
  - elemen maskot/dekoratif kecil.
- Repeat visit, no-JS, dan `prefers-reduced-motion: reduce`: tanpa preloader dan konten langsung terlihat.
- Initial hidden state hanya dipasang oleh JavaScript; konten SSR tidak boleh tersembunyi permanen.

### 2. Text Reveal

- Heading utama/section memakai reveal per baris di dalam mask: `translateY(110%) → 0`, durasi 0,85–0,95 dtk, stagger antarbaris 80–90 ms.
- Bukan per huruf. Paragraf/body copy tidak di-split; cukup fade/rise lembut.
- Teks asli tetap utuh untuk screen reader/SEO; aman saat resize dan wrapping mobile.

### 3. Scroll Reveal

- IntersectionObserver, trigger sekali (`once`). Elemen baru di-reveal saat benar-benar mendekati/terlihat: root viewport bawah dipersempit sekitar 16–18% (rootMargin bawah negatif), dan elemen di-arm hanya jika posisinya masih di bawah batas root tersebut. Jangan sampai motion selesai sebelum pengunjung mencapai section.
- Durasi diperlambat sedikit dari implementasi awal:
  - `fade-rise`: opacity 0 → 1, translateY 22–28px → 0, 0,80–0,92 dtk.
  - `text-reveal`: mask per baris untuk heading, 0,85–0,95 dtk, stagger 80–90 ms.
  - `stagger-random`: delay deterministik per grup; durasi item 0,65–0,75 dtk, jarak order 50–60 ms, total grup maksimal ~1,0–1,1 dtk; maksimal 6–8 item terlihat sekaligus.
  - `image-reveal`: mask/scale 1,04 → 1 tipis pada foto/frame, 0,85–0,95 dtk.
  - `wordmark` footer: 1,0–1,1 dtk.
- Semua elemen harus tetap ter-reveal, termasuk section tinggi; verifikasi 360–2560px, scroll cepat/lambat, resize, dan reduced-motion.
- Scroll reveal berlaku di **setiap kunjungan halaman** (load penuh maupun navigasi client-side), bukan hanya kunjungan pertama session. Saat pathname berubah: reset state reveal (`data-reveal-state`) pada semua elemen, pastikan halaman baru berada di posisi atas secara instan (bukan smooth-scroll) sebelum observer di-arm sehingga reveal tidak terpicu saat scroll reset melintasi halaman, lalu arm elemen di bawah fold. Kembali ke route yang sama harus memunculkan scroll reveal lagi saat di-scroll. Route dengan hash (mis. `/menu#kategori`) tetap diarahkan ke target hash.
- Preloader dan hero intro tetap hanya kunjungan pertama per session; repeat visit menampilkan konten atas langsung tanpa hero intro, tetapi scroll reveal konten di bawah fold tetap berjalan.
- Penerapan:
  - **Beranda:** hero intro, highlights, Rally steps/lines, menu teaser, vibe collage, location, event teaser, CTA.
  - **Menu:** hero heading, notes ringan, heading/daftar per kategori yang masuk viewport, galeri foto.
  - **Tentang:** hero/heading, story/quote, galeri, video section, fasilitas, lokasi, CTA.
  - **Event:** hero, empty-state/maskot sekali masuk lembut, jenis acara, FAQ, CTA.
  - **Privasi:** heading/paragraf fade ringan saja.
  - **404:** reveal ringan/playful.

### 4. Navigasi, Tombol, dan Route Transition

- **Desktop nav tab select:** indikator background aktif meluncur smooth dari item lama ke item baru saat route berubah (~0,35–0,4 dtk). Posisi dihitung ulang saat resize; initial load tidak meluncur dari posisi acak. Fokus keyboard dan kontras tetap terlihat.
- **Mobile nav:** indikator item aktif meluncur halus secara vertikal atau setara; perilaku panel baseline dipertahankan.
- **Tombol/CTA:** hover angkat + shadow/ikon geser/rotasi; press scale/turun halus; rolling text hanya bila pas untuk CTA utama; focus ring tetap jelas.
- **Route transition:** enter transition ringan 200–250 ms (fade/rise/stagger singkat) saat konten halaman baru tampil, tanpa fase exit yang menahan navigasi.
- **Back-to-top:** link “Balik ke atas” kembali ke atas halaman, bukan berhenti ~110px karena `scroll-margin-top`/header sticky.

### 5. Footer Reveal

- Saat footer masuk viewport: kolom footer masuk dengan fade/rise stagger pendek, lalu wordmark besar naik dari mask/clip; total ~0,8–1,0 dtk.
- Reduced motion: semua langsung tampil.

### 6. Reduced Motion dan No-JS

- Pada `prefers-reduced-motion: reduce`: lewati preloader, semua animasi/transisi/loop dimatikan, konten tampil final.
- Tanpa JavaScript: tidak ada overlay atau state tersembunyi; konten penuh terlihat.
- Semua observer/timeline/listener dibersihkan; tidak ada scroll lock tersisa; tidak ada pencegahan fokus/keyboard.

## Anti-Slop Visual (approved)

Identitas fun/sporty berasal dari maskot, foto, garis court, marker lime, kartu skor, ticker, dan wordmark. AI slop muncul dari pengulangan komponen template. Perbaikan:

| Pola yang dikurangi | Perubahan |
| --- | --- |
| Kartu border 2px + hard shadow + radius besar di hampir semua blok | Pertahankan gaya kartu hanya pada hero score/foto, 3 highlight Beranda, satu feature card gelap Menu (Main Course), dan empty-state Event. FAQ, jenis acara, fasilitas, kategori menu lain, serta notes memakai layout terbuka dengan garis/leader/tanpa kotak |
| Pill/badge/note bar berlebihan | Pill untuk harga, CTA utama, dan 1–2 status penting. Note bar menjadi baris teks tenang dengan ikon kecil/pemisah; hapus badge duplikat |
| Nomor dan ikon dekoratif di semua kartu | Nomor hanya untuk Rally steps dan kategori Menu. Ikon/panah hanya untuk aksi atau link nyata, bukan dekorasi kartu non-interaktif |
| Glow/blob/ring/gradasi generik | Ganti dengan geometri garis court, marker skor, bidang lime/forest, tekstur halftone/paper, atau foto; maksimal 1–2 aksen lembut |
| Caption mikro dan uppercase mono berlebihan | Caption foto minimal ~13px, sentence case, kontras cukup. Mono uppercase hanya untuk harga/status/index tertentu |
| Ritme section monoton dan boilerplate berulang | Variasikan komposisi (foto-led, quote-led, split map, list editorial) dan kurangi pengulangan boilerplate tanpa mengubah fakta |

Yang wajib dipertahankan: maskot, bubble bicara, garis court, sapuan lime, kartu skor, foto asli, palet krem–forest–lime–ink, tipografi Bricolage/DM Sans/Space Mono, ticker, preloader bounce, footer wordmark, dan copy santai Indonesia.

Bentuk frame maskot pada `eventTeaser` Beranda dan `hero` `/event` wajib memakai bentuk padel-racket baseline (sudut membulat dengan satu sudut lebih tegas, radius `999px 999px 999px 32px` untuk teaser dan `999px 999px 999px 60px` untuk hero), bukan lingkaran penuh `999px`. Jangan menimpa radius tersebut dengan aturan anti-slop/global.

Guardrail:

- Jangan mengubah fakta konten, menu, harga, alamat, jam, kontak, rute, atau SEO.
- Jangan berubah menjadi minimalis flat/monokrom; tetap playful dan berwarna.
- Jangan menambah dependency, route, atau fitur.
- Kontras AA, axe 0 violation, tanpa overflow 360–2560px.

## Performance

- Repeat visit (tanpa preloader): Lighthouse mobile Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO 100, LCP ≤ 2,5 dtk, TBT ≤ 200 ms, CLS ≤ 0,1.
- First visit: karena hero ditahan kosong di balik preloader, LCP first visit akan >4,4 dtk dan skor Lighthouse bisa lebih rendah. Ini diterima sebagai konsekuensi pengalaman sinematik. Catat metrik aktual; CLS harus tetap 0/rendah dan tidak ada error console.
- Tidak ada layout shift dari animasi, split text, indikator nav, atau footer reveal.
- Animasikan hanya `transform`, `opacity`, `clip-path`. Jangan menganimasikan layout property.

## Struktur Implementasi

- Halaman/section tetap Server Component sebanyak mungkin.
- Client boundary hanya untuk preloader, primitives motion/reveal, indikator navigasi, dan interaksi yang membutuhkan browser API.
- Jangan menambah client wrapper di setiap elemen; gunakanan pendekatan reusable berbasis atribut/data atau komponen client tipis.
- Semua teks konten tetap dari JSON; label sistem kecil boleh di komponen.
- Perbarui `docs/design/grounds-and-rounds-spec.md` setelah implementasi final.

## Commands

```bash
npm run dev
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## Acceptance Criteria

- `npm run lint`, `npx tsc --noEmit`, `npm run build` lulus.
- Preloader first visit: sebelum paint tidak ada header/konten halaman yang terlihat (boot cover penuh langsung menutup viewport); halaman kosong di balik overlay; setelah overlay buka, hero muncul berurutan; logo mendarat tepat di posisi logo header; wordmark turun; transisi mulus.
- Repeat visit: tanpa preloader dan konten langsung terlihat; scroll reveal tetap bekerja.
- Navigasi client-side: pindah dari halaman yang sudah di-scroll ke halaman lain membuat halaman baru mulai dari atas secara instan; semua reveal di halaman baru belum terpicu oleh scroll reset, lalu berjalan saat user men-scroll. Kembali ke route sebelumnya memicu ulang scroll reveal (state di-reset), bukan memakai state `visible` lama.
- Text reveal per baris + accent sweep, stagger random deterministik pada grid, image reveal, nav indicator slide, route enter transition, tombol micro-interaction, footer reveal berfungsi; scroll reveal mulai lebih dekat ke section dan durasi sesuai timing baru (tidak selesai sebelum pengunjung mencapai konten).
- Bentuk frame maskot `eventTeaser` Beranda dan `hero` `/event` kembali ke bentuk padel-racket baseline (bukan lingkaran penuh).
- Reduced-motion/no-JS: konten penuh, tanpa animasi/overlay; axe 0; 360–2560px tanpa overflow; menu anchor/scroll-spy tetap benar; back-to-top kembali ke atas.
- Visual: jumlah blok kartu penuh berkurang sesuai tabel anti-slop; FAQ, jenis acara, fasilitas, dan kategori menu non-feature menjadi layout terbuka; identitas playful/sporty tetap kuat.
- Lighthouse repeat visit `/` dan `/menu` memenuhi target; first visit dicatat aktual; CLS rendah; console error 0.
- Screenshot before/after dan hasil verifikasi dicatat di laporan QA.
