# Nawala Studio — Landing Page Jasa Pembuatan Website

Landing page konversi-fokus untuk bisnis jasa pembuatan website. Dibangun dengan **Next.js 16 (App Router) + Tailwind CSS v4**, tema gelap premium (hitam pekat + emas), dan seluruh konten dikelola dari **satu file config terpusat** — tanpa CMS.

## Fitur Utama

- **Konversi WhatsApp**: tombol mengambang sticky, CTA di navbar/hero/kartu harga/banner penutup, dengan pesan WA yang sudah terisi otomatis per konteks (per paket, audit, pertanyaan umum).
- **4 Paket Harga** + matriks perbandingan 15 baris fitur (kolom "Paling Laris" disorot emas; tabel scroll horizontal dengan kolom fitur sticky di layar kecil).
- **Siap SEO Page One**: metadata lengkap (title, description, keywords, canonical), Open Graph & Twitter Card, JSON-LD `ProfessionalService` + `FAQPage`, sitemap.xml, robots.txt, semantic HTML dengan satu H1 dan heading berurutan, halaman ter-prerender statis penuh.
- **Dark-first design system**: token warna `ink` (skala hitam-abu) dan `gold` (aksen wibawa) di `globals.css` via `@theme` Tailwind v4; tipografi Sora (display) + Plus Jakarta Sans (body).
- **Responsif penuh**: layout mobile-first, menu hamburger, tabel perbandingan yang bisa digeser, animasi reveal halus (menghormati `prefers-reduced-motion`).
- **Aksesibilitas**: `aria-expanded` pada akordeon FAQ & menu mobile, `sr-only` untuk ikon murni, kontras teks dijaga pada latar gelap.

## Struktur Proyek

```
src/
├── config/
│   └── site.ts              # ★ SEMUA KONTEN DI SINI (tanpa CMS)
├── lib/
│   ├── wa.ts                # Generator link WhatsApp + pesan per konteks
│   ├── structured-data.ts   # JSON-LD (ProfessionalService + FAQPage)
│   └── og-fonts.ts          # Font Sora ter-embed (untuk OG image)
├── components/
│   ├── Navbar.tsx           # Navbar sticky + menu mobile
│   ├── Hero.tsx             # Hero + mockup browser + statistik
│   ├── TechMarquee.tsx      # Strip marquee teknologi
│   ├── Services.tsx         # 6 kartu layanan
│   ├── WhyUs.tsx            # Keunggulan bernomor (layout asimetris)
│   ├── Portfolio.tsx        # Portofolio dengan metrik hasil
│   ├── Pricing.tsx          # 4 kartu paket + tabel perbandingan
│   ├── Process.tsx          # 4 langkah cara kerja
│   ├── Testimonials.tsx     # Testimoni klien
│   ├── Faq.tsx              # Akordeon FAQ (client component)
│   ├── CtaBanner.tsx        # Banner CTA penutup
│   ├── Footer.tsx           # Footer + kontak + SEO anchor text
│   ├── FloatingWa.tsx       # Tombol WhatsApp mengambang
│   ├── Reveal.tsx           # Animasi reveal on-scroll
│   └── SectionHeading.tsx   # Heading section standar
└── app/
    ├── layout.tsx           # Metadata SEO global + font
    ├── page.tsx             # Rakitan seluruh section + JSON-LD
    ├── globals.css          # Design system (token warna, animasi)
    ├── sitemap.ts           # /sitemap.xml
    ├── robots.ts            # /robots.txt
    ├── icon.svg             # Favicon (SVG)
    └── opengraph-image.tsx  # OG image 1200x630 (next/og, tanpa file binary)
```

## Mengubah Konten (Tanpa CMS)

Buka `src/config/site.ts` — semuanya ada di sana:

| Yang diubah | Lokasi di config |
| --- | --- |
| Nomor WhatsApp | `contact.whatsapp` (format `62xxx` tanpa `+`) |
| Nama brand & domain | `brand` |
| Judul & deskripsi SEO | `seo` |
| Teks hero, statistik, badge | `hero` |
| Layanan | `services` |
| Keunggulan | `whyUs` |
| Portofolio | `portfolio` |
| **Paket harga & fitur** | `packages` (urutan array = urutan kolom tabel) |
| **Matriks perbandingan** | `comparison` (nilai: `true`/`false`/string) |
| Cara kerja | `process` |
| Testimoni | `testimoni` |
| FAQ (sekalian terpakai JSON-LD) | `faq` |
| Banner penutup & footer | `ctaBanner`, `footer` |

Ganti `brand.url` dengan domain produksi Anda agar canonical, Open Graph, dan sitemap menunjuk ke alamat yang benar.

## Menjalankan

```bash
npm install
npm run dev        # pengembangan di http://localhost:3000
npm run build      # build produksi (prerender statis)
npm run start      # serve hasil build
```

## Deployment

Vercel (rekomendasi): import repo, framework terdeteksi otomatis, tanpa env khusus. Build statis — cepat dan murah dihosting di mana saja (Vercel, Cloudflare Pages, VPS dengan `npm run build && npm run start`).

## Checklist Sebelum Go-Live

1. Ganti `contact.whatsapp` dengan nomor asli.
2. Ganti `brand.url` dengan domain final.
3. Sesuaikan harga/fitur paket di `packages` dan `comparison`.
4. Ganti data dummy portofolio, testimoni, dan statistik dengan data nyata.
5. OG image share (1200x630) di-generate otomatis dari kode via `src/app/opengraph-image.tsx` — ubah teks/warnanya langsung di file itu.
