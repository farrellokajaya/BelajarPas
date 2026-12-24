# General Requirement Sheet · BelajarPas

## Identitas dokumen

| Atribut | Nilai |
| --- | --- |
| Proyek | BelajarPas — Kuis Gaya Belajar |
| Pemilik produk | Simulasi produk fiktif. Tugas tidak menunjuk pemilik formal. |
| Sponsor | Tidak disebutkan dalam Bagian 3 |
| Versi dan tanggal | 0.3 · 25 Desember 2026 |
| Status persetujuan | Verifikasi teknis selesai. Keputusan penerimaan akhir belum tercatat. |
| Sumber | Dokumen tugas versi 9 Desember 2026, Bagian 3A, 3B, dan tabel hasil |

## Latar belakang dan tujuan bisnis

BelajarPas adalah produk fiktif untuk menguji apakah alur kuis sederhana dapat membantu pelajar memilih cara belajar yang ingin dicoba. Prototipe juga harus memperlihatkan bagaimana pembuatnya merancang solusi, menggunakan bantuan AI, dan menjelaskan hasil kerja kepada penilai.

Target serah terima adalah satu alur kuis yang bisa diperiksa dari awal sampai hasil, satu rancangan halaman pengantar, dan bukti yang memungkinkan penilai menelusuri proses pembuatannya.

## Ruang lingkup

| Prioritas | Pekerjaan |
| --- | --- |
| Wajib 3A | Delapan pertanyaan, penilaian, formulir nama dan email contoh sebelum hasil, satu kategori dan tips, bukti aplikasi serta catatan pengerjaan. |
| Wajib 3B | Rencana landing page termasuk isi, tombol ke kuis, alur pengunjung, dan catatan tampilan HP. |
| Opsional 3B+ | Halaman yang dapat dikunjungi melalui tautan. |
| Di luar lingkup | Login, penyimpanan kontak, basis data, pengiriman email, integrasi iklan nyata, pembayaran, dan operasi layanan produksi. |

## Pemangku kepentingan

| Peran | Kebutuhan dan tanggung jawab | Jalur komunikasi yang diusulkan |
| --- | --- | --- |
| Pemilik proyek | Menyetujui cakupan, isi kuis, aturan skor, dan hasil akhir | Keputusan tertulis di issue terkait |
| Siswa SMA dan mahasiswa | Memahami soal, mengisi contoh dengan aman, dan memperoleh tips | Uji coba langsung dan catatan umpan balik tanpa identitas |
| Pelaksana | Mengembangkan fitur, menguji alur, mencatat penggunaan AI | GitHub Issue untuk cakupan dan PR untuk bukti pengujian |
| Penilai | Memeriksa demo, rancangan, dan penjelasan proses | Dokumen tugas dan tautan yang dapat dibuka melalui Form Tes Keahlian |

## Asumsi, batasan, dan risiko

- Panduan memperkirakan **5–7 jam untuk keseluruhan tugas**. Tenggat mengikuti pengumuman terpisah. Anggaran belum ditetapkan. Rencana awal menggunakan alat gratis tanpa pembelian domain.
- Pengguna memiliki browser dengan JavaScript aktif. Akses internet diperlukan untuk membuka demo daring. Tangkapan layar dapat menjadi bukti jika hosting tidak tersedia.
- Bagian 3 tidak menetapkan regulasi khusus. Gunakan data fiktif dan hindari pencatatan kontak. Bila cakupan berubah menjadi pengumpulan data nyata, tinjau kewajiban privasi, termasuk untuk pengguna di bawah umur, sebelum rilis.

| Risiko | Mitigasi |
| --- | --- |
| Dua kategori memperoleh skor tertinggi yang sama | Terapkan [aturan seri yang disetujui](TECHNICAL_REQUIREMENT_SHEET.md#aturan-skor) dan cocokkan hasil dengan hitungan manual. |
| Pengguna mengira hasil bersifat mutlak | Gunakan bahasa yang mendorong percobaan cara belajar lain. |
| Kontak pribadi muncul di repo atau bukti | Gunakan contoh fiktif, periksa diff dan tangkapan layar sebelum berbagi. |
| Waktu habis untuk halaman opsional | Prioritaskan 3A dan rencana tertulis 3B. Catat kekurangan secara jujur. |

## Kriteria penerimaan

| ID | Syarat lulus | Bukti yang diperiksa |
| --- | --- | --- |
| AC-01 | Ada tepat 8 soal. Setiap soal menerima satu jawaban dan kuis belum bisa dilanjutkan jika ada yang kosong. | Uji 7 dan 8 jawaban serta perubahan pilihan |
| AC-02 | Hasil tetap tersembunyi sampai nama dan email contoh valid. Aplikasi tidak menyimpan permanen atau mengirim isian. | Uji formulir, jaringan, dan penyimpanan browser |
| AC-03 | Setiap kategori dapat muncul dengan tips yang sesuai. Hasil seri mengikuti aturan yang disepakati. | Perbandingan skor manual dengan hasil aplikasi |
| AC-04 | Tersedia demo dan/atau 2–3 tangkapan layar, langkah kerja, prompt utama, dan daftar alat. | Pemeriksaan bukti 3A dan akses tautan jika ada |
| AC-05 | Rencana berisi judul, masalah, manfaat, cara kerja, tombol ke kuis, alur pengunjung, dan catatan HP. | Pemeriksaan [rencana 3B](PRD.md#rencana-landing-page) |

**Hasil verifikasi 25 Desember 2026.** AC-01 hingga AC-03 lulus [pengujian aplikasi](QA_REPORT.md#hasil-verifikasi). Bukti AC-04 dan AC-05 [lengkap](FINAL_SUBMISSION.md#verifikasi-bukti). [Demo 3B+](QA_REPORT.md#verifikasi-vercel) telah diuji tanpa login. Target usulan 200 ms masih terlampaui pada dua percobaan instan dalam pengukuran ulang.

**Persetujuan akhir** diberikan setelah pemilik proyek memeriksa bukti AC-01 hingga AC-05 dan mencatat keputusan, tanggal, serta temuan yang tersisa. Halaman live tidak menjadi syarat. Jika hasil belum lengkap, jelaskan bagian yang belum selesai beserta alasannya saat pengumpulan dan biarkan kriterianya terbuka.
