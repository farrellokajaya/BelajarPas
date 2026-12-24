# BelajarPas · Buku Ceria

**Desain terpilih — A · Versi 1.1 · 25 Desember 2026**

BelajarPas mengajak siswa SMA dan mahasiswa mencoba satu cara belajar setelah menjawab delapan pertanyaan. Maskot buku menyambut pengguna di beranda. Saat kuis dimulai, pertanyaan dan pilihan jawaban menjadi pusat perhatian.

## Identitas visual

Gunakan latar krem, judul tebal, dan satu tombol utama ungu per layar. Letakkan simbol ✳ ungu di kiri nama **BelajarPas**. Beri garis bergelombang koral di bawah kata *pas* pada judul beranda dan nama kategori pada hasil.

| Warna | Nilai | Penggunaan |
| --- | --- | --- |
| Krem | `#FFF9EB` | Latar halaman dan permukaan kontrol |
| Ungu tinta | `#231D36` | Teks, garis tepi, bayangan tombol dan indikator fokus |
| Ungu utama | `#6643D8` | Tombol, kata penting, progres dan pilihan aktif |
| Putih | `#FFFFFF` | Teks tombol utama |
| Koral | `#FF956C` | Garis bergelombang dekoratif |
| Lavender dan ungu tua | `#B19AFF`, `#6045CC` | Sampul dan punggung buku |
| Kuning dan jingga | `#FFCF54`, `#FF785C` | Lingkaran di belakang buku, sepatu dan pembatas buku |

Kontras teks tinta di atas krem adalah **15,38:1**, ungu utama di atas krem **5,95:1**, dan putih di atas ungu utama **6,25:1**. Gunakan koral dan kuning hanya untuk dekorasi.

**Maskot.** Gunakan ilustrasi SVG buku tersenyum dengan kedua tangan terangkat, sampul miring 9° ke kiri, tiga kilau dan bayangan oval. Pertahankan proporsi bidang 500 × 460. Sembunyikan ilustrasi dekoratif dari pembaca layar dengan `aria-hidden="true"`.

## Tipografi

| Elemen | Jenis dan bobot huruf | Ukuran |
| --- | --- | --- |
| Nama produk | Segoe UI 800 | 25 px, simbol 36 px |
| Judul beranda dan kategori hasil | Arial Black 900, cadangan Arial | HP `clamp(40px, 11.7vw, 68px)`, desktop `clamp(50px, 6.3vw, 102px)` |
| Pertanyaan dan judul formulir | Arial Black 900, cadangan Arial | `clamp(28px, 3vw, 54px)` |
| Isi | Segoe UI 400 | HP 16 px, desktop 17–22 px, tinggi baris 1,6 |
| Penanda tahap | Segoe UI 700, huruf kapital | HP 11 px, desktop 12 px, jarak huruf 1–2 px |
| Tombol utama | Segoe UI 700 | 17 px |

Gunakan `sans-serif` sebagai cadangan terakhir. Batasi paragraf hingga 46 karakter tipografis (`46ch`) per baris. Biarkan judul panjang seperti **Kinestetik** menyesuaikan lebar layar tanpa terpotong.

## Tata letak responsif

| Bagian | HP dan tablet hingga 800 px | Desktop di atas 800 px |
| --- | --- | --- |
| Area konten | Satu kolom, ruang tepi 6vw | Lebar maksimum 1280 px, ruang tepi 7vw |
| Susunan | Merek, maskot beranda, konten, tombol, bagian bawah | Merek di atas, konten kiri dan maskot kanan dengan rasio 1,05 : 1 |
| Jarak | 16 px antarkelompok, 24 px atas dan bawah | 4vw antarkolom, 42 px atas dan bawah |
| Maskot | Tinggi 142–230 px di beranda saja | Tinggi maksimum 58vh |
| Tombol utama | Selebar area konten | Mengikuti lebar teks dan ikon |

Bagian bawah menampilkan **01 Visual · 02 Auditori · 03 Kinestetik** dengan garis pemisah tipis. Label ini mengenalkan tiga kemungkinan hasil. Urutannya tidak menentukan skor.

## Empat layar

### 1. Beranda

| Elemen | Teks |
| --- | --- |
| Penanda | Kuis gaya belajar / 8 soal |
| Judul | Belajar lebih **pas** buatmu. |
| Pengantar | Baca berulang kali, tapi materi belum melekat? Kenali kebiasaanmu dan temukan satu tips untuk sesi belajar berikutnya. |
| Tombol | Mulai kuis ↗ |
| Petunjuk | Jawab 8 soal, isi nama dan email contoh, lalu lihat hasilmu. |

Tombol membuka soal pertama. Sesuai [rencana 3B](PRD.md#rencana-landing-page), [beranda publik](https://farrellokajaya-belajarpas.vercel.app/) dan kuis memakai satu alamat.

### 2. Pertanyaan

Tampilkan satu soal per layar. Penanda **Soal 01 dari 08** dan bilah progres setinggi 8 px menunjukkan posisi saat ini. Gunakan satu `fieldset` dengan pertanyaan sebagai `legend` dan tiga pilihan radio tanpa pilihan awal.

> **Saat belajar tentang hujan, apa yang ingin kamu lakukan?**
>
> ○ Mengamati diagram siklus air  
> ○ Mendengarkan penjelasan  
> ○ Mencoba simulasi penguapan

Tombol **Lanjut** berpindah ke soal berikutnya. Mulai soal kedua, sediakan **Kembali** sebagai tindakan sekunder untuk memperbaiki jawaban. Pertahankan pilihan sebelumnya. Pada soal kedelapan, gunakan **Lanjut ke formulir** dan periksa seluruh jawaban.

### 3. Formulir

Tampilkan **Satu langkah lagi.** setelah semua jawaban lengkap. Letakkan pesan “Gunakan nama dan email contoh. Isian tidak disimpan.” sebelum kolom **Nama** dan **Email**. Gunakan label yang selalu terlihat dan kolom kosong yang dapat diedit.

Tombol **Lihat hasil** membuka hasil setelah kedua isian valid. Bersihkan isian setelah berhasil. Nama dan email tidak muncul di layar hasil.

### 4. Hasil

Tampilkan satu nama kategori dalam huruf besar sebagai judul, satu kalimat tentang kecenderungan pengguna, dan kotak tips **Coba hari ini**. Gunakan bahasa yang memberi ruang untuk mencoba cara belajar lain.

| Hasil | Contoh tips |
| --- | --- |
| Visual | Gambar siklus air dari ingatan. Hubungkan tiap tahap dengan panah, lalu cocokkan dengan catatanmu. |
| Auditori | Jelaskan proses hujan dengan suara keras. Buka catatan untuk memeriksa tahap yang terlewat. |
| Kinestetik | Tulis tiap tahap siklus air di kartu terpisah. Acak kartunya, lalu susun kembali sesuai urutannya. |

**Ke beranda** mengakhiri sesi dan mengosongkan jawaban. Jika kuis berdiri sendiri, gunakan **Ulangi kuis** untuk kembali ke soal pertama.

**Keputusan skor yang disetujui.** Setiap jawaban bernilai satu poin. Jika skor tertinggi seri, pilih kategori di antara pemenang seri yang muncul paling awal menurut urutan soal 1–8. Mengedit jawaban tidak mengubah urutan soal. Lihat [contoh perhitungan](TECHNICAL_REQUIREMENT_SHEET.md#aturan-skor).

## Komponen dan umpan balik

| Komponen | Tampilan dan perilaku |
| --- | --- |
| Tombol utama | Sudut 18 px, garis tinta 2 px, bayangan padat 4 px ke kanan dan 5 px ke bawah. Tinggi target minimal 44 px. Saat penunjuk berada di atasnya, naik 2 px. |
| Pilihan jawaban | Seluruh baris dapat ditekan. Radio 18 px, jarak ke teks 12 px, sudut 14 px, jarak antarbaris 10 px. Pilihan aktif memiliki titik radio dan garis ungu tambahan 2 px di sisi dalam. |
| Kolom dan kotak tips | Garis tinta 1 px, sudut 14 px, ruang dalam 13 px vertikal dan 16 px horizontal. |
| Fokus keyboard | Garis luar 3 px dengan jarak 4 px. Saat layar berganti, pindahkan fokus ke judul atau pertanyaan baru. Hanya layar aktif yang dapat menerima fokus. |
| Kesalahan | Tampilkan pesan di dekat kontrol, hubungkan melalui `aria-describedby`, lalu fokuskan kontrol pertama yang perlu diperbaiki. Pertahankan jawaban lain. |

Gunakan pesan yang menyebut tindakan perbaikan, misalnya “Pilih satu jawaban untuk melanjutkan”, “Isi nama contoh”, atau “Gunakan format email seperti dara@example.com”.

## Pemeriksaan sebelum serah terima

Daftar ini mengacu pada [QA 24 Desember](QA_REPORT.md#hasil-verifikasi) dan [uji keyboard serta tampilan 25 Desember](QA_REPORT.md#pemeriksaan-lanjutan-25-desember-2026). Kontrol pemilih tema, menu layar, dan catatan prototipe hanya digunakan saat meninjau desain.

- [x] Pada lebar 360 dan 1280 px, periksa keempat layar tanpa gulir horizontal, termasuk judul Kinestetik dan teks kesalahan.
- [x] Gunakan Tab, tombol panah, Spasi, dan Enter untuk menyelesaikan kuis tanpa tetikus. Periksa indikator fokus di setiap tahap.
- [x] Coba melewati soal kosong, kembali untuk mengubah jawaban, lalu pastikan hanya pilihan terakhir yang dihitung.
- [x] Pastikan hasil tersembunyi jika nama hanya berisi spasi atau email tidak valid.
- [x] Periksa ketiga kategori, kecocokan tips, dan kasus skor seri berdasarkan [kriteria penerimaan](GENERAL_REQUIREMENT_SHEET.md#kriteria-penerimaan).
