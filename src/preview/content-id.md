# Isi: Bahasa Indonesia (`/?lang=id`)

Mengikuti struktur 7 bagian di `structure.md`. `[PLACEHOLDER]` menandai data yang belum ada; di situs disembunyikan sampai terisi. Nama teknologi, link dan tanggal sama dengan versi Inggris.

---

## 1. Hero

**Pernyataan:** Saya membangun aplikasi web, dan memastikan aplikasinya tetap aman.

**Saat ini (satu baris, ganti saat proyek berubah):** Saat ini: platform kesiapsiagaan bencana untuk sebuah desa di Pangandaran.

**Siapa:** Muhamad Rival Maulana. Web developer, keamanan aplikasi dan jaringan. Mahasiswa Teknik Informatika di Universitas Widyatama.

Tombol: **Kirim email** (mailto), **Baca ceritanya** (ke bagian Cerita)

---

## 2. Tentang

Saya kuliah Teknik Informatika di Universitas Widyatama. Sebagian besar yang saya kuasai saya pelajari dari membangun untuk klien nyata: Desa Cibenda, sebuah desa di Pangandaran, tempat tim capstone saya mendigitalisasi layanan desa.

**Web development**
Saya membangun aplikasi web full-stack dengan React, Node.js dan PostgreSQL, lalu merilisnya dengan CI dan Docker.
Lihat: SIGAP, Lobby Dashboard

**Keamanan**
Saya mengamankan apa yang saya bangun: autentikasi dan kontrol akses, vulnerability assessment, dan standar keamanan yang bisa diikuti seluruh tim.
Lihat: SIGAP, AWG Governance Standard

---

## 3. Cerita: Perjalanan saya

| Tanggal | Judul | Teks | Utama |
|---|---|---|---|
| 2023 | Mulai kuliah Teknik Informatika | Universitas Widyatama, Bandung | |
| 9 Feb 2026 | Capstone bersama Desa Cibenda dimulai | Project Manager dan DevOps Engineer untuk seluruh program: SIGAP, SID dan Cibenda Mart. Menyusun AWG Governance Standard. | ya |
| Semester genap 25/26 | DBS Foundation Coding Camp | Full-Stack Web Developer (JavaScript), Dicoding | |
| 1 Jul 2026 | Security Engineer untuk SIGAP | Mengamankan API, melakukan vulnerability assessment, menyiapkan CI dan deployment. Link: Lihat SIGAP di bagian Karya | ya |
| 2026 | Lobby Dashboard | Layar kiosk untuk kantor desa, masih pengembangan | |
| 31 Jan 2027 | Capstone selesai | Sertifikat ditandatangani Kepala Desa Cibenda | |

---

## 4. Karya

### SIGAP (proyek utama, dengan screenshot)
Security Engineer, Jul sampai Des 2026

Platform kesiapsiagaan bencana yang mengolah data resmi BMKG (gempa, potensi tsunami, cuaca) menjadi status yang mudah dipahami warga Desa Cibenda, dilengkapi peta evakuasi, kontak darurat, notifikasi web push, dan gateway untuk perangkat indikator IoT.

- Security engineer untuk sistem ini, sekaligus kontributor kode terbanyak
- Mengamankan API: autentikasi JWT dengan hak akses per peran, revokasi sesi, rate limiting per IP, CORS allowlist, dan header keamanan
- Melakukan vulnerability assessment terhadap aplikasi
- Pemeriksaan konfigurasi saat startup yang langsung berhenti bila ada masalah, tanpa membocorkan secret
- Menyiapkan CI dan deployment berbasis Docker

Teknologi: React, TypeScript, Express, Prisma, PostgreSQL, Docker, PWA
Link: [Repository](https://github.com/Vextronode/sigap_app), [Demo](https://sigap-app-iota.vercel.app)

### Lobby Dashboard
Developer, 2026, masih pengembangan

Layar kiosk untuk lobi kantor desa yang menyatukan data SIGAP, SID dan Cibenda Mart, dengan versi mobile yang dibuka lewat kode QR.

- Developer utama dashboard dan aggregator-nya
- Kontrak data antar-sistem yang bertipe dan divalidasi saat runtime
- Pengujian end-to-end terhadap tiruan ketiga sistem

Teknologi: React, TypeScript, Vite, Hono, Zod, Playwright
Repository internal

### AWG Governance Standard
Penyusun, 2026, internal

Standar kualitas, keamanan dan privasi yang berlaku untuk semua sistem dalam program capstone, dengan alat validasi untuk memeriksa kepatuhan tiap sistem.

- Menyusun standar beserta baseline keamanan, observability dan performa
- Membangun alat validasi yang dipakai tim tiap sistem

Dokumen internal

---

## 5. Keahlian

| Bidang | Keahlian |
|---|---|
| Bahasa pemrograman | C, JavaScript, TypeScript |
| Frontend | HTML, React, Tailwind CSS, Chart.js |
| Backend | Node.js, Express, Prisma, Firebase |
| Database | PostgreSQL, MySQL, MongoDB |
| Mobile | Android |
| Keamanan | OWASP Top 10, secure coding, vulnerability assessment, JWT dan RBAC |
| Jaringan | Switching, routing, wireless |
| Tools & DevOps | Linux, Bash, Git, GitHub Actions, Docker Compose, Caddy, Postman, Figma |

---

## 6. Kredensial

**Pendidikan:** Universitas Widyatama, Teknik Informatika, 2023 sampai 2027

| Sertifikat | Penerbit | Periode |
|---|---|---|
| Capstone Project: Project Manager dan DevOps Engineer; Security Engineer (SIGAP) | Desa Cibenda (mitra), divalidasi Biro Akademik Universitas Widyatama | 9 Feb 2026 sampai 31 Jan 2027 |
| DBS Foundation Coding Camp: Full-Stack Web Developer (JavaScript) | Dicoding | Semester genap 2025/2026 |
| CCNA: Switching, Routing, and Wireless Essentials | Cisco Networking Academy | [PLACEHOLDER: periode] |

---

## 7. Kontak

muhammadrivalmau@gmail.com

Link: GitHub, LinkedIn, Instagram
Tombol: **Kirim email**, **LinkedIn**

Footer: © 2026 Muhamad Rival Maulana
