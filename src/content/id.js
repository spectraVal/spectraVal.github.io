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
        see: ['sigap', 'awg'],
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
      { date: '2026', title: 'Lobby Dashboard', text: 'Layar kiosk untuk kantor desa, masih pengembangan' },
      // Bulan mulai diambil dari repositori (Okt 2026); konfirmasi ke pemilik.
      { date: 'Okt 2026, berjalan', title: 'PKM bersama VirageAwie', text: 'Project Manager dan QA/QC. Tim IT bekerja sama dengan tim Akuntansi membangun aplikasi web pencatatan kas dan persediaan untuk mitra VirageAwie Indonesia.' },
    ],
  },

  work: {
    title: 'Karya',
    repoLabel: 'Repository',
    demoLabel: 'Demo',
    screenshotAlt: 'Dashboard warga SIGAP yang menampilkan status desa aman dan peta gempa BMKG terbaru',
    projects: {
      sigap: {
        name: 'SIGAP',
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
      awg: {
        name: 'AWG Governance Standard',
        role: 'Penyusun, 2026',
        description:
          'Standar kualitas, keamanan dan privasi yang berlaku untuk semua sistem dalam program capstone, dengan alat validasi untuk memeriksa kepatuhan tiap sistem.',
        points: [
          'Menyusun standar beserta baseline keamanan, observability dan performa',
          'Membangun alat validasi yang dipakai tim tiap sistem',
        ],
        note: 'Dokumen internal',
      },
    },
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
