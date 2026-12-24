# Product Requirements Document · BelajarPas

**Versi 0.2 · Implementasi per 25 Desember 2026**
Acuan utama adalah Bagian 3, khususnya gambaran tugas, tabel hasil, 3A, dan 3B. Nomor kriteria AC merujuk ke [General Requirement Sheet](GENERAL_REQUIREMENT_SHEET.md).

## Masalah dan tujuan

Siswa SMA dan mahasiswa yang sudah membaca materi berulang kali terkadang masih kesulitan mengingatnya. BelajarPas menawarkan satu latihan yang bisa mereka coba berdasarkan jawaban kuis. Hasilnya menggambarkan kecenderungan pada sesi tersebut dan tidak mengukur kemampuan belajar.

Keberhasilan prototipe dinilai dari kemampuan pengguna menyelesaikan kuis, melihat satu hasil yang sesuai dengan jawabannya, dan menemukan tips yang bisa dipraktikkan. Target penjualan dan pengumpulan kontak berada di luar lingkup.

## Perjalanan pengguna

| Tahap | Kebutuhan pengguna | Perilaku yang diharapkan | Kriteria |
| --- | --- | --- | --- |
| Memulai | Mengetahui apa yang akan saya dapat | Pengantar menyebut delapan soal, formulir contoh, dan tips belajar. Tombol Mulai kuis di [beranda](https://farrellokajaya-belajarpas.vercel.app/) membuka soal pertama. | AC-01 |
| Menjawab | Memilih kebiasaan yang paling sesuai | Setiap soal menerima satu pilihan. Pengguna dapat memperbaiki pilihan sebelum mengirim jawaban. Soal kosong ditandai. | AC-01 |
| Mengisi formulir | Mengetahui apakah saya perlu memberi kontak asli | Setelah delapan jawaban lengkap, tampilkan petunjuk “Gunakan nama dan email contoh. Isian tidak disimpan.” Kesalahan dapat diperbaiki tanpa mengulang kuis. | AC-02 |
| Melihat hasil | Mendapat saran yang bisa dicoba | Setelah formulir valid, tampilkan satu kategori dan sedikitnya satu tips yang sesuai. | AC-03 |

## Isi kuis

[Delapan soal](../public/questions.js) masing-masing menawarkan tiga pilihan. Soal pertama berbunyi **“Saat belajar tentang hujan, apa yang ingin kamu lakukan?”** Tabel berikut menghubungkan setiap pilihan dengan kategori yang mendapat satu poin. Tips diambil dari [katalog hasil](../public/results.js) berdasarkan skor akhir.

| Contoh pilihan | Kategori internal | Contoh tips pada hasil |
| --- | --- | --- |
| Mengamati diagram siklus air | Visual | Gambar siklus air dari ingatan. Hubungkan tiap tahap dengan panah, lalu cocokkan dengan catatanmu. |
| Mendengarkan penjelasan tentang proses hujan | Auditori | Jelaskan proses hujan dengan suara keras. Buka catatan untuk memeriksa tahap yang terlewat. |
| Mencoba simulasi penguapan | Kinestetik | Tulis tiap tahap siklus air di kartu terpisah. Acak kartunya, lalu susun kembali sesuai urutannya. |

**Aturan skor.** Setiap soal menyumbang satu poin berdasarkan pilihan terakhir. Jika skor tertinggi seri, aplikasi menelusuri soal 1–8 dan memilih kategori pertama yang termasuk dalam kelompok skor tertinggi. Urutan pengguna mengedit jawaban tidak memengaruhi aturan ini. Lihat [contoh perhitungan](TECHNICAL_REQUIREMENT_SHEET.md#aturan-skor).

## Rencana landing page

Halaman pengantar mengajak siswa SMA dan mahasiswa memulai kuis. Berikut isi [halaman yang sudah diimplementasikan](../public/index.html).

| Urutan | Bagian | Teks di layar |
| --- | --- | --- |
| 1 | Judul | Belajar lebih pas buatmu. |
| 2 | Masalah | Baca berulang kali, tapi materi belum melekat? |
| 3 | Manfaat | Kenali kebiasaanmu dan temukan satu tips untuk sesi belajar berikutnya. |
| 4 | Tombol utama | **Mulai kuis ↗** |
| 5 | Cara kerja | Jawab 8 soal, isi nama dan email contoh, lalu lihat hasilmu. Kamu bisa kembali untuk mengubah pilihanmu. |

Pengunjung membaca judul, mengenali masalahnya, melihat manfaat dan langkah kuis, lalu menekan **Mulai kuis** untuk membuka soal pertama. Formulir muncul setelah kuis selesai dijawab.

Di HP, susun konten dalam satu kolom. Gunakan paragraf pendek dan tombol selebar area konten agar mudah dijangkau. Pada lebar 360 piksel, teks dan tombol harus terlihat tanpa menggulir ke samping.

## Bukti produk

Lihat [tiga tangkapan layar satu sesi](FINAL_SUBMISSION.md), [langkah kerja dan penggunaan AI](DEVELOPMENT_LOG.md), serta [hasil pengujian](QA_REPORT.md).
