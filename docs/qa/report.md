# QA Report — Grounds and Rounds (Final QA)

Status: lulus. Seluruh kriteria verifikasi final terpenuhi, termasuk perbaikan ticker reduced-motion di 360/768px, label mikro minimal 12px, orbit badge yang tetap rapi, dan sinkronisasi README untuk 7 file JSON. Tidak ada blocker atau temuan aktif yang tersisa.

Cakupan:
- 5 halaman (`/`, `/menu`, `/tentang`, `/event`, `/privasi`) dan 404 kustom dari `content/not-found.json`; 7 file JSON (`site`, `beranda`, `menu`, `tentang`, `event`, `privasi`, `not-found`).
- Build produksi statis, server lokal port 3406, security headers, sitemap/robots, metadata/JSON-LD, validasi konten.
- Verifikasi ulang perubahan terakhir: ticker reduced-motion di 360/768px, ticker normal di 1440/2560/3440px, `.menu-teaser-index`/`.mascot-bubble`/`.orbit-text`, overflow/console seluruh halaman, README/SPEC/design/launch-checklist.
- Regression batch A+B: Event request acara/komunitas, privasi + tautan footer, salinan Tentang baru, Google Maps embed, video lazy/reduced-motion, FAQ focus/hover, hero mobile, Menu notes, teaser link `/menu#id`, MenuCategoryNav, mobile nav marker non-warna, Highlights, security headers, axe, CTA.

Test dijalankan:
- `npm run lint` → exit 0.
- `npx tsc --noEmit` → exit 0.
- `npm run build` → exit 0; semua route `○ (Static)`: `/`, `/menu`, `/tentang`, `/event`, `/privasi`, `/sitemap.xml`, `/robots.txt`, `/_not-found`, `/icon.png`.
- `npm run start -- -p 3406` → `/`, `/menu`, `/tentang`, `/event`, `/privasi` HTTP 200 `text/html`; `/sitemap.xml` HTTP 200 `application/xml`; `/robots.txt` HTTP 200 `text/plain`; `/acak-xyz` HTTP 404 `text/html`.
- Chrome 159 headless via CDP: 6 halaman × desktop/mobile untuk axe (12 kombinasi); viewport 360, 768, 1440, 2560, dan 3440 untuk ticker/overflow/label; emulasi `prefers-reduced-motion: reduce` di 360/768/1440/2560/3440.
- Lighthouse/PageSpeed tidak tersedia di environment (`lighthouse` tidak terpasang), tidak dijalankan, dan tidak ada skor yang diklaim.

Hasil per kriteria:
1. Build, route, dan 404: LULUS. Semua route statis dan status HTTP benar. `/sitemap.xml` memuat 5 URL termasuk `/privasi`; `/robots.txt` allow `/` + sitemap. Route acak 404 memakai `content/not-found.json`, judul "Halaman tidak ditemukan", kode 404, CTA kembali ke Beranda, dan tautan internal Menu/Tentang/Event. HTML 404 hanya memuat meta robots `noindex`/`noindex, nofollow`; tidak ada `index` atau `follow`.
2. Security headers: LULUS. Semua route termasuk 404 mengirim `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Content-Security-Policy: frame-ancestors 'none'`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`; tidak ada `X-Powered-By`.
3. Ticker reduced-motion: LULUS (perbaikan terverifikasi). Di 360px: 7/7 item unik terlihat, teks tersebar dalam 3 baris, ticker tinggi 78px, `scrollWidth === clientWidth` (360/360), semua item berada di dalam viewport (batas kanan terjauh 321px). Di 768px: 7/7 item unik, 2 baris, tinggi 58px, `scrollWidth === clientWidth` (753/753), semua item dalam viewport (batas kanan terjauh 683px). Di 1440/2560/3440: 7/7 item satu baris, dalam viewport, tanpa duplikat. Semua kasus: 1 group terlihat, 0 animasi, tidak ada clipping atau overflow horizontal.
4. Ticker normal: LULUS. 1440px: 3 chunk/grup, grup 3208.55px, durasi 58.3s; 2560px: 4 chunk/grup, grup 4278.06px, durasi 77.8s; 3440px: 5 chunk/grup, grup 5347.58px, durasi 97.2s. Dua grup identik, keyframes linear `translate(0 → -50%)`, seluruh sampel progres 0–99,9% menutup viewport tanpa celah, hover pause lalu resume. Tidak ada overflow horizontal.
5. Label mikro dan orbit: LULUS (perbaikan terverifikasi). `.menu-teaser-index` 12px, `.mascot-bubble` 12px pada 360/768/1440, `.orbit-text` 10.5px. Panjang teks orbit 229.5px pada path 263.9px sehingga tidak overlap; screenshot 360 dan 1440 menunjukkan orbit badge dan teks melingkar rapi. Tidak ada teks label mikro <12px. Bubble maskot tidak overlap kartu jam di 360/768/1440 (360: bubble bottom 826px, score top 839px).
6. Overflow/console/axe seluruh halaman: LULUS. 5 halaman + 404 di 360, 768, 1440, 2560 semuanya `scrollWidth === clientWidth` tanpa elemen overflow. Console/page error nol pada halaman normal; route 404 hanya mencatat network 404 yang memang diharapkan. Axe-core 0 violation pada 6 halaman × desktop/mobile (12 kombinasi), termasuk `/privasi` dan 404.
7. Konten/SEO/CTA: LULUS. 5 title dan description unik, canonical, OG/Twitter 1200×630; JSON-LD `CafeOrCoffeeShop` di `/` dan `/tentang` lengkap (name, alternateName, logo, description, url, image, telephone, hasMap, address, geo, areaServed, openingHoursSpecification, sameAs, hasMenu, priceRange, currenciesAccepted). Alamat dan embed map dari helper; jam/kontak konsisten. Event memakai request acara/komunitas tanpa frasa "sewa tempat"; cabang non-kosong memakai `eventsSectionTitle`. Salinan Tentang baru ter-render tanpa frasa lama. `You C 1000 Orange` tampil. Halaman privasi berisi 4 section + kontak dan tautan footer ada di semua halaman. Semua link eksternal memakai `rel="noopener noreferrer"` + sr-only; Instagram, WhatsApp `6287880668141` (pesan umum vs request acara), dan Maps benar. 0 hit "El Padel"/"Padel Bintaro", eyebrow/kicker, atau "sewa tempat" di source konten/komponen/lib/types dan HTML 6 halaman.
8. Video dan map: LULUS. Ketiga video tidak request `.mp4` sebelum terlihat; poster 200; saat terlihat memutar, saat keluar viewport pause dengan `currentTime` stabil; reduced-motion 0 request `.mp4`, paused, poster 200, 0 animasi, 0 reveal tersembunyi. Atribut video sesuai (`muted loop playsInline preload="none"`, tanpa controls). Iframe map tampil pertama di `/` dan `/tentang` (0 di halaman lain) dengan title, `loading="lazy"`, `referrerPolicy="strict-origin-when-cross-origin"`, `allow="fullscreen"`, response HTTP 200, responsif tanpa overflow.
9. Batch B/aksesibilitas lain: LULUS. Hero hanya satu info jam di hero-score tanpa sticker badge; h1 Beranda "Ngopi dulu, lanjut rally.". FAQ focus ring inset terlihat dan rasio kontras ikon 10.50:1 / 12.73:1 / 11.78:1 / 16.05:1. Event empty 360 tidak terpotong. Menu notes 3 item rapi (3 kolom desktop, 1 kolom mobile). Teaser link `/menu#id` valid. MenuCategoryNav deterministik dan chip aktif terlihat setelah auto-scroll mobile. Mobile nav marker non-warna terlihat, `aria-controls` valid, Escape mengembalikan fokus. Highlights 1 kolom di 768 dan 3 kolom di 1440. Skip link terlihat di top 84px, tidak menimpa logo; `CtaBand` `aria-labelledby` valid; `AmbientVideo` cleanup tidak menghapus `src`.
10. Docs/env: LULUS (perbaikan terverifikasi). README sekarang mencantumkan `content/not-found.json` (baris 42) sehingga sinkron dengan 7 file JSON; SPEC, design spec, launch checklist, dan README sama-sama menyebut 5 route, `/privasi`, 404, dan tujuh file JSON. `.env.example` ada dan `references-assets/` ter-ignore. Tidak ada dependency baru, form/analytics/backend, atau konfigurasi tak sah.

Temuan yang sudah teratasi:
- Teratasi — Ticker reduced-motion sebelumnya terpotong di 360/768. Sekarang 7/7 item terlihat dengan wrap multi-baris, `scrollWidth === clientWidth`, dan tanpa clipping; CSS `.ticker-chunk` di blok reduced-motion memakai `flex: 0 1 auto`, `flex-wrap: wrap`, `width/max-width: 100%`.
- Teratasi — Label mikro sebelumnya `.menu-teaser-index` dan `.mascot-bubble` 11.2px serta orbit 9px. Sekarang keduanya 12px, orbit 10.5px dengan panjang teks 229.5px < path 263.9px, dan tidak overlap.
- Teratasi — README sebelumnya belum mencantumkan `content/not-found.json`. Sekarang baris tersebut sudah ada dan sinkron dengan SPEC/design/SEO.

Catatan non-blocker:
- Info — Next.js dan `app/not-found.tsx` sama-sama menghasilkan meta robots (`noindex` dan `noindex, nofollow`) pada 404. Tidak ada `index`/`follow`; jika ingin tepat satu tag, dapat dirapikan terpisah.
- Info — Build lokal memakai fallback `http://localhost:3000` karena `NEXT_PUBLIC_SITE_URL` belum diisi. Set env https produksi sebelum deploy.
- Info — Lighthouse/PageSpeed belum tersedia/dijalankan di environment ini; ukur baseline setelah deploy Vercel.

Perubahan test:
- Tidak ada perubahan kode aplikasi, konten, dependency, atau konfigurasi.
- Tidak ada file test/framework baru di repo; skrip QA hanya di `/tmp/opencode/`.
- `docs/qa/report.md` diperbarui ke status final lulus dengan data verifikasi terbaru.
- Server port 3406 dan Chrome headless 9777 yang dijalankan QA ini sudah dihentikan. Proses port 3403 dan Chrome 9444 dari sesi QA sebelumnya yang masih berjalan juga dihentikan dengan aman; proses sesi lain tidak disentuh.

Rekomendasi:
1. Tidak ada blocker yang perlu diperbaiki sebelum lanjut. Deploy lalu set `NEXT_PUBLIC_SITE_URL` https produksi dan verifikasi canonical/sitemap/robots/JSON-LD dengan domain produksi.
2. Jalankan Lighthouse/PageSpeed mobile setelah deploy dan catat baseline.
3. Opsional: rapikan meta robots 404 duplikat bila ingin satu tag `noindex, nofollow`, dan tambahkan `content/not-found.json` ke narasi README bila diperlukan (tabelnya sudah memuat).
