# Product Requirements Document · BelajarPas

**Versi 0.1 · Draf · 23 Desember 2026**  
Acuan utama adalah Bagian 3, khususnya gambaran tugas, tabel hasil, 3A, dan 3B. Nomor kriteria AC merujuk ke [General Requirement Sheet](GENERAL_REQUIREMENT_SHEET.md).

## Masalah dan tujuan

Hipotesis produk ini adalah siswa SMA dan mahasiswa yang bingung memilih cara mengulang materi akan terbantu oleh satu saran konkret berdasarkan kebiasaan mereka. Kuis memberi titik awal untuk bereksperimen. Hasilnya tidak dimaksudkan sebagai diagnosis atau ukuran kemampuan.

Keberhasilan prototipe dinilai dari kemampuan pengguna menyelesaikan kuis, melihat satu hasil yang sesuai dengan jawabannya, dan menemukan tips yang bisa dipraktikkan. Target penjualan dan pengumpulan kontak berada di luar lingkup.

## Perjalanan pengguna

| Tahap | Kebutuhan pengguna | Perilaku yang diharapkan | Kriteria |
| --- | --- | --- | --- |
| Memulai | Mengetahui apa yang akan saya dapat | Pengantar menyebut delapan soal, formulir contoh, dan tips belajar. Kuis dapat diakses langsung tanpa landing page live. | AC-01 |
| Menjawab | Memilih kebiasaan yang paling sesuai | Setiap soal menerima satu pilihan. Pengguna dapat memperbaiki pilihan sebelum mengirim jawaban. Soal kosong ditandai. | AC-01 |
| Mengisi formulir | Mengetahui apakah saya perlu memberi kontak asli | Setelah delapan jawaban lengkap, tampilkan petunjuk “Gunakan nama dan email contoh. Isian tidak disimpan.” Kesalahan dapat diperbaiki tanpa mengulang kuis. | AC-02 |
| Melihat hasil | Mendapat saran yang bisa dicoba | Setelah formulir valid, tampilkan satu kategori dan sedikitnya satu tips yang sesuai. | AC-03 |

## Usulan isi kuis

Setiap soal menawarkan tiga pilihan yang mencerminkan kebiasaan berbeda. Contoh soal untuk meninjau arah konten sebelum menulis seluruh kuis adalah **“Saat mempelajari proses terjadinya hujan, apa yang paling ingin kamu lakukan?”**

| Contoh pilihan | Kategori internal | Contoh tips pada hasil |
| --- | --- | --- |
| Mengamati diagram siklus air | Visual | Buat peta konsep dan hubungkan tiap tahap dengan panah. |
| Mendengarkan penjelasan prosesnya | Auditori | Jelaskan kembali satu topik dengan suara keras tanpa melihat catatan. |
| Mencoba simulasi penguapan | Kinestetik | Gunakan benda di sekitar untuk memperagakan urutan proses. |

**Aturan skor yang disetujui untuk BelajarPas.** Setiap jawaban memberi satu poin. Jika beberapa kategori mendapat skor tertinggi yang sama, pilih kategori di antara mereka yang muncul paling awal menurut urutan soal 1–8. Mengubah jawaban tidak mengubah urutan tersebut. Lihat [contoh perhitungan](TECHNICAL_REQUIREMENT_SHEET.md#aturan-skor).

## Rencana landing page

Rencana berikut memenuhi cakupan tertulis 3B. Teks dapat diuji pada layar HP sebelum memutuskan apakah halaman perlu dipublikasikan.

| Urutan | Bagian | Teks usulan |
| --- | --- | --- |
| 1 | Judul | Cara belajar apa yang ingin kamu coba hari ini? |
| 2 | Masalah | Sudah membaca catatan berkali-kali, tapi masih bingung saat harus menjelaskan materinya? |
| 3 | Manfaat | Kenali kebiasaan belajarmu dan dapatkan satu tips untuk sesi belajar berikutnya. |
| 4 | Cara kerja | Jawab 8 pertanyaan, isi nama dan email contoh, lalu lihat hasil dan tipsmu. |
| 5 | Tombol utama | **Mulai Kuis** |

Pengunjung membaca judul, mengenali masalahnya, melihat manfaat dan langkah kuis, lalu menekan **Mulai Kuis** untuk membuka soal pertama. Formulir muncul setelah kuis selesai dijawab.

Di HP, susun konten dalam satu kolom. Gunakan paragraf pendek dan tombol selebar area konten agar mudah dijangkau. Pada lebar 360 piksel, teks dan tombol harus terlihat tanpa menggulir ke samping.

## Bukti produk

Untuk 3A, jika menggunakan tiga tangkapan layar, pilih tampilan soal, formulir dengan data contoh, dan hasil beserta tips. Sertakan langkah kerja, prompt utama, serta alat yang benar-benar digunakan. Untuk 3B, salin rancangan halaman dan alur ke dokumen tugas. Tambahkan tautan hanya jika halaman telah tersedia dan dapat diakses.
