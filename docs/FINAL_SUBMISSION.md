# BelajarPas — Panduan penilaian

Siswa SMA dan mahasiswa dapat mencoba satu cara mengulang materi setelah menjawab delapan soal. Saran diambil dari jawaban sesi tersebut dan dapat berubah saat pengguna mengubah pilihannya.

## 3A. Aplikasi kuis

| Pilih satu jawaban | Lengkapi formulir contoh | Coba aktivitas belajar |
|---|---|---|
| ![Soal tentang proses hujan](screenshots/quiz.png) | ![Nama dan email contoh](screenshots/contact-form.png) | ![Hasil Visual dan latihan menggambar](screenshots/result.png) |

Ketiga layar berasal dari sesi yang sama. Pada urutan **K V A A V K A V**, Visual (V) dan Auditori (A) masing-masing mendapat tiga poin. Kinestetik (K) mendapat dua poin. Visual menang karena muncul lebih dulu di antara kedua kategori yang seri, yaitu pada soal kedua.

Pengguna dapat meninjau jawaban dan mengirim ulang formulir. Setiap soal hanya menyumbang satu poin berdasarkan pilihan terakhir. Aplikasi mengosongkan nama dan email contoh setelah validasi dan hanya menggunakan jawaban kuis untuk menghitung hasil.

- [Cara menjalankan aplikasi](../README.md#getting-started)
- [Tahapan pengembangan, pembagian kerja dengan Codex, dan contoh instruksi](DEVELOPMENT_LOG.md)
- [Bukti pengujian dan batas performa](QA_REPORT.md)

### Alat yang digunakan

| Kegiatan | Alat dan kegunaan |
|---|---|
| Pengembangan | HTML, CSS dan JavaScript untuk aplikasi. Codex membantu implementasi, pengujian dan dokumentasi. Git dan GitHub mencatat revisi, issue dan peninjauan PR. |
| Menjalankan dan menguji | Node.js, npm dan http-server untuk server lokal, tes dan laporan cakupan LCOV. Playwright menjalankan Chrome, Edge dan Firefox. |
| Pemeriksaan kualitas | SonarScanner mengirim hasil analisis dan cakupan ke SonarQube lokal. Chrome Element Timing mengukur waktu tampil kategori dan tips. |

## 3B. Rencana landing page

[Rancangan halaman](PRD.md#rencana-landing-page) mencakup judul, masalah, manfaat, cara kerja, tombol, alur pengunjung dan tampilan HP. [Implementasi halaman](../public/index.html) membuka soal pertama saat pengunjung memilih **Mulai kuis**. Bukti untuk penilaian menggunakan tangkapan layar dan kode sumber.

## 3B+ · Demo publik

[Buka BelajarPas di Vercel](https://farrellokajaya-belajarpas.vercel.app/). Pilih **Mulai kuis**, jawab delapan soal, lalu masukkan `Demo` dan `demo@example.com`. Pilih **Lihat hasil** untuk membaca tips. [Hasil pengujian publik](QA_REPORT.md#verifikasi-vercel) mencakup ketiga kategori.

## Verifikasi bukti

Pemeriksaan pada 25 Desember 2026 mengacu pada [kriteria penerimaan](GENERAL_REQUIREMENT_SHEET.md#kriteria-penerimaan).

| Kriteria | Hasil pemeriksaan |
|---|---|
| AC-04 · Lengkap | Ketiga gambar dapat dibuka dan memperlihatkan soal, formulir dengan data fiktif, serta hasil Visual beserta tips. [Catatan pengembangan](DEVELOPMENT_LOG.md) memuat tahapan dan parafrasa instruksi utama. Daftar alat tersedia di atas. |
| AC-05 · Lengkap | Ketujuh unsur rencana 3B tersedia di PRD. Isi beranda sesuai dengan rencana. Pada lebar 360 dan 1280 px, tombol Mulai kuis membuka soal pertama. |

**Status serah terima per 25 Desember 2026.** Bukti 3A, 3B dan 3B+ tersedia. [Ringkasan QA](QA_REPORT.md#ringkasan-eksekutif) mencatat dua percobaan instan yang melewati target di Vercel. Keputusan penerimaan akhir belum tercatat.
