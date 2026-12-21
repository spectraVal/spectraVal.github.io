# Struktur halaman (revisi)

Status: **disetujui** (21 Des 2026). Wireframe-nya ada di `structure.html`. Dokumen ini menggantikan urutan bagian di `archive/layout.md` (bagian 1) dan opsi L1 sampai L3 di `archive/layout-options.md`.

## Masalah di struktur sebelumnya

Dari nama, halaman langsung lompat ke proyek. Pembaca belum tahu siapa Anda, fokus Anda di bidang apa, dan kenapa proyek itu penting, tapi sudah disodori "SIGAP". Tidak ada jembatan di antaranya.

## Prinsip baru: ikuti pertanyaan pembaca

Setiap bagian menjawab satu pertanyaan, sesuai urutan pertanyaan yang muncul di kepala pembaca:

```mermaid
flowchart TD
    Q1["Siapa ini?"] --> S1["1. Hero<br/>kalimat pernyataan + nama"]
    S1 --> Q2["Dia fokus di bidang apa?"]
    Q2 --> S2["2. About<br/>2 jalur: web development dan security"]
    S2 --> Q3["Bagaimana dia sampai ke sini?"]
    Q3 --> S3["3. Story<br/>timeline (dipertahankan dari L3)"]
    S3 --> Q4["Mana bukti kerjanya?"]
    Q4 --> S4["4. Work<br/>detail proyek"]
    S4 --> Q5["Dia bisa pakai apa saja?"]
    Q5 --> S5["5. Skills"]
    S5 --> Q6["Ada yang bisa diverifikasi?"]
    Q6 --> S6["6. Credentials<br/>pendidikan dan sertifikat"]
    S6 --> Q7["Bagaimana menghubunginya?"]
    Q7 --> S7["7. Contact"]
```

| # | Bagian | Pertanyaan pembaca | Isi |
|---|---|---|---|
| 1 | **Hero** | Siapa ini? | Kalimat pernyataan dari L3 (dipertahankan), nama, posisi, tombol Email |
| 2 | **About** (baru) | Fokusnya di mana? | 2 sampai 3 kalimat tentang Anda, lalu **dua jalur**: Web development dan Security. Tiap jalur berisi apa yang Anda kerjakan dan link ke proyek yang menjadi buktinya |
| 3 | **Story** | Bagaimana sampai ke sini? | Timeline L3, tampilan dan kata-katanya dipertahankan |
| 4 | **Work** | Mana buktinya? | SIGAP sebagai proyek utama (besar, dengan screenshot), lalu Lobby Dashboard dan AWG berdampingan dengan ukuran lebih kecil |
| 5 | **Skills** | Bisa pakai apa? | 8 kategori |
| 6 | **Credentials** | Bisa diverifikasi? | Pendidikan dan 3 sertifikat |
| 7 | **Contact** | Cara menghubungi? | Email besar dan link. Pita aurora penutup |

Navigasi menjadi: **About, Story, Work, Skills, Contact**, ditambah EN / ID. Setiap item punya bagian tujuan yang nyata.

## Kenapa About ditaruh sebelum Story

Bagian About menjadi jembatan yang hilang tadi. Setelah membacanya, pembaca sudah tahu bahwa Anda (1) membangun aplikasi web dan (2) mengamankannya, dan semuanya dikerjakan untuk klien nyata. Karena itu, nama SIGAP di timeline dan di bagian Work sudah punya konteks saat muncul.

## Draf isi About (EN)

> I study Informatics Engineering at Universitas Widyatama. Most of what I know comes from building for a real client: Desa Cibenda, a village in Pangandaran, where my capstone team is digitizing village services.
>
> **Web development**
> I build full-stack web apps with React, Node.js and PostgreSQL, and ship them with CI and Docker.
> See: SIGAP, Lobby Dashboard
>
> **Security**
> I secure what I build: authentication and access control, vulnerability assessment, and security standards a whole team can follow.
> See: SIGAP, AWG Governance Standard

Versi Indonesia saya buat setelah struktur ini disetujui, bersamaan dengan pembaruan `content-en.md` dan `content-id.md`.

## Satu perubahan kecil di timeline

**Disetujui.** Kata-kata dan tampilan timeline tetap. Yang berubah hanya **screenshot SIGAP**: dipindah dari timeline ke bagian Work, lalu di timeline diganti link "See SIGAP in Work". Tujuannya supaya screenshot yang sama tidak muncul dua kali.

## Gaya UI: aurora gradient (sudah diputuskan, dengan syarat)

Lokasi aurora di struktur ini:
- **Latar hero** (kalimat pernyataan)
- **Pita penutup** di bagian Contact

Bagian lain tetap berlatar polos, supaya aurora menjadi pembuka dan penutup halaman. Syaratnya tetap sama seperti di `archive/layout-options.md`: warna dari palet sendiri (bukan biru-ungu), diam tanpa animasi, dan kontras dicek di bagian paling terang.
