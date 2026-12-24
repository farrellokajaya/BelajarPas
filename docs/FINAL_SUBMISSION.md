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

## 3B. Rencana landing page

[Rancangan halaman](PRD.md#rencana-landing-page) mencakup judul, masalah, manfaat, cara kerja, tombol, alur pengunjung dan tampilan HP. [Implementasi halaman](../public/index.html) membuka soal pertama saat pengunjung memilih **Mulai kuis**. Bukti untuk penilaian menggunakan tangkapan layar dan kode sumber.
