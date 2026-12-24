/* ============================================================
   NAWALA STUDIO — KONFIGURASI TERPUSAT
   ------------------------------------------------------------
   Seluruh konten website diatur dari file ini (tanpa CMS).
   Cukup ubah nilai di bawah, semua section akan mengikuti.
   ============================================================ */

export const siteConfig = {
  /* ---------- Identitas Brand ---------- */
  brand: {
    name: "Nawala Studio",
    shortName: "Nawala",
    domain: "nawalastudio.id",
    url: "https://nawalastudio.id",
    tagline: "Jasa Pembuatan Website Profesional",
    description:
      "Nawala Studio adalah jasa pembuatan website profesional untuk bisnis di Indonesia. Kami membangun company profile, toko online, dan landing page yang cepat, aman, dan siap bersaing di halaman pertama Google.",
    founded: 2017,
  },

  /* ---------- Kontak & WhatsApp ---------- */
  contact: {
    /* Ganti dengan nomor WhatsApp asli (format internasional tanpa +) */
    whatsapp: "6281234567890",
    whatsappLabel: "+62 812-3456-7890",
    email: "halo@nawalastudio.id",
    address: "Jl. Kemang Raya No. 88, Jakarta Selatan, DKI Jakarta 12730",
    operationalHours: "Senin–Sabtu, 09.00–18.00 WIB",
    social: {
      instagram: "https://instagram.com/nawalastudio",
      linkedin: "https://linkedin.com/company/nawalastudio",
      tiktok: "https://tiktok.com/@nawalastudio",
    },
  },

  /* ---------- SEO Global ---------- */
  seo: {
    title: "Jasa Pembuatan Website Profesional & Terpercaya — Mulai Rp 999rb | Nawala Studio",
    titleTemplate: "%s | Nawala Studio",
    description:
      "Jasa pembuatan website profesional mulai Rp 999 ribu. Company profile, toko online, dan landing page: desain premium, super cepat, SEO-ready, garansi 90 hari. Konsultasi gratis via WhatsApp.",
    keywords: [
      "jasa pembuatan website",
      "jasa website profesional",
      "jasa pembuatan website murah",
      "jasa pembuatan company profile",
      "jasa pembuatan toko online",
      "jasa landing page",
      "jasa website SEO",
      "jasa buat website terpercaya",
      "biaya pembuatan website",
      "web developer indonesia",
    ],
    author: "Nawala Studio",
    ogImageAlt: "Nawala Studio — Jasa Pembuatan Website Profesional Mulai Rp 999 Ribu",
  },

  /* ---------- Navigasi ---------- */
  nav: [
    { label: "Layanan", href: "#layanan" },
    { label: "Portofolio", href: "#portofolio" },
    { label: "Paket & Harga", href: "#paket" },
    { label: "Cara Kerja", href: "#proses" },
    { label: "Testimoni", href: "#testimoni" },
    { label: "FAQ", href: "#faq" },
  ],

  /* ---------- Hero ---------- */
  hero: {
    eyebrow: "Jasa Pembuatan Website Profesional Sejak 2017",
    titleLine1: "Website yang Bikin Bisnis Anda",
    titleHighlight: "Terlihat Besar",
    titleLine2: "dan Ditemukan di Google",
    subtitle:
      "Kami merancang dan membangun company profile, toko online, dan landing page yang cepat, elegan, dan dioptimalkan untuk halaman pertama Google. Digaransi rapi — bukan sekadar jadi, tapi menjual.",
    primaryCta: "Konsultasi Gratis via WhatsApp",
    secondaryCta: "Lihat Paket & Harga",
    availabilityNote: "Kuota pengerjaan Desember: tinggal 3 slot",
    stats: [
      { value: "120+", label: "Website diselesaikan" },
      { value: "98%", label: "Klien merekomendasikan kami" },
      { value: "4.9/5", label: "Rating kepuasan klien" },
      { value: "7 hari", label: "Rata-rata pengerjaan" },
    ],
    /* Kartu visual di hero */
    mockup: {
      urlBadge: "bisnisanda.com",
      speedBadge: "Skor performa 98/100",
      seoBadge: "Siap Google Page One",
      deviceBadge: "Tampil sempurna di semua perangkat",
    },
  },

  /* ---------- Marquee teknologi ---------- */
  marquee: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "Laravel",
    "Google Search Console",
    "Core Web Vitals",
    "Cloudflare",
    "Payment Gateway QRIS",
  ],

  /* ---------- Layanan ---------- */
  servicesSection: {
    eyebrow: "Layanan Kami",
    title: "Satu Studio untuk Semua Kebutuhan Website Bisnis",
    description:
      "Dari landing page satu halaman sampai sistem web yang kompleks — semua dibangun dengan standar yang sama: cepat, aman, rapi, dan siap dipromosikan.",
  },
  services: [
    {
      icon: "building",
      title: "Company Profile",
      description:
        "Website resmi perusahaan yang membangun kepercayaan calon klien, mitra, dan investor. Profil, layanan, portofolio, dan kontak tersusun profesional.",
      points: ["Halaman profil & visi-misi", "Katalog layanan", "Form kontak & peta lokasi"],
    },
    {
      icon: "cart",
      title: "Toko Online / E-Commerce",
      description:
        "Mesin penjualan online lengkap: katalog produk, keranjang, payment gateway QRIS & virtual account, sampai ongkir otomatis ke seluruh Indonesia.",
      points: ["Checkout & pembayaran otomatis", "Manajemen stok & invoice", "Notifikasi pesanan via WhatsApp"],
    },
    {
      icon: "rocket",
      title: "Landing Page Marketing",
      description:
        "Halaman fokus satu tujuan untuk iklan Meta & Google Ads: copywriting persuasif, tombol WhatsApp, dan struktur yang dikalibrasi untuk konversi.",
      points: ["Copywriting penjualan", "A/B test ready", "Integrasi pixel & analytics"],
    },
    {
      icon: "code",
      title: "Website Custom & Web App",
      description:
        "Sistem sesuai alur kerja Anda: booking, member area, dashboard internal, portal sekolah, atau integrasi API pihak ketiga.",
      points: ["Analisis kebutuhan mendalam", "Dashboard admin lengkap", "Arsitektur scalable"],
    },
    {
      icon: "search",
      title: "Jasa SEO & Optimasi Google",
      description:
        "Setiap website yang kami buat mengikuti pedoman Google: struktur heading benar, meta tersusun, skema terpasang, dan kecepatan di atas rata-rata.",
      points: ["SEO on-page menyeluruh", "Skema & structured data", "Audit Core Web Vitals"],
    },
    {
      icon: "wrench",
      title: "Redesign & Maintenance",
      description:
        "Website lama terasa usang atau lambat? Kami rombak tampilan, perbaiki performa, dan rawat situs Anda agar tetap prima sepanjang tahun.",
      points: ["Audit website gratis", "Peremajaan desain", "Paket perawatan bulanan"],
    },
  ],

  /* ---------- Keunggulan (Why Us) ---------- */
  whyUsSection: {
    eyebrow: "Kenapa Nawala Studio",
    title: "Alasan Bisnis Serius Memilih Kami",
    description:
      "Kami bukan penyedia jasa pembuatan website termurah di Indonesia. Kami pilihan yang paling masuk akal untuk bisnis yang menuntut kualitas.",
  },
  whyUs: [
    {
      title: "Desain Custom, Bukan Template Bekas",
      description:
        "Setiap website digambar dari nol berdasarkan identitas brand Anda. Tidak ada desain daur ulang, tidak ada theme murahan yang dipakai ribuan situs lain.",
    },
    {
      title: "Super Cepat & Mobile-First",
      description:
        "Lebih dari 70% pengunjung datang dari ponsel. Kami membangun mobile-first dengan skor Core Web Vitals hijau, sehingga pengunjung tidak kabur sebelum membaca penawaran Anda.",
    },
    {
      title: "Siap Diperebutkan di Google",
      description:
        "Struktur heading, metadata, schema markup, dan sitemap sudah tertata sejak hari pertama. Tinggal konsisten mengisi konten, mesin pencari akan mengikuti.",
    },
    {
      title: "Garansi & Support Panjang",
      description:
        "Garansi perbaikan bug hingga 90 hari plus pendampingan pasca-launching. Ada kendala? Tim support kami balas di WhatsApp dalam jam kerja yang sama.",
    },
    {
      title: "Harga Transparan, Tanpa Kejutan",
      description:
        "Semua biaya tertulis jelas di perjanjian: domain, hosting, lisensi, dan pengerjaan. Tidak ada biaya siluman di tengah jalan.",
    },
    {
      title: "Tim Berpengalaman 8+ Tahun",
      description:
        "Sejak 2017 kami menyelesaikan 120+ proyek untuk UMKM, korporasi, sekolah, dan startup di berbagai kota di Indonesia.",
    },
  ],

  /* ---------- Portofolio ---------- */
  portfolioSection: {
    eyebrow: "Portofolio Terpilih",
    title: "Karya yang Bicara Lebih Keras dari Janji",
    description:
      "Sebagian proyek yang kami bangun untuk klien di berbagai industri. Setiap karya punya target berbeda — dan hasil yang terukur.",
  },
  portfolio: [
    {
      name: "Batik Nusantara",
      category: "Toko Online",
      description:
        "E-commerce batik premium dengan 800+ SKU, payment gateway QRIS, dan ongkir otomatis. Penjualan online naik 3x dalam dua bulan pertama setelah peluncuran.",
      metric: "+212% penjualan online",
      tags: ["E-Commerce", "Next.js", "Payment Gateway"],
      gradient: "from-amber-500/25 via-orange-600/15 to-transparent",
    },
    {
      name: "Klinik Sehat Prima",
      category: "Company Profile",
      description:
        "Website resmi jaringan klinik dengan fitur booking online dan profil layanan medis. 60% janji temu kini datang dari website, bukan telepon.",
      metric: "60% booking dari web",
      tags: ["Company Profile", "Booking System", "SEO Lokal"],
      gradient: "from-emerald-500/25 via-teal-600/15 to-transparent",
    },
    {
      name: "Properti Amara",
      category: "Landing Page",
      description:
        "Landing page marketing perumahan elit dengan virtual tour dan penawaran terbatas. Cost per lead iklan Meta turun 47% dibanding halaman sebelumnya.",
      metric: "-47% cost per lead",
      tags: ["Landing Page", "Meta Ads", "Copywriting"],
      gradient: "from-sky-500/25 via-blue-600/15 to-transparent",
    },
    {
      name: "Logistika Trans",
      category: "Web App Custom",
      description:
        "Dashboard internal untuk perusahaan logistik: pelacakan armada, manajemen armada, dan laporan otomatis menggantikan spreadsheet yang rapuh.",
      metric: "12 jam kerja manual / bulan terhapus",
      tags: ["Web App", "Dashboard", "Integrasi API"],
      gradient: "from-violet-500/25 via-purple-600/15 to-transparent",
    },
  ],

  /* ---------- Paket Harga (4 pilihan) ---------- */
  pricingSection: {
    eyebrow: "Paket & Harga",
    title: "Empat Paket, Semua Harga Transparan",
    description:
      "Pilih sesuai tahap bisnis Anda. Semua paket termasuk domain, hosting tahun pertama, dan garansi. Butuh penyesuaian? Semua paket bisa dicustom — tanyakan lewat WhatsApp.",
    note: "Harga dalam Rupiah, sekali bayar. Tersedia opsi pembayaran 2–3 termin untuk paket Toko Online dan Custom.",
  },
  packages: [
    {
      id: "landing",
      name: "Landing Page",
      tagline: "Untuk bisnis yang baru mulai & kampanye iklan",
      price: "Rp 999.000",
      priceNote: "sekali bayar",
      delivery: "Selesai 5–7 hari kerja",
      popular: false,
      ctaLabel: "Pilih Landing Page",
      features: [
        "1 halaman fokus konversi",
        "Desain mobile-first & responsif",
        "Tombol WhatsApp + form kontak",
        "SEO dasar & pendaftaran Google",
        "Domain .com + hosting 1 tahun",
        "2x revisi desain",
        "Garansi bug 30 hari",
      ],
    },
    {
      id: "company",
      name: "Company Profile",
      tagline: "Membangun kredibilitas bisnis di mata calon klien",
      price: "Rp 2.499.000",
      priceNote: "sekali bayar",
      delivery: "Selesai 10–14 hari kerja",
      popular: true,
      popularLabel: "Paling Laris",
      ctaLabel: "Pilih Company Profile",
      features: [
        "Semua fitur paket Landing Page",
        "5 halaman: Beranda, Tentang, Layanan, Galeri, Kontak",
        "Desain premium custom sesuai brand",
        "Optimasi kecepatan & Core Web Vitals",
        "Google Analytics + Search Console",
        "5 email korporat @domain Anda",
        "3x revisi desain",
        "Garansi bug 90 hari",
      ],
    },
    {
      id: "ecommerce",
      name: "Toko Online",
      tagline: "Jualan online lengkap dari katalog sampai pengiriman",
      price: "Rp 4.999.000",
      priceNote: "bisa 2–3 termin",
      delivery: "Selesai 14–21 hari kerja",
      popular: false,
      ctaLabel: "Pilih Toko Online",
      features: [
        "Semua fitur paket Company Profile",
        "Katalog produk & kategori unlimited",
        "Keranjang belanja + checkout aman",
        "Payment gateway: QRIS, VA, kartu",
        "Ongkir otomatis seluruh Indonesia",
        "Invoice & notifikasi pesanan via WA",
        "Pelatihan admin + video panduan",
        "Garansi bug 1 tahun",
      ],
    },
    {
      id: "custom",
      name: "Custom / Web App",
      tagline: "Sistem digital yang menyesuaikan alur kerja Anda",
      price: "Mulai Rp 9.999.000",
      priceNote: "ditawar setelah analisis kebutuhan",
      delivery: "Timeline menyesuaikan scope",
      popular: false,
      ctaLabel: "Diskusikan Proyek Custom",
      features: [
        "Analisis kebutuhan & konsultasi mendalam",
        "Fitur custom: booking, member area, dashboard, dsb.",
        "Integrasi API pihak ketiga",
        "Project manager khusus",
        "Arsitektur scalable + dokumentasi teknis",
        "SLA support & paket maintenance",
        "Prioritas pengerjaan tertinggi",
      ],
    },
  ],

  /* ---------- Matriks Perbandingan (urutan kolom = urutan packages) ---------- */
  comparisonSection: {
    title: "Perbandingan Lengkap Empat Paket",
    description:
      "Gunakan tabel ini untuk memastikan paket yang Anda pilih benar-benar sesuai kebutuhan, bukan sekadar sesuai anggaran.",
  },
  comparison: [
    { label: "Jumlah halaman", values: ["1 halaman", "5 halaman", "Unlimited", "Sesuai kebutuhan"] },
    { label: "Desain custom premium", values: [false, true, true, true] },
    { label: "Mobile-first & responsif", values: [true, true, true, true] },
    { label: "Revisi desain", values: ["2x", "3x", "5x", "Unlimited (30 hari)"] },
    { label: "SEO on-page & schema", values: [true, true, true, true] },
    { label: "Optimasi Core Web Vitals", values: [false, true, true, true] },
    { label: "Google Analytics & Search Console", values: [false, true, true, true] },
    { label: "Blog / menu artikel", values: [false, true, true, true] },
    { label: "Email korporat @domain Anda", values: [false, "5 akun", "10 akun", "Unlimited"] },
    { label: "Katalog & manajemen produk", values: [false, false, true, "Opsional"] },
    { label: "Payment gateway & ongkir otomatis", values: [false, false, true, "Opsional"] },
    { label: "Domain + hosting tahun pertama", values: [true, true, true, true] },
    { label: "Pelatihan admin & video panduan", values: [false, true, true, "1-on-1"] },
    { label: "Garansi bug", values: ["30 hari", "90 hari", "1 tahun", "1 tahun + SLA"] },
    { label: "Prioritas pengerjaan", values: ["Antrian normal", "Antrian normal", "Prioritas", "Prioritas + PM khusus"] },
  ],

  /* ---------- Proses Kerja ---------- */
  processSection: {
    eyebrow: "Cara Kerja Kami",
    title: "Empat Langkah, Nol Drama",
    description:
      "Proses yang sudah teruji di 120+ proyek. Anda selalu tahu sedang ada di tahap apa — laporan berkala dikirim langsung ke WhatsApp Anda.",
  },
  process: [
    {
      step: "01",
      title: "Konsultasi & Analisis",
      duration: "Hari ke-1",
      description:
        "Bercerita di WhatsApp atau video call. Kami pelajari bisnis, kompetitor, dan target pasar Anda — lalu rekomendasikan struktur paling efektif. Gratis, tanpa komitmen.",
    },
    {
      step: "02",
      title: "Desain & Prototipe",
      duration: "Hari ke-2–4",
      description:
        "Anda menerima pratinjau desain lengkap sebelum satu baris kode ditulis. Revisi dilakukan di tahap ini, saat perubahan masih murah dan cepat.",
    },
    {
      step: "03",
      title: "Development & Testing",
      duration: "Hari ke-5–10",
      description:
        "Website dibangun dengan kode bersih, SEO terpasang, dan diuji di berbagai perangkat serta browser. Anda bisa memantau progres di link staging.",
    },
    {
      step: "04",
      title: "Launching & Support",
      duration: "Hari ke-10+",
      description:
        "Website tayang, terhubung Google Search Console, dan Anda menerima video panduan. Garansi perbaikan bug aktif — support tetap ada setelah serah terima.",
    },
  ],

  /* ---------- Testimoni ---------- */
  testimonialsSection: {
    eyebrow: "Testimoni Klien",
    title: "Mereka Sudah Lebih Dulu Go-Live",
    description:
      "Dari pemilik toko batik sampai jaringan klinik — inilah kata mereka setelah website kami serahkan.",
  },
  testimonials: [
    {
      name: "Ratna Wijaya",
      role: "Pemilik, Batik Nusantara",
      initials: "RW",
      rating: 5,
      text: "Awalnya ragu karena pernah ditipu jasa website murah di tempat lain. Nawala beda: progres dilaporin tiap hari, desainnya digambar ulang 3 kali sampai saya puas. Penjualan online naik 3x dalam 2 bulan.",
    },
    {
      name: "dr. Andreas Kusuma",
      role: "Direktur, Klinik Sehat Prima",
      initials: "AK",
      rating: 5,
      text: "Website klinik kami dulu cuma pajangan. Sekarang 60% pasien booking lewat website dan muncul di pencarian Google untuk 'klinik di Bekasi'. Investasi yang paling worth it tahun ini.",
    },
    {
      name: "Bima Prasetyo",
      role: "Founder, Logistika Trans",
      initials: "BP",
      rating: 5,
      text: "Tim kami sebelumnya ngurus laporan pakai 7 spreadsheet terpisah. Sistem yang Nawala bangun menyatukan semuanya. 12 jam kerja manual per bulan langsung hilang.",
    },
    {
      name: "Sari Mahendra",
      role: "Marketing Manager, Properti Amara",
      initials: "SM",
      rating: 5,
      text: "Cost per lead iklan kami turun hampir 50% setelah pindah ke landing page buatan Nawala. Copywriting-nya beneran jualan, bukan sekadar cantik. Revisi berapapun dilayani tanpa drama.",
    },
  ],

  /* ---------- FAQ ---------- */
  faqSection: {
    eyebrow: "Pertanyaan Umum",
    title: "Hal yang Paling Sering Ditanyakan",
    description:
      "Belum menemukan jawaban? Kirim pertanyaan Anda langsung ke WhatsApp kami — dijawab manusia, bukan bot.",
  },
  faq: [
    {
      question: "Berapa biaya jasa pembuatan website di Nawala Studio?",
      answer:
        "Paket termurah kami mulai Rp 999.000 untuk landing page satu halaman. Paket company profile Rp 2.499.000, toko online Rp 4.999.000, dan proyek custom mulai Rp 9.999.000 tergantung kebutuhan. Semua harga sudah termasuk domain, hosting tahun pertama, dan garansi — tidak ada biaya tersembunyi.",
    },
    {
      question: "Berapa lama proses pembuatan website sampai selesai?",
      answer:
        "Landing page sekitar 5–7 hari kerja, company profile 10–14 hari kerja, toko online 14–21 hari kerja. Proyek custom menyesuaikan ruang lingkup. Yang memengaruhi kecepatan paling besar adalah kesiapan materi (logo, foto, teks) dari sisi Anda — tim kami akan bantu checklist-kan di awal.",
    },
    {
      question: "Apakah domain dan hosting sudah termasuk dalam harga?",
      answer:
        "Ya. Semua paket sudah termasuk domain .com atau .id dan hosting tahun pertama. Untuk tahun berikutnya, biaya perpanjangan sekitar Rp 600–900 ribu per tahun, dan kami akan mengingatkan Anda sebelum jatuh tempo.",
    },
    {
      question: "Apakah saya bisa mengubah isi website sendiri di kemudian hari?",
      answer:
        "Bisa. Untuk toko online, Anda mendapat dashboard lengkap untuk mengelola produk, stok, dan pesanan. Untuk company profile dan landing page, kami menyediakan video panduan dan area konten yang mudah diubah — atau Anda cukup kirim teks baru ke WhatsApp, kami bantu pasang tanpa biaya tambahan untuk perubahan kecil.",
    },
    {
      question: "Apakah website saya dijamin muncul di halaman pertama Google?",
      answer:
        "Tidak ada jasa website jujur yang bisa menjanjikan peringkat satu — hal itu melanggar pedoman Google. Yang kami garansi: fondasi teknis SEO Anda dibangun 100% benar sejak hari pertama (struktur, kecepatan, schema, mobile-friendly), sehingga konten Anda punya peluang bersaing terbaik. Untuk peringkat jangka panjang, kami menyediakan paket SEO bulanan terpisah.",
    },
    {
      question: "Bagaimana sistem pembayarannya?",
      answer:
        "Paket Landing Page dan Company Profile: DP 50% di awal, 50% sebelum launching. Paket Toko Online dan Custom bisa dibagi 2–3 termin sesuai milestone. Pembayaran via transfer bank atau QRIS, dan setiap termin dilengkapi invoice resmi.",
    },
    {
      question: "Apakah ada garansi setelah website selesai?",
      answer:
        "Ada. Garansi perbaikan bug 30 hari untuk Landing Page, 90 hari untuk Company Profile, dan 1 tahun untuk Toko Online serta Custom. Bug karena kode kami diperbaiki gratis dan secepatnya. Setelah garansi, tersedia paket maintenance bulanan bila Anda butuh pendampingan berkelanjutan.",
    },
    {
      question: "Saya sudah punya website tapi bingung mau dirombak atau dibaru. Bagaimana?",
      answer:
        "Kirim alamat website Anda ke WhatsApp kami. Kami audit gratis: kecepatan, struktur SEO, dan tampilan — lalu beri rekomendasi jujur apakah lebih hemat untuk redesign, migrasi, atau dibaru total. Audit ini tidak dipungut biaya dan tidak mengikat Anda.",
    },
  ],

  /* ---------- Banner CTA Penutup ---------- */
  ctaBanner: {
    eyebrow: "Slot Pengerjaan Terbatas",
    title: "Bisnis Anda Sudah Siap Tayang. Kapan Gantian Website-nya?",
    description:
      "Ceritakan rencana Anda hari ini. Konsultasi gratis 15 menit, tanpa jargon teknis, tanpa komitmen — langsung dengan praktisi, bukan sales.",
    primaryCta: "Chat WhatsApp Sekarang",
    secondaryCta: "Lihat Paket & Harga",
    trustPoints: [
      "Balas dalam 5 menit (jam kerja)",
      "Konsultasi & audit gratis",
      "Tanpa biaya tersembunyi",
    ],
  },

  /* ---------- Footer ---------- */
  footer: {
    about:
      "Studio jasa pembuatan website profesional untuk UMKM, korporasi, dan startup di seluruh Indonesia. Desain custom, kode bersih, dan SEO yang bekerja sejak hari pertama.",
    serviceLinks: [
      { label: "Jasa Pembuatan Company Profile", href: "#layanan" },
      { label: "Jasa Pembuatan Toko Online", href: "#layanan" },
      { label: "Jasa Landing Page Marketing", href: "#layanan" },
      { label: "Jasa Website Custom & Web App", href: "#layanan" },
      { label: "Jasa SEO & Optimasi Google", href: "#layanan" },
    ],
    quickLinks: [
      { label: "Paket & Harga", href: "#paket" },
      { label: "Cara Kerja", href: "#proses" },
      { label: "Portofolio", href: "#portofolio" },
      { label: "Testimoni", href: "#testimoni" },
      { label: "Pertanyaan Umum", href: "#faq" },
    ],
    copyright: "2026 Nawala Studio. Seluruh hak cipta dilindungi.",
    legalNote:
      "Nawala Studio adalah penyedia jasa pembuatan website profesional berdomisili di Jakarta, melayani klien di seluruh Indonesia.",
  },
} as const;

/* ---------- Tipe bantu ---------- */
export type SiteConfig = typeof siteConfig;
export type PricingPackage = SiteConfig["packages"][number];
