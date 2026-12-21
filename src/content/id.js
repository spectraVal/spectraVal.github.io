// Teks Bahasa Indonesia. Bentuknya harus sama dengan en.js.

export default {
  meta: {
    title: 'Muhamad Rival Maulana, web developer dan keamanan',
    description:
      'Muhamad Rival Maulana membangun aplikasi web dan memastikan aplikasinya tetap aman. Mahasiswa Teknik Informatika di Universitas Widyatama.',
  },
  nav: { label: 'Utama', about: 'Tentang', story: 'Cerita', work: 'Karya', skills: 'Keahlian', contact: 'Kontak' },
  langLabel: 'Bahasa',

  hero: {
    statement: 'Saya membangun aplikasi web, dan memastikan aplikasinya tetap aman.',
    // Ganti satu baris ini saat proyek yang sedang dikerjakan berubah.
    now: 'Saat ini: platform kesiapsiagaan bencana untuk sebuah desa di Pangandaran.',
    who: 'Muhamad Rival Maulana. Web developer, keamanan aplikasi dan jaringan. Mahasiswa Teknik Informatika di Universitas Widyatama.',
    emailCta: 'Kirim email',
    storyCta: 'Baca ceritanya',
  },

  about: {
    title: 'Tentang',
    lead: 'Saya kuliah Teknik Informatika di Universitas Widyatama. Sebagian besar yang saya kuasai saya pelajari dari membangun untuk klien nyata: Desa Cibenda, sebuah desa di Pangandaran, tempat tim capstone saya mendigitalisasi layanan desa.',
    seeLabel: 'Lihat:',
    tracks: [
      {
        title: 'Web development',
        text: 'Saya membangun aplikasi web full-stack dengan React, Node.js dan PostgreSQL, lalu merilisnya dengan CI dan Docker.',
        see: ['sigap', 'lobby'],
      },
      {
        title: 'Keamanan',
        text: 'Saya mengamankan apa yang saya bangun: autentikasi dan kontrol akses, vulnerability assessment, dan standar keamanan yang bisa diikuti seluruh tim.',
        see: ['sigap'],
      },
    ],
  },

  story: {
    title: 'Perjalanan saya',
    items: [
      { date: '2023', title: 'Mulai kuliah Teknik Informatika', text: 'Universitas Widyatama, Bandung' },
      { date: 'Feb s.d. Jun 2025', title: 'Family Tracker', text: 'Aplikasi seluler untuk berbagi lokasi dalam keluarga, atas persetujuan tiap anggota' },
      { date: 'Sep s.d. Des 2025', title: 'RaftCraft', text: 'Key-value store terdistribusi dengan protokol Raft, dilengkapi dashboard React' },
      {
        date: 'Feb 2026 s.d. Jan 2027',
        title: 'Capstone bersama Desa Cibenda',
        text: 'Project Manager dan DevOps Engineer untuk seluruh program: SIGAP, SID dan Cibenda Mart. Menyusun AWG Governance Standard.',
        major: true,
      },
      { date: 'Feb s.d. Jun 2026', title: 'QueueNova Health', text: 'Sistem manajemen antrean, dibangun dengan PHP' },
      { date: 'Feb s.d. Jun 2026', title: 'DBS Foundation Coding Camp', text: 'Full-Stack Web Developer (JavaScript), Dicoding' },
      {
        date: '1 Jul 2026',
        title: 'Security Engineer untuk SIGAP',
        text: 'Mengamankan API, melakukan vulnerability assessment, menyiapkan CI dan deployment.',
        link: { label: 'Lihat SIGAP di bagian Karya', project: 'sigap' },
        major: true,
      },
      { date: 'Sep 2026', title: 'Lobby Dashboard', text: 'Layar kiosk untuk kantor desa, masih pengembangan' },
      { date: 'Nov 2026, berjalan', title: 'PKM bersama VirageAwie', text: 'Project Manager dan QA/QC. Tim IT bekerja sama dengan tim Akuntansi membangun aplikasi web pencatatan kas dan persediaan untuk mitra VirageAwie Indonesia.' },
    ],
  },

  work: {
    title: 'Karya',
    repoLabel: 'Repository',
    demoLabel: 'Demo',
    moreTitle: 'Proyek lainnya',
    seeAll: 'Lihat semua proyek',
    openLabel: 'Detail',
    closeLabel: 'Tutup',
    groups: {
      capstone: 'Capstone, Universitas Widyatama × Desa Cibenda',
      pkm: 'Pengabdian kepada masyarakat (PKM), mitra VirageAwie Indonesia',
      personal: 'Proyek pribadi',
    },
    screenshotAlt: 'Dashboard warga SIGAP yang menampilkan status desa aman dan peta gempa BMKG terbaru',
    projects: {
      sigap: {
        name: 'SIGAP',
        period: 'Jul s.d. Des 2026',
        summary: 'Platform kesiapsiagaan bencana untuk warga Desa Cibenda',
        role: 'Security Engineer, Jul sampai Des 2026',
        description:
          'Platform kesiapsiagaan bencana yang mengolah data resmi BMKG (gempa, potensi tsunami, cuaca) menjadi status yang mudah dipahami warga Desa Cibenda, dilengkapi peta evakuasi, kontak darurat, notifikasi web push, dan gateway untuk perangkat indikator IoT.',
        points: [
          'Security engineer untuk sistem ini, sekaligus kontributor kode terbanyak',
          'Mengamankan API: autentikasi JWT dengan hak akses per peran, revokasi sesi, rate limiting per IP, CORS allowlist, dan header keamanan',
          'Melakukan vulnerability assessment terhadap aplikasi',
          'Pemeriksaan konfigurasi saat startup yang langsung berhenti bila ada masalah, tanpa membocorkan secret',
          'Menyiapkan CI dan deployment berbasis Docker',
        ],
      },
      lobby: {
        name: 'Lobby Dashboard',
        period: 'Sep 2026',
        summary: 'Layar kiosk kantor desa yang menyatukan SIGAP, SID dan Cibenda Mart',
        role: 'Developer, 2026',
        status: 'Masih pengembangan',
        description:
          'Layar kiosk untuk lobi kantor desa yang menyatukan data SIGAP, SID dan Cibenda Mart, dengan versi mobile yang dibuka lewat kode QR.',
        points: [
          'Developer utama dashboard dan aggregator-nya',
          'Kontrak data antar-sistem yang bertipe dan divalidasi saat runtime',
          'Pengujian end-to-end terhadap tiruan ketiga sistem',
        ],
        note: 'Repository internal',
      },
      virage: {
        name: 'VirageAwie',
        period: 'Nov 2026, berjalan',
        summary: 'Aplikasi web pencatatan kas dan persediaan untuk mitra VirageAwie Indonesia',
        role: 'Project Manager dan QA/QC, Nov 2026',
        status: 'Berjalan',
        description:
          'Pengabdian kepada masyarakat (PKM): aplikasi web pencatatan kas dan persediaan untuk mitra VirageAwie Indonesia, dibangun tim IT bersama tim Akuntansi.',
        note: 'Repository private',
      },
      raft: {
        name: 'RaftCraft',
        period: 'Sep s.d. Des 2025',
        summary: 'Key-value store terdistribusi dengan protokol Raft',
        role: 'Proyek pribadi, Sep s.d. Des 2025',
        description: 'Key-value store terdistribusi yang tahan gangguan, dibangun di atas protokol konsensus Raft.',
        points: ['Pemilihan leader otomatis dan replikasi log', 'Dashboard React real-time yang memvisualisasikan cluster'],
      },
      queue: {
        name: 'QueueNova Health',
        period: 'Feb s.d. Jun 2026',
        summary: 'Sistem manajemen antrean',
        role: 'Proyek pribadi, Feb s.d. Jun 2026',
        description: 'Sistem manajemen antrean.',
        note: 'Repository private',
      },
      family: {
        name: 'Family Tracker',
        period: 'Feb s.d. Jun 2025',
        summary: 'Aplikasi seluler untuk berbagi lokasi dalam keluarga',
        role: 'Proyek pribadi, Feb s.d. Jun 2025',
        description: 'Aplikasi seluler untuk berbagi lokasi dalam keluarga, atas persetujuan tiap anggota.',
        note: 'Repository private',
      },
      movie: {
        name: 'Movie Catalogs',
        // TODO: isi periode bila sudah diketahui.
        period: null,
        summary: 'Katalog film dengan TMDB API',
        role: 'Proyek pribadi',
        description: 'Katalog film yang menampilkan film populer secara real-time dari API The Movie Database (TMDB).',
        points: ['Antarmuka responsif', 'Infinite scroll'],
      },
    },
  },

  projectsPage: {
    meta: {
      title: 'Semua proyek, Muhamad Rival Maulana',
      description: 'Semua proyek Muhamad Rival Maulana: capstone, pengabdian kepada masyarakat, dan proyek pribadi.',
    },
    title: 'Semua proyek',
  },

  skills: {
    title: 'Keahlian',
    areas: {
      languages: 'Bahasa pemrograman',
      frontend: 'Frontend',
      backend: 'Backend',
      databases: 'Database',
      mobile: 'Mobile',
      security: 'Keamanan',
      networking: 'Jaringan',
      tools: 'Tools & DevOps',
    },
  },

  credentials: {
    educationTitle: 'Pendidikan',
    school: 'Universitas Widyatama',
    degree: 'Teknik Informatika, 2023 sampai 2027',
    certsTitle: 'Sertifikasi',
    certs: [
      {
        name: 'Capstone Project: Project Manager dan DevOps Engineer; Security Engineer (SIGAP)',
        issuer: 'Desa Cibenda (mitra), divalidasi Biro Akademik Universitas Widyatama',
        period: '9 Feb 2026 sampai 31 Jan 2027',
      },
      {
        name: 'DBS Foundation Coding Camp: Full-Stack Web Developer (JavaScript)',
        issuer: 'Dicoding',
        period: '9 Feb sampai 13 Jun 2026',
      },
      {
        name: 'CCNA: Switching, Routing, and Wireless Essentials',
        issuer: 'Cisco Networking Academy',
        period: '9 Feb sampai 13 Jun 2026',
      },
    ],
  },

  contact: {
    title: 'Kontak',
    lead: 'Cara tercepat menghubungi saya adalah lewat email.',
    emailCta: 'Kirim email',
  },
}
