# Launch Checklist SEO & Google Business Profile — Grounds and Rounds

Status profil Google Business Profile: **belum dibuat**; semua langkah pembuatan profil dilakukan manual oleh pemilik. Data trafik, volume pencarian, peringkat, dan Core Web Vitals lapangan belum tersedia karena situs belum di-deploy dan belum ada analytics.

## 1. Audit Ringkas dan Status

| Halaman | Fokus utama | Status metadata | Catatan |
| --- | --- | --- | --- |
| `/` | coffee shop Bintaro, cafe Bintaro, tempat nongkrong Bintaro | Diperbaiki | Title dipendekkan, description dipadatkan, fokus Grounds and Rounds. |
| `/menu` | menu coffee shop Bintaro, menu Grounds and Rounds | Diperbaiki | Title dan description dipadatkan. Harga sudah diverifikasi terhadap `menu.pdf` resolusi tinggi, termasuk koreksi Grounds Milk Latte ice Rp35.000 dan Butterscotch Latte ice Rp38.000. |
| `/tentang` | tentang Grounds and Rounds, suasana Grounds and Rounds, lokasi Grounds and Rounds | Diperbaiki | Title/description unik; fokus cerita brand, suasana, fasilitas, dan lokasi Bintaro. |
| `/event` | event Bintaro, acara komunitas Bintaro, request event Bintaro | Diperbaiki | Copy difokuskan ke request acara komunitas; meta description tidak menyebut jadwal kosong. |
| `/sitemap.xml` | Lima route utama (termasuk `/privasi`) | Sesuai kode | Verifikasi respons setelah deploy. |
| `/robots.txt` | Allow `/`, sitemap | Sesuai kode | Verifikasi respons setelah deploy. |

Status temuan audit sebelumnya:
- `lib/site.ts` — **Sudah diterapkan**: `alternateName`, `hasMap`, dan `areaServed` ditambahkan ke JSON-LD `CafeOrCoffeeShop`.
- `app/event/page.tsx` — **Diputuskan tidak dipakai**: JSON-LD `FAQPage` tidak ditambahkan.
- `components/sections/MenuSections.tsx` — **Sudah diterapkan**: tagline kategori dipisah dari `<h2>` menjadi paragraf terpisah.

Sudah sesuai: `lang="id"`, `metadataBase` dari env/Vercel, canonical per halaman, OG/Twitter 1200×630, robots index/follow, satu `<h1>` per halaman, alt text deskriptif, menu teks HTML, NAP konsisten, tanpa klaim rating/testimoni.

## 2. Checklist Pra-Launch Vercel

- [ ] Set `NEXT_PUBLIC_SITE_URL` di Vercel Production ke URL produksi final; jangan isi `localhost:3000` atau URL preview.
- [ ] Redeploy setelah mengubah env (dibaca saat build untuk metadataBase, canonical, sitemap, robots, JSON-LD).
- [ ] Jika domain kustom belum siap, pakai URL produksi Vercel (`VERCEL_PROJECT_PRODUCTION_URL`); ganti setelah domain final ada.
- [ ] Cek view-source tiap halaman: title/description unik, canonical https produksi, `og:*` dan `twitter:*` absolut, JSON-LD `CafeOrCoffeeShop` di `/` dan `/tentang` berisi nama, alamat, geo `-6.2911693, 106.7045855`, jam 08:00–22:00, `sameAs` Instagram, `hasMenu`, `priceRange`.
- [ ] Cek `/sitemap.xml` berisi lima URL domain produksi (termasuk `/privasi`).
- [ ] Cek `/robots.txt`: `Allow: /` dan `Sitemap:` ke domain produksi.
- [ ] Cek security headers respons produksi (HTTPS/HSTS, X-Content-Type-Options, Referrer-Policy, serta CSP/frame-ancestors bila tersedia); pastikan embed Google Maps tetap termuat.
- [ ] Cek `/privasi` tampil 200 dengan metadata unik dan link "Kebijakan Privasi" ada di footer.
- [ ] Cek URL tidak dikenal mengembalikan status 404 dengan halaman kustom dari `content/not-found.json` dan meta robots hanya `noindex, nofollow`.
- [ ] Validasi JSON-LD di Rich Results Test dan uji preview OG.
- [ ] Jalankan PageSpeed Insights mobile dan Lighthouse; target Perf ≥ 90, A11y ≥ 95, Best Practices ≥ 95, SEO 100. Catat baseline.
- [ ] Cek 360px dan desktop, tidak ada overflow, CTA Maps/WhatsApp/Instagram benar.
- [ ] Google Search Console: buat property (Domain jika domain kustom, atau URL-prefix), verifikasi, submit sitemap, URL Inspection + Request Indexing untuk lima route (termasuk `/privasi`), cek Pages/Coverage setelah 48–72 jam.
- [ ] Opsional: submit sitemap ke Bing Webmaster Tools.
- [ ] Setelah domain kustom aktif: ulangi cek, update link GBP/Instagram, submit ulang sitemap.

## 3. Draf Google Business Profile (belum dibuat — input manual pemilik)

- **Nama:** Grounds and Rounds (tanpa tambahan kata kunci).
- **Kategori utama:** Kedai kopi (Coffee shop).
- **Kategori sekunder:** Kafe; Tempat makan ringan / Snack bar bila tersedia dan sesuai.
- **Deskripsi:**

  > Grounds and Rounds adalah coffee shop di Bintaro, Jl. Jombang Raya No.41A, Pondok Aren, Tangerang Selatan. Terbuka untuk siapa saja: pemain padel, teman nongkrong, atau yang sekadar ingin ngopi. Tersedia kopi, americano, non-kopi, teh, smoothies, pastry, camilan, dan main course. Buka setiap hari 08.00–22.00. Pembelian langsung di lokasi, tidak ada order online. Untuk request event atau pertanyaan menu, hubungi WhatsApp resmi di +62 878-8066-8141.

- **Alamat:** Jl. Jombang Raya No.41A, Pd. Pucung, Kec. Pd. Aren, Kota Tangerang Selatan, Banten 15414, Indonesia; pin -6.2911693, 106.7045855.
- **Area layanan:** Bintaro, Pondok Aren, Pondok Pucung, Tangerang Selatan.
- **Jam buka:** Setiap hari 08.00–22.00.
- **Telepon/WhatsApp:** +62 878-8066-8141.
- **Link situs:** `https://<domain-produksi>` setelah deploy; link menu `https://<domain-produksi>/menu`.
- **Foto disarankan:** logo (`public/images/logo.png`), cover `hero-court.jpg`, interior `interior-main.jpg`/`interior-side.jpg`, minuman `drinks-toast.jpg`/`hands-drinks.jpg`/`court-green-drink.jpg`, barista `barista.jpg`, pastry `court-croissant.jpg`; tambah foto outdoor, papan nama, dan pintu masuk asli.
- **Atribut:** Dine-in (ada area duduk indoor), Takeaway (cup takeaway), cocok untuk kelompok bila sesuai. Jangan centang Wi-Fi, parkir, musala, halal, delivery, online order, pembayaran tertentu, outdoor, atau hewan peliharaan tanpa konfirmasi fakta.
- **Catatan:** jangan membuat rating/testimoni/ulasan palsu; jangan klaim profil sudah dibuat. Setelah terverifikasi, salin link GBP baru untuk pertimbangan `sameAs` lewat perubahan kode.

## 4. Strategi Konten Lokal dan Event Jangka Pendek

1. Cocokkan NAP di situs, GBP, Instagram, dan Google Maps setelah GBP terverifikasi; minta mitra atau komunitas sekitar menautkan bila relevan.
2. Tambahkan event ke `content/event.json` hanya saat pemilik punya acara nyata; jangan menambah halaman detail event.
3. Tambahkan FAQ baru dari pertanyaan WhatsApp nyata setelah fakta dikonfirmasi pemilik.
4. Posting mingguan Instagram/GBP memakai foto `public/images/`: menu & jam buka (`/menu`), cara menemukan lokasi lewat Maps (`/tentang`), suasana/barista (`/tentang`), ajakan request event (`/event`).
5. Kumpulkan ulasan Google asli tanpa insentif setelah GBP terverifikasi.
6. Cek bulanan Search Console dan GBP Insights untuk query lokal dan permintaan rute; tanpa analytics situs, angka baru tersedia setelah situs/GBP aktif.

## 5. Tindakan Manual Pemilik

- [ ] Pilih URL produksi, set `NEXT_PUBLIC_SITE_URL`, redeploy.
- [ ] Buat dan verifikasi Google Business Profile dengan data bagian 3.
- [ ] Unggah foto profil, cover, interior, minuman, makanan, dan foto pintu masuk asli.
- [ ] Cek pin/alamat dan hindari profil duplikat.
- [ ] Verifikasi jam buka, WhatsApp, link situs, link menu.
- [ ] Verifikasi Search Console, submit sitemap, request indexing lima halaman (termasuk `/privasi`).
- [ ] Jalankan Lighthouse/PageSpeed dan catat baseline.
- [ ] Tentukan penanggung jawab WhatsApp/chat GBP dan pemantauan ulasan.
- [ ] Konfirmasi fakta parkir, Wi-Fi, pembayaran, kapasitas acara, dan jadwal event sebelum dipublikasikan.
- [ ] Jangan menambah analytics, form, order online, rating, atau testimoni tanpa persetujuan dan perubahan terpisah.

## 6. Data Belum Tersedia

- Trafik organik, impresi, klik, volume pencarian, peringkat: belum ada data.
- Core Web Vitals lapangan dan skor Lighthouse production: belum diukur; situs belum deploy.
- Status indexing Google, Google Business Profile, ulasan: belum ada.
