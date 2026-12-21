# Preview: struktur dan layout

Status: **draf untuk ditinjau**. Belum ada kode yang diubah.

File di folder ini:
- `layout.md`: struktur halaman, alur bahasa, wireframe, arah desain (file ini)
- `content-en.md`: isi lengkap versi Inggris (default, `/`)
- `content-id.md`: isi lengkap versi Indonesia (`/?lang=id`)

Tanda `TODO(Rival)` berarti data yang perlu Anda isi atau pastikan. Bagian yang belum terisi akan disembunyikan, bukan dikarang.

---

## 1. Urutan bagian

> **Diganti.** Urutan di bawah sudah tidak berlaku. Struktur terbaru ada di `structure.md`.

```mermaid
flowchart TD
    H["Header<br/>nama · navigasi · EN | ID"] --> A
    A["1. About / hero<br/>nama, tagline, ringkasan, fakta, tombol kontak"] --> P
    P["2. Featured projects<br/>SIGAP · Lobby Dashboard · AWG Governance"] --> E
    E["3. Education<br/>Universitas Widyatama"] --> X
    X["4. Experience<br/>Capstone Project, Widyatama × Desa Cibenda"] --> S
    S["5. Skills<br/>8 kategori"] --> C
    C["6. Certifications<br/>Capstone · Dicoding · Cisco NetAcad"] --> O
    O["7. Organizations<br/>(disembunyikan, belum ada data)"] --> K
    K["8. Contact"] --> F["Footer"]

    style O stroke-dasharray: 5 5
```

Alasan urutan: pembaca melihat **bukti** (proyek) sebelum **klaim** (daftar skill). Karena Anda masih kuliah, Pendidikan ditaruh sebelum Pengalaman.

## 2. Alur bahasa (opsi B)

```mermaid
flowchart TD
    V[Pengunjung membuka situs] --> Q{"URL berisi ?lang=..."}
    Q -- "?lang=id" --> ID[Tampil Indonesia]
    Q -- "?lang=en" --> EN[Tampil Inggris]
    Q -- tidak ada --> LS{"Pilihan tersimpan<br/>di browser?"}
    LS -- "id" --> ID
    LS -- "en / kosong" --> EN
    T["Klik tombol EN | ID"] --> U["Ganti bahasa, update URL,<br/>simpan pilihan, ubah &lt;html lang&gt;"]
```

- Tidak ada deteksi bahasa browser otomatis. Default tetap Inggris, sesuai keputusan.
- Struktur data:

```mermaid
flowchart LR
    shared["shared.js<br/>email, link, nama teknologi,<br/>tanggal, URL repo"] --> App
    en["en.js<br/>semua teks Inggris"] --> App
    id["id.js<br/>semua teks Indonesia"] --> App
```

## 3. Wireframe desktop

```
┌──────────────────────────────────────────────────────────────────┐
│ Muhamad Rival Maulana      Projects  Education  Experience  ...  EN | ID │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Muhamad Rival Maulana                                           │
│  Web Developer · Application & Network Security                 │
│                                                                  │
│  Ringkasan 2–3 kalimat .................................         │
│  .......................................................         │
│                                                                  │
│  Bandung, West Java   Informatics Eng., Widyatama ’27            │
│  [ Email ]  [ GitHub ]  [ LinkedIn ]                             │
│                                                                  │
├─ FEATURED PROJECTS ──────────────────────────────────────────────┤
│                                                                  │
│  SIGAP                                         Jul–Dec 2026     │
│  Security Engineer · Capstone                                    │
│  Masalah → apa yang dikerjakan (3–4 poin)                        │
│  React · TypeScript · Express · PostgreSQL · Docker              │
│  Repository ↗   Live demo ↗                                      │
│  ──────────────────────────────────────────────                  │
│  Lobby Dashboard                               2026              │
│  ...                                                             │
│  ──────────────────────────────────────────────                  │
│  AWG Governance Standard                       2026              │
│  ...  (internal, tanpa link)                                     │
│                                                                  │
├─ EDUCATION ──────────────────────────────────────────────────────┤
│  Universitas Widyatama                         2023 – 2027       │
│  Informatics Engineering                                         │
├─ EXPERIENCE ─────────────────────────────────────────────────────┤
│  Capstone Project · Widyatama × Desa Cibenda   Feb 2026–Jan 2027 │
│   ├ Project Manager & DevOps Engineer          seluruh program   │
│   └ Security Engineer, SIGAP                   Jul–Dec 2026      │
├─ SKILLS ─────────────────────────────────────────────────────────┤
│  Languages        C, JavaScript, TypeScript                     │
│  Frontend         ...                                            │
│  ...                                                             │
├─ CERTIFICATIONS ─────────────────────────────────────────────────┤
│  Capstone Project certificate         9 Feb 2026 – 31 Jan 2027   │
│  DBS Foundation Coding Camp (Dicoding)  Even sem. 25/26          │
│  CCNA: SRWE (Cisco NetAcad)             TODO periode             │
├─ CONTACT ────────────────────────────────────────────────────────┤
│  muhammadrivalmau@gmail.com                                      │
│  GitHub · LinkedIn · Instagram                                   │
└──────────────────────────────────────────────────────────────────┘
```

Judul bagian ditaruh di kolom kiri dan isinya di kanan, seperti CV dua kolom. Di layar lebar, judul bagian tetap terlihat saat halaman di-scroll.

## 4. Wireframe mobile

```
┌────────────────────────┐
│ Rival Maulana   EN|ID ☰│
├────────────────────────┤
│ Muhamad Rival          │
│ Maulana                │
│ Web Developer ·        │
│ App & Network Security │
│ Ringkasan ...          │
│ Bandung · Widyatama ’27│
│ [Email] [GitHub] [in]  │
├────────────────────────┤
│ FEATURED PROJECTS      │
│ SIGAP     Jul–Dec 2026 │
│ ...                    │
├────────────────────────┤
│ EDUCATION ...          │
└────────────────────────┘
```

Semua bagian ditumpuk dalam satu kolom. Tanggal pindah ke bawah judul kalau tidak muat. Tombol dan link berukuran minimal 44px supaya mudah disentuh.

## 5. Arah desain (desain baru total)

| Aspek | Usulan |
|---|---|
| Kesan | Dokumen teknis yang rapi: seperti CV yang dibaca di layar, bukan landing page |
| Warna | Latar terang netral, teks hampir hitam, **satu** warna aksen untuk link dan penanda |
| Tipografi | Satu font sans untuk judul dan isi. Font monospace hanya untuk metadata (tanggal, peran, tag teknologi), sebagai sentuhan teknis yang tetap fungsional |
| Proyek | Studi kasus ringkas berupa teks dengan garis pemisah, bukan kartu dengan ikon |
| Animasi | Tidak ada, atau hanya transisi hover. Menghormati pengaturan `prefers-reduced-motion` |
| Dihapus | Panel "HTTP response" dan klaim header CSP palsu |
| Aksesibilitas | Kontras WCAG AA, fokus keyboard terlihat, struktur heading yang benar, `lang` sesuai bahasa |

Warna dan font final saya tentukan saat implementasi, lalu Anda tinjau lewat screenshot sebelum ada commit.

## 6. Kategori skill

```mermaid
mindmap
  root((Skills))
    Languages
      C
      JavaScript
      TypeScript
    Frontend
      HTML
      React
      Tailwind CSS
      Chart.js
    Backend
      Node.js
      Express
      Prisma
      Firebase
    Databases
      PostgreSQL
      MySQL
      MongoDB
    Mobile
      Android
    Security
      OWASP Top 10
      Secure coding
      Vulnerability assessment
      JWT and RBAC
    Networking
      Switching and routing
      Wireless
    Tools and DevOps
      Linux and Bash
      Git and GitHub Actions
      Docker Compose
      Caddy
      Postman
      Figma
```

Item baru yang saya ambil dari repo Capstone (Prisma, JWT/RBAC, GitHub Actions, Docker Compose, Caddy) dan isi kategori Networking perlu Anda pastikan. Lihat daftar TODO di bawah.

## 7. Keputusan TODO (sudah dijawab)

| # | Pertanyaan | Keputusan |
|---|---|---|
| 1 | Status kerja yang dicari | Tidak ditampilkan |
| 2 | Program Dicoding | DBS Foundation Coding Camp: Full-Stack Web Developer (JavaScript), semester genap 2025/2026 |
| 3 | Kursus Cisco | CCNA: Switching, Routing, and Wireless Essentials. **Periode masih TODO** |
| 4 | Tanggal sertifikat | Ditulis sebagai periode, bukan tanggal terbit. Capstone: 9 Feb 2026 – 31 Jan 2027 |
| 5 | Dua periode Capstone lainnya | Project Manager & DevOps Engineer |
| 6 | Hardening SIGAP | Benar, dikerjakan Rival |
| 7 | Vulnerability assessment SIGAP | Benar, ditambahkan sebagai poin |
| 8 | Status Lobby Dashboard | Masih pengembangan |
| 9 | Kategori Networking | Ditampilkan seperti usulan |
| 10 | Instagram | Ditampilkan |
