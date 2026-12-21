# Opsi gaya website

Status: **draf untuk dipilih**. Contoh visualnya ada di `style-options.html` (buka di browser). Ketiga opsi memakai potongan isi yang sama: header, hero, proyek SIGAP, dan sebagian skill.

Design Read: *halaman profil/CV pribadi untuk recruiter dan tech lead di bidang web development dan security, ditulis oleh mahasiswa yang sudah punya proyek dengan klien nyata.*

Pertanyaan yang ingin dijawab desainnya: **apa yang membuat situs ini milik Rival, bukan template CV biasa?** Ketiga opsi menjawabnya dari sumber yang berbeda.

---

## Opsi A: Evidence record (rekomendasi)

**Ide:** setiap klaim punya rujukan bernomor ke buktinya (repo, jumlah commit, sertifikat, demo), seperti catatan kaki di dokumen resmi. Ini mencerminkan pekerjaan Anda sendiri: di AWG Governance, setiap kontrol wajib punya `evidence`. Untuk pembaca dari bidang security, menunjukkan bukti lebih meyakinkan daripada sekadar klaim.

| Token | Nilai | Alasan |
|---|---|---|
| Paper | `#F6F7F5` | Putih keabuan yang sejuk, seperti kertas dokumen. Sengaja dibuat bukan krem |
| Ink | `#1A1F1C` | Teks utama (kontras 15,6:1) |
| Muted | `#4F5752` | Teks sekunder (6,9:1) |
| Rule | `#C9CFCB` | Garis pemisah antar-entri |
| Stamp blue | `#2443A0` | **Satu-satunya aksen**, hanya untuk nomor rujukan dan link bukti, seperti warna tinta stempel (8,2:1) |

- **Font:** Public Sans, satu keluarga untuk semuanya. Font ini dibuat untuk sistem desain pemerintah AS, jadi karakternya dokumen layanan publik. Cocok dengan pekerjaan Anda untuk pemerintah desa, dan sangat mudah dibaca.
- **Layout:** satu kolom, rata kiri. Judul bagian ada di kolom kiri, isinya di kanan. Tanggal rata kanan dengan angka yang lebarnya seragam.
- **Motif identitas:** blok "Evidence" bernomor di bawah setiap proyek dan peran.
- **Dial:** ENERGY 1 / RHYTHM 2 / MOTION 1 (tanpa animasi, hanya efek hover).
- **Kelebihan:** tenang, profesional, mudah di-scan, dan paling kuat untuk kredibilitas security.
- **Risiko:** bisa terasa terlalu kalem. Tanpa motif bukti tadi, gaya ini berubah menjadi template polos. Jadi motif bukti adalah bagian inti desainnya, bukan hiasan.

## Opsi B: Two tracks

**Ide:** Anda berada di antara dua bidang. Setiap proyek, peran dan skill diberi penanda **web**, **security**, atau **keduanya**. Dengan begitu, recruiter web dan recruiter security sama-sama langsung menemukan bagian yang relevan untuk mereka.

| Token | Nilai | Alasan |
|---|---|---|
| Background | `#FFFFFF` | Area konten bersih |
| Sidebar | `#EEF1F6` | Panel identitas yang tetap terlihat saat scroll |
| Ink | `#14213D` | Navy tua (16:1) |
| Muted | `#52607A` | Label (6,3:1) |
| Web teal | `#0F6E6A` | Penanda jalur web (6,1:1) |
| Security red | `#A3242B` | Penanda jalur security (7,4:1) |

- **Font:** Schibsted Grotesk. Grotesk yang padat dan tegas, tetap terbaca di ukuran kecil. Cocok untuk sidebar yang penuh informasi.
- **Layout:** sidebar kiri yang sticky (nama, kontak, bahasa) dan konten di kanan, seperti CV cetak dua kolom.
- **Motif identitas:** penanda dua kotak (kiri web, kanan security) yang selalu disertai label teks, jadi informasinya tidak bergantung pada warna saja.
- **Dial:** ENERGY 2 / RHYTHM 2 / MOTION 1.
- **Kelebihan:** paling fungsional untuk tujuan karier dua jalur Anda.
- **Risiko:** layout sidebar mirip banyak template CV, termasuk PDF LinkedIn. Penanda dua jalur juga perlu dijelaskan di legend.

## Opsi C: Field poster

**Ide:** paling berani dan personal. Ada pita kuning high-visibility, warna perlengkapan lapangan dan tanggap darurat, yang terhubung dengan pekerjaan SIGAP. Nama ditulis sangat besar dengan huruf lebar.

| Token | Nilai | Alasan |
|---|---|---|
| Band yellow | `#FFC21A` | Warna lapangan dan siaga. Hanya untuk hero (teks hitam di atasnya 13:1) |
| Ink | `#000000` | Hitam murni untuk kontras maksimal |
| Muted | `#4A4A4A` | Teks sekunder (8,9:1) |
| Background | `#FFFFFF` | Area konten |

- **Font:** Archivo dengan sumbu lebar huruf. Versi lebar dipakai untuk nama dan judul proyek, versi normal untuk isi. Satu keluarga font, dua karakter.
- **Layout:** asimetris. Hero memenuhi lebar layar, dan setiap proyek memakai judul besar di kiri dengan isi di kanan.
- **Motif identitas:** pita kuning dan judul berhuruf lebar.
- **Dial:** ENERGY 3 / RHYTHM 3 / MOTION 2 (satu animasi pita masuk saat halaman dibuka, mati jika pengguna mengaktifkan reduced motion).
- **Kelebihan:** paling mudah diingat.
- **Risiko:** identitas Anda bisa terkunci pada satu proyek (bencana/SIGAP). Gaya ini bisa terasa "gimmick" seperti panel HTTP sebelumnya, dan kurang formal untuk recruiter yang konservatif.

---

## Pemeriksaan terhadap pola desain AI yang umum

Setiap opsi saya cek terhadap pola desain AI yang sering muncul:

| Pola umum | A | B | C |
|---|---|---|---|
| Latar krem + serif + aksen terakota | Dihindari (paper keabuan, sans) | Dihindari | Dihindari |
| Latar gelap + satu aksen neon | Tidak | Tidak | Tidak (latar terang, kuning hanya di hero) |
| Kartu-kartu seragam dengan shadow | Tidak, entri berupa teks | Tidak | Tidak |
| Label huruf kapital berjarak lebar, monospace untuk metadata, panah di setiap link | Tidak dipakai | Tidak dipakai | Tidak dipakai |
| Penomoran dekoratif | Nomor hanya untuk rujukan bukti (memang berurutan) | Tidak | Tidak |

**Yang saya ubah dari rancangan awal (`layout.md`):** di sana saya mengusulkan monospace untuk metadata (tanggal, peran, tag). Itu termasuk pola AI yang umum, jadi saya batalkan. Begitu juga pemisah titik tengah (`A · B · C`) di draf konten. Saat implementasi, keduanya akan diganti koma atau baris terpisah.

## Catatan teknis

- Contoh visual memuat font dari Google Fonts, hanya untuk preview. Situs aslinya akan memakai font yang di-host sendiri lewat paket fontsource, sama seperti sekarang.
- Semua pasangan warna di atas sudah dicek dengan skrip kontras antislop dan lolos WCAG AA.
- Opsi mana pun yang dipilih, saya tuliskan menjadi `DESIGN.md` di root repo sebagai acuan desain yang tetap.

## Pilihan

Pilih **A**, **B**, atau **C**. Boleh juga kombinasi, misalnya "A dengan penanda dua jalur dari B". Rekomendasi saya **A + penanda dua jalur dari B**: tenang dan kredibel, tapi tetap menunjukkan dua arah karier Anda. Kalau dipilih, penandanya cukup berupa teks kecil ("Web", "Security"), tanpa warna tambahan, supaya aksen tetap satu.
