# Cara saya membangun BelajarPas

Salah satu pertanyaan yang saya gunakan untuk menilai hasil kuis adalah apakah tips yang muncul masih sesuai setelah siswa mengubah jawabannya. Di BelajarPas, isi soal, perhitungan skor, dan saran belajar berada di modul terpisah. Dengan susunan ini, aturan skor bisa diuji tanpa membuka halaman kuis.

## Dari rancangan ke pengujian

| Tahap | Keputusan dan cara memeriksanya | Bukti |
|---|---|---|
| Kebutuhan dan desain | Petakan persyaratan ke alur kuis. Tetapkan satu poin per jawaban dan contoh seri sebelum membuat fungsi skor. | [PR #2](https://github.com/farrellokajaya/farrellokajaya-belajarpas/pull/2) |
| Lingkungan | Gunakan HTML, CSS dan JavaScript dengan server statis lokal. Jalankan tes Node.js dan kirim laporan LCOV ke SonarQube lokal. | [PR #4](https://github.com/farrellokajaya/farrellokajaya-belajarpas/pull/4), [PR #6](https://github.com/farrellokajaya/farrellokajaya-belajarpas/pull/6) |
| Beranda dan soal | Sediakan satu tombol utama. Uji tombol kembali, pilihan kosong dan perubahan jawaban pada delapan soal. | [PR #8](https://github.com/farrellokajaya/farrellokajaya-belajarpas/pull/8), [PR #10](https://github.com/farrellokajaya/farrellokajaya-belajarpas/pull/10) |
| Formulir | Minta data contoh sesudah kuis. Pastikan kesalahan dapat diperbaiki tanpa kehilangan jawaban dan tanpa mengirim data keluar. | [PR #12](https://github.com/farrellokajaya/farrellokajaya-belajarpas/pull/12) |
| Penilaian dan hasil | Hitung ulang dari pilihan terakhir berdasarkan urutan soal. Cocokkan hasil dengan satu aktivitas dari katalog lokal. | [PR #14](https://github.com/farrellokajaya/farrellokajaya-belajarpas/pull/14), [PR #16](https://github.com/farrellokajaya/farrellokajaya-belajarpas/pull/16) |
| Verifikasi | Periksa tiga hasil pada lima ukuran layar di tiga browser. Catat juga dua percobaan input instan yang melampaui 200 ms. | [PR #18](https://github.com/farrellokajaya/farrellokajaya-belajarpas/pull/18), [laporan QA](QA_REPORT.md) |

Setelah saya menerbitkan demo di Vercel, Codex menguji URL publik dan mencatat [hasil pengukuran](QA_REPORT.md#verifikasi-vercel) untuk [issue dokumentasi #19](https://github.com/farrellokajaya/farrellokajaya-belajarpas/issues/19).

## Pembagian kerja dengan AI

Saya menentukan lingkup tiap tahap dan meninjau perubahan sebelum publikasi. Berikut contoh pekerjaan yang saya lakukan sendiri dan perubahan yang dikerjakan Codex atas permintaan saya.

| Tahap | Yang saya kerjakan | Yang dikerjakan Codex |
|---|---|---|
| Formulir ([#11](https://github.com/farrellokajaya/farrellokajaya-belajarpas/issues/11)) | Saya menyunting deskripsi issue di GitHub agar cakupan, kriteria penerimaan, dan target pengujian mengikuti format tugas sebelumnya. Saya juga menjalankan SonarScanner dan melaporkan kendala autentikasi. | Codex membuat issue dan branch awal, lalu menambahkan formulir, validasi, pengelolaan fokus, dan tes. Codex juga menyiapkan skrip lokal untuk konfigurasi token. |
| Skor dan hasil ([#13](https://github.com/farrellokajaya/farrellokajaya-belajarpas/issues/13), [#15](https://github.com/farrellokajaya/farrellokajaya-belajarpas/issues/15)) | Saya membuat issue dan branch untuk kedua fitur, memisahkan pekerjaan perhitungan dari tampilan hasil, dan memeriksa kesesuaian lampiran dengan format PR. | Codex menulis modul perhitungan skor, katalog rekomendasi, dan tampilan hasil. Codex menguji kondisi seri, memperbaiki temuan SonarQube, lalu mengirim perubahan ke branch masing-masing. |
| Pengujian akhir ([#17](https://github.com/farrellokajaya/farrellokajaya-belajarpas/issues/17)) | Saya menemukan bahwa draf PR belum menyertakan log pengujian. Saya meminta agar bukti tersebut ditambahkan, menyediakan tangkapan layar SonarQube, lalu meminta penggabungan PR. | Codex menjalankan pengujian lintas browser, menambah tes regresi, mencatat penyimpangan waktu tampil, dan melengkapi bukti. Codex membuka [PR #18](https://github.com/farrellokajaya/farrellokajaya-belajarpas/pull/18) dan melakukan squash merge setelah saya menyetujuinya. |

## Instruksi utama untuk Codex

Berikut ringkasan instruksi yang saya berikan melalui percakapan dan kriteria issue, dalam bentuk parafrasa.

- Susun deskripsi issue mengikuti format proyek. Pisahkan tujuan, batas pekerjaan, dan kriteria yang bisa diuji.
- Kerjakan formulir contoh dan validasinya, pertahankan jawaban saat isian salah, lalu siapkan tes dan deskripsi PR.
- Hitung skor dari delapan jawaban terakhir. Saat seri, pilih kategori teratas yang muncul paling awal dalam urutan soal. Jalankan tes dan periksa SonarQube.
- Tampilkan kategori serta tips yang sesuai. Verifikasi perubahan hasil setelah jawaban ditinjau ulang, lalu uji seluruh alur di Chrome, Edge dan Firefox.
- Lengkapi PR pengujian dengan log, hasil diagnostik dan tangkapan layar agar penilai dapat menelusuri hasilnya.

## Contoh pemeriksaan

Pada urutan **K V A A V K A V**, K hanya mendapat dua poin. V dan A masing-masing tiga. V muncul lebih dulu di soal kedua. [Tes skor](../test/scoring.test.js) memasukkan pasangan soal dan jawaban dalam urutan terbalik untuk memastikan urutan klik tidak mengubah pemenang. [Tes integrasi](../test/app.test.js) memeriksa bahwa hasil sebelumnya hilang saat pengguna kembali meninjau jawaban.

Hasil pengujian performa juga perlu dibaca sesuai skenarionya. Semua 20 percobaan dengan klik dan keyboard memenuhi target 200 ms. Saat skrip mengisi delapan jawaban sekaligus, percobaan pertama pada dua rangkaian memerlukan 226,7 ms dan 213,2 ms. [Laporan QA](QA_REPORT.md#waktu-tampil-hasil) mencatat keduanya beserta batas investigasinya.
