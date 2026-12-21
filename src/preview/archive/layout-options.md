# Opsi layout (gaya landing page)

Status: **draf untuk dipilih**. Wireframe-nya ada di `layout-options.html` (buka di browser).

Arahan dari Anda: suka opsi C, ingin situs yang **tidak kaku** dan terasa seperti **branding / landing page**. Preview tahap ini fokus ke **layout**. Warna, font dan gaya UI ditentukan nanti, jadi wireframe sengaja dibuat abu-abu.

Kotak bergaris putus-putus adalah placeholder, bukan isi final. Teks miring ungu adalah catatan untuk Anda, bukan isi halaman.

---

## L1: Poster (pengembangan dari opsi C)

```
┌───────────────────────────────────────────┐
│ nav                                        │
│▓▓▓▓▓▓▓▓▓▓▓▓ PITA BRAND ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
│▓ MUHAMAD                                  ▓│
│▓ RIVAL MAULANA          (nama sangat besar)│
│▓ tagline, ringkasan          [Email][GH] ▓│
│━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━│
│ SIGAP (judul besar)  │ screenshot + isi    │  bab 1, paling besar
│━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━│
│ Lobby Dashboard      │ isi                 │  bab 2
│━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━│
│ AWG (lebih kecil)    │ isi                 │  bab 3
│━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━│
│ Pengalaman           │ Pendidikan + Sertif │
│ Skill (4 kolom)                            │
│▓▓▓▓▓▓▓ PITA PENUTUP: email besar ▓▓▓▓▓▓▓▓▓▓│
└───────────────────────────────────────────┘
```

- **Ciri khas:** pita brand di bagian paling atas dan paling bawah. Setiap proyek tampil sebagai "bab" dengan judul besar, dan ukuran judulnya mengikuti bobot proyek: SIGAP paling besar, AWG paling kecil.
- **Kesan:** berani dan personal. Paling dekat dengan opsi C yang Anda suka.
- **Butuh:** satu screenshot SIGAP dari demo live (perlu izin Anda).
- **Risiko:** kalau isi proyek sedikit, bab-babnya terasa kosong. Dengan 3 proyek sekarang masih aman.

## L2: Showcase

```
┌───────────────────────────────────────────┐
│ NAMA BESAR          │ ┌─────────────────┐  │
│ kalimat pembuka     │ │ screenshot SIGAP│  │
│ [Email][Lihat SIGAP]│ └─────────────────┘  │
│ ┌───────────────────────────────────────┐ │
│ │      screenshot SIGAP lebar           │ │
│ └───────────────────────────────────────┘ │
│ SIGAP judul         │ isi                  │
│ ┌──────────────┐  Lobby Dashboard          │
│ │ screenshot   │  isi                      │  gambar dan teks bergantian
│ └──────────────┘                           │
│ AWG isi          ┌──────────────┐          │
│                  │ diagram AWG  │          │
│ [Pengalaman][Pendidikan][Sertifikat]      │
│ Skill (2 kolom)                            │
│ email besar                [Email][LI]     │
└───────────────────────────────────────────┘
```

- **Ciri khas:** karya ditampilkan duluan, seperti landing page produk. Screenshot menjadi elemen utama.
- **Kesan:** paling mirip landing page. Pengunjung langsung melihat hasil kerja nyata.
- **Butuh:** 2 sampai 3 screenshot SIGAP, plus screenshot Lobby Dashboard (repo-nya privat, jadi perlu izin), dan diagram AWG yang saya gambar dari struktur aslinya (tiga lapis kontrol).
- **Risiko:** sangat bergantung pada kualitas screenshot. Tanpa gambar yang bagus, layout ini malah terasa kosong. Pola "gambar dan teks bergantian" juga umum, jadi identitasnya harus datang dari gaya visual.

## L3: Timeline story

```
┌───────────────────────────────────────────┐
│ "I build web apps for a village in        │
│  Pangandaran, and I make sure they stay   │  hero berupa kalimat
│  secure."                                  │
│ nama, posisi             [Email][Cerita]   │
│                                            │
│  2023        ○  Mulai kuliah Informatika   │
│  9 Feb 2026  ●  CAPSTONE DIMULAI (besar)   │
│  Genap 25/26 ○  DBS Coding Camp            │
│  1 Jul 2026  ●  SECURITY ENGINEER SIGAP    │
│              │  screenshot + link          │
│  2026        ○  Lobby Dashboard            │
│  31 Jan 2027 ○  Capstone selesai           │
│ Skill                  │ Kontak            │
└───────────────────────────────────────────┘
```

- **Ciri khas:** seluruh halaman bercerita mengikuti tanggal nyata. Hero-nya berupa kalimat pernyataan, bukan sekadar nama. Garis waktu di sini memang berurutan, jadi penandanya punya makna.
- **Kesan:** paling personal dan naratif.
- **Butuh:** Anda menulis atau menyetujui kalimat pembuka. Draf kalimatnya hanya contoh.
- **Risiko:** skill dan sertifikat yang tanggalnya tidak jelas sulit dimasukkan ke garis waktu (contohnya CCNA). Selain itu, pembaca yang ingin cepat mencari "dia bisa apa" harus scroll lebih jauh.

---

## Rekomendasi layout

**L1 sebagai dasar**, dengan dua pinjaman:
1. Dari **L2**: satu screenshot SIGAP yang nyata di bab SIGAP.
2. Dari **L3**: bagian Pengalaman ditampilkan sebagai garis waktu singkat (Feb 2026, Jul 2026, Jan 2027), karena periode Capstone memang berurutan.

Hasilnya tetap berani seperti C, tapi bisa dibuktikan dengan karya nyata.

---

## Pertimbangan gaya UI: neumorphism vs aurora gradient

Belum diterapkan di preview. Ini penilaian saya, dicek terhadap aturan antislop.

### Aurora gradient

Gradasi warna lembut dan kabur, seperti cahaya aurora.

- **Masalah umum:** aurora dengan warna biru-ungu-pink dan "bola cahaya" kabur adalah ciri paling umum situs buatan AI (antislop R-01).
- **Bisa dipakai dengan baik kalau:**
  1. Warnanya diturunkan dari palet brand Anda sendiri, bukan biru-ungu. Contohnya warna pita kuning dari opsi C dipadukan dengan satu warna hangat dan satu warna laut.
  2. Hanya dipakai di **pita brand** (hero dan penutup di L1), tidak di seluruh halaman.
  3. **Diam (statis).** Animasi yang berjalan lebih dari 5 detik wajib punya tombol pause (R-39), dan gerakan terus-menerus mengganggu pembaca.
  4. Kontras teks dicek di **bagian gradasi yang paling terang**, bukan di satu titik saja (R-25).
- **Penilaian:** **bisa dipakai**, dengan syarat di atas. Pita L1 memang tempat yang pas untuknya.

### Neumorphism

Elemen "timbul" dengan warna yang sama dengan latar, hanya dibedakan oleh bayangan terang dan gelap.

- **Masalah utama: aksesibilitas.**
  - Tombol dan batas elemen hampir tidak terlihat, karena warnanya sama dengan latar. Kontrasnya biasanya jauh di bawah syarat minimum 3:1 untuk komponen (WCAG 1.4.11).
  - Tombol sering terlihat seperti sedang nonaktif.
  - Status hover, tekan dan fokus sulit dibedakan.
  - Bayangan lembut di semua elemen membuat halaman terasa "mengambang" (R-12).
- **Penilaian:** **tidak saya sarankan** untuk situs ini. Kalaupun dipakai, paling jauh untuk satu kontrol kecil (misalnya tombol EN / ID), dan tetap diberi garis tepi yang jelas.

### Jangan digabung

Memakai aurora gradient dan neumorphism sekaligus termasuk "menumpuk tren" (salah satu pola yang ditandai antislop). Pilih salah satu.

**Rekomendasi gaya UI:** aurora gradient yang diam, hanya di pita brand, dengan warna turunan palet sendiri.

---

## Yang perlu Anda putuskan

1. **Layout:** L1, L2, L3, atau rekomendasi saya (L1 + screenshot dari L2 + garis waktu Pengalaman dari L3)?
2. **Gaya UI:** aurora gradient (dengan syarat di atas), neumorphism, atau belum diputuskan?
3. **Screenshot:** boleh saya ambil screenshot dari demo live SIGAP (`sigap-app-iota.vercel.app`)? Untuk Lobby Dashboard (repo privat), boleh ditampilkan?
