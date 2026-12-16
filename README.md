# Grounds and Rounds

Situs profil dan menu untuk **Grounds and Rounds**, coffee shop di Bintaro. Pengunjung bisa melihat menu, jam buka, lokasi (dengan peta), informasi event, dan menghubungi lewat WhatsApp.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Lalu buka [http://localhost:3000](http://localhost:3000).

Perintah lain:

```bash
npm run lint       # ESLint
npx tsc --noEmit   # cek tipe TypeScript
npm run build      # build production
npm run start      # jalankan hasil build production
```

## Mengedit konten

Konten situs disimpan sebagai JSON di folder `content/`:

| File | Isi |
| --- | --- |
| `content/site.json` | Identitas brand, WhatsApp, jam buka, lokasi, peta, dan media sosial |
| `content/beranda.json` | SEO, hero, ticker, highlights, rally strip, teaser menu, vibe/suasana, lokasi, teaser event, dan final CTA |
| `content/menu.json` | Kategori dan item menu beserta harga |
| `content/tentang.json` | Konten halaman Tentang |
| `content/event.json` | Konten halaman Event |
| `content/privasi.json` | Konten halaman Kebijakan Privasi (`/privasi`) |
| `content/not-found.json` | Konten halaman 404 kustom |

Konten dibaca lewat `lib/content.ts` dan divalidasi tipe terhadap definisi di `types/content.ts`. Saat halaman di-render, validasi runtime juga memeriksa struktur penting, misalnya kategori menu tidak kosong, ID kategori unik, dan harga item valid. Kalau JSON tidak sesuai tipe atau aturan tersebut, build akan gagal, jadi perbaiki JSON-nya.

Setelah mengedit JSON, jalankan `npx tsc --noEmit` untuk memastikan tidak ada field yang hilang atau salah tipe.

Halaman `/privasi` membaca `content/privasi.json` dan terdaftar di sitemap. Halaman 404 kustom ada di `app/not-found.tsx`.

## Environment variable

| Variabel | Wajib | Keterangan |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Ya, di Vercel Production | URL https produksi, misalnya `https://example.com`. Dipakai untuk canonical, sitemap, Open Graph, dan JSON-LD |

Di Vercel Production, `NEXT_PUBLIC_SITE_URL` harus diisi URL produksi https sebelum deploy. Tanpa itu, build lokal memakai fallback `http://localhost:3000`, dan di Vercel akan jatuh ke URL deployment/preview. Jangan gunakan URL preview di variabel ini karena canonical dan sitemap ikut menunjuk ke preview.

## Deploy ke Vercel

1. Import repo ini di Vercel dan pilih preset Next.js.
2. Set `NEXT_PUBLIC_SITE_URL` di environment Vercel Production.
3. Deploy. Perubahan branch non-production dibuat sebagai preview deployment; jangan isi `NEXT_PUBLIC_SITE_URL` dengan URL preview.

Header keamanan (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Content-Security-Policy: frame-ancestors 'none'`, `Permissions-Policy`, `Strict-Transport-Security`) dan `poweredByHeader: false` diatur di `next.config.ts` untuk semua route.

## Struktur folder

```text
app/          Route, layout, metadata, robots, sitemap
components/   Komponen UI
content/      Konten JSON yang bisa diedit
lib/          Helper konten dan metadata
types/        Definisi tipe konten
public/       Aset runtime (gambar, favicon, media)
docs/         Spesifikasi, desain, SEO, dan laporan QA
```

`references-assets/` berisi aset sumber lokal dan di-ignore dari git (repo ini public). Aset yang dipakai situs saat runtime ada di `public/`.

## Dokumen terkait

- [Spesifikasi produk](docs/specs/SPEC-grounds-and-rounds.md)
- [Desain](docs/design/grounds-and-rounds-spec.md)
- [Checklist SEO peluncuran](docs/seo/launch-checklist.md)
- [Laporan QA](docs/qa/report.md)
