# Technical Requirement Sheet · BelajarPas

**Versi 0.3 · Verifikasi teknis · 25 Desember 2026**

Bagian 3A menetapkan alur kuis dan hasil. Bagian 3B mewajibkan rancangan halaman. Aplikasi menggunakan HTML, CSS dan JavaScript. Validasi sudah diuji. Target usulan 200 ms terpenuhi pada alur klik dan keyboard, tetapi belum konsisten pada input instan.

## Kebutuhan fungsional

| ID | Masukan dan aturan | Keluaran atau penanganan kesalahan | Acuan |
| --- | --- | --- | --- |
| FR-01 | Muat 8 soal ber-ID unik, masing-masing dengan satu opsi per kategori. | Tampilkan soal. Jika data tidak lengkap atau kategori tidak dikenal, hentikan penilaian dan tampilkan pesan bahwa kuis belum tersedia. | AC-01 |
| FR-02 | Gunakan satu grup radio per soal. Perubahan pilihan mengganti jawaban sebelumnya. | Saat melanjutkan, arahkan fokus ke soal pertama yang kosong. Tampilkan formulir hanya setelah 8 jawaban sah. | AC-01 |
| FR-03 | Nama wajib berisi karakter setelah spasi tepi dihapus. Email wajib lolos validasi HTML `type="email"` dan `required`. | Jika gagal, pertahankan jawaban dan fokuskan kolom bermasalah. Validasi hanya memeriksa format. | AC-02 |
| FR-04 | Saat formulir valid, periksa kembali kelengkapan jawaban dan hitung skor dari pilihan terakhir. | Tampilkan satu kategori dan tips yang cocok. Pengiriman berulang tidak menambah skor. | AC-03 |
| FR-05 | Muat ulang halaman. | Kembali ke awal tanpa memulihkan jawaban, isian, atau hasil dari penyimpanan aplikasi. | AC-02 |
| FR-06 | Aktifkan tombol Mulai kuis pada beranda 3B+. | Buka awal kuis tanpa meminta kontak lebih dahulu. | AC-05, opsional untuk versi live |

## Aturan skor

**Status disetujui.** Gunakan V untuk visual, A untuk auditori, dan K untuk kinestetik. Kode mengikuti kategori pilihan terlepas dari posisi tombol.

1. Baca satu pilihan sah dari setiap soal sesuai urutan soal 1–8. Tolak jawaban yang tidak termasuk dalam opsi soal tersebut.
2. Mulai ketiga skor dari nol. Tambahkan satu poin pada kategori setiap pilihan. Jumlah akhir harus delapan.
3. Ambil kategori dengan skor tertinggi. Saat seri, telusuri urutan soal dari awal dan pilih kategori pertama yang termasuk kelompok skor tertinggi.
4. Ambil tips dari kategori pemenang. Formulir tidak memengaruhi skor.

Aturan seri menghasilkan keluaran yang konsisten tanpa soal kesembilan. Konsekuensinya, soal yang lebih awal mendapat prioritas saat seri.

| Jawaban soal 1–8 | Skor V/A/K | Hasil yang diharapkan |
| --- | --- | --- |
| V V V V V V V V | 8/0/0 | Visual |
| K A A V A K A A | 1/5/2 | Auditori |
| K K V A K K V K | 2/1/5 | Kinestetik |
| A V V A V A A V | 4/4/0 | Auditori, sesuai soal 1 |
| K V A A V K A V | 3/3/2 | Visual, karena K tidak ikut seri dan V muncul di soal 2 |

## Kebutuhan nonfungsional

| Aspek | Target atau batas verifikasi |
| --- | --- |
| Respons | Usulan waktu dari pengiriman valid hingga hasil terlihat maksimal 200 ms pada setiap 10 percobaan lokal setelah aset dimuat. Catat browser dan perangkat. |
| Throughput dan skala | Satu sesi aktif per halaman. Setiap penilaian membaca 8 jawaban di perangkat pengguna. Tidak ada permintaan server per jawaban. Kapasitas unduhan serentak bergantung pada hosting yang dipilih. |
| Ketersediaan | Belum ada SLA atau target uptime. Sebelum penyerahan, periksa akses dari jendela privat. |
| Aksesibilitas | Semua kontrol dapat dioperasikan dengan keyboard, memiliki label dan fokus terlihat. Gunakan fieldset dan legend untuk grup jawaban. Pesan kesalahan dapat dibaca tanpa mengandalkan warna. |
| Tampilan | Uji lebar 360 dan 1280 piksel. Teks, pilihan, dan tombol tidak terpotong atau memerlukan gulir horizontal. |
| Pemeliharaan | Pisahkan isi soal dan tips dari aturan skor. Fungsi skor menerima jawaban tanpa mengakses DOM sehingga bisa diuji secara mandiri. |

## Arsitektur dan antarmuka

Gunakan [arsitektur statis](ARCHITECTURE.md) dengan HTML semantik, CSS mobile-first, dan JavaScript browser tanpa framework. Pengembangan lokal dapat memakai server berkas statis. Vercel menyajikan demo melalui HTTPS. Tidak ada kebutuhan server on-premises, database, message broker, atau proses build khusus.

| Antarmuka | Kontrak |
| --- | --- |
| Hosting → browser | HTTP lokal atau HTTPS daring untuk mengambil HTML, CSS, dan JavaScript. |
| Form kuis → penilaian | Pilihan dari 8 grup radio dipetakan ke kode kategori menurut urutan soal. Nilai tidak dikenal ditolak. |
| Penilaian → tampilan | Satu kode kategori untuk mengambil label dan tips dari katalog lokal. |
| Sistem luar | Tidak ada API bisnis, pengiriman email, Meta Pixel, atau layanan analitik. Simulasi tracking tetap tertulis. |

## Data dan keamanan

- Ikuti [model data](ERD.md). Jawaban hanya berada pada halaman aktif. Nama dan email cukup divalidasi pada kontrol formulir, lalu kosongkan setelah berhasil. Hindari salinan di objek hasil.
- Cegah pengiriman formulir bawaan. Biarkan tombol kirim nonaktif sampai penangan JavaScript siap dan hindari atribut `name` pada kolom kontak agar nilainya tidak terserialisasi saat navigasi bawaan. Jika JavaScript tidak aktif, tampilkan petunjuk melalui `noscript`.
- Jangan masukkan isian ke URL, log, cookie, penyimpanan browser, atau permintaan jaringan. Gunakan teks biasa untuk memperbarui tampilan. Gunakan data contoh karena browser dapat menawarkan pengisian otomatis.
- Akses kuis terbuka tanpa autentikasi dan peran pengguna. Hak mengubah kode dan menerbitkan situs mengikuti izin repo dan hosting. Jangan menaruh token di kode browser.
- Gunakan HTTPS untuk aset publik. Tidak ada data peserta tersimpan yang memerlukan enkripsi saat disimpan, backup, atau audit log. Riwayat Git mencatat perubahan kode. Pemeriksaan browser tidak mencakup log akses Vercel.

## Observabilitas dan pengujian

### Status implementasi

| Kebutuhan | Bukti dan batas pemeriksaan |
|---|---|
| FR-01 | [Tes katalog](../test/app.test.js) memeriksa delapan soal dan tiga opsi masing-masing. [Kode aplikasi](../public/app.js) menonaktifkan tombol mulai jika pemeriksaan katalog gagal. Empat [simulasi katalog rusak](QA_REPORT.md#pemeriksaan-lanjutan-25-desember-2026) lulus di Chrome. |
| FR-02 hingga FR-05 | [QA](QA_REPORT.md#hasil-verifikasi) memverifikasi navigasi, koreksi jawaban, validasi, hasil, kirim ganda dan muat ulang. [Tes skor](../test/scoring.test.js) mencakup kasus seri dan masukan tidak sah. |
| FR-06 | Tombol Mulai kuis berfungsi pada [beranda lokal](../public/index.html). Tombol juga membuka soal pertama dalam [pengujian di Vercel](QA_REPORT.md#verifikasi-vercel). |

[Pengukuran ulang](QA_REPORT.md#pengukuran-ulang-25-desember-2026) mencatat dua pelanggaran target pada 20 percobaan instan. [Bukti serah terima](FINAL_SUBMISSION.md#verifikasi-bukti) AC-04 dan AC-05 sudah diperiksa. [Demo publik](QA_REPORT.md#verifikasi-vercel) juga telah diuji.

### Prosedur pengujian

| Jenis | Langkah dan hasil yang diharapkan |
| --- | --- |
| Unit | Uji kelima contoh skor, 7 atau 9 jawaban, kode asing, dan pilihan yang tidak sesuai soal. Masukan tidak sah tidak menghasilkan kategori. |
| Integrasi | Coba 7 jawaban, lengkapi soal terakhir, ubah satu pilihan, lalu kirim. Pastikan satu soal hanya memberi satu poin. |
| Formulir | Coba nama spasi, email kosong, dan `abc@`. Hasil tetap tersembunyi. Gunakan `Demo` dan `demo@example.com` untuk alur berhasil. Kirim dua kali dan pastikan skor tetap sama. |
| Privasi | Periksa Network, Storage, URL, dan Console saat mengirim dan memuat ulang. Pastikan kontak tidak terkirim atau tersimpan oleh aplikasi. Uji juga dengan JavaScript dinonaktifkan. |
| Antarmuka | Uji keyboard dan kedua lebar layar. Periksa fokus saat gagal dan saat judul hasil muncul. Cocokkan tips dengan kategori. |
| Performa dan beban | Gunakan panel Performance untuk 10 percobaan lokal. Periksa error Console. Uji beban hosting ditunda sampai ada target trafik dan lingkungan uji yang diizinkan. |
| Serah terima | Cocokkan bukti 3A dan rencana 3B dengan AC-04 dan AC-05. Uji tombol dari tautan publik. |

## Verifikasi SonarQube

[Pemindaian 24 Desember](QA_REPORT.md#kualitas-kode) lulus Quality Gate dengan nilai A untuk ketiga kategori, cakupan kode baru 100% dan duplikasi 0%. Tidak ada hotspot yang perlu ditinjau. Simpan token di variabel lingkungan lokal atau GitHub Actions Secrets jika memakai CI. Jangan sertakan nilainya dalam repo, log, atau tangkapan layar.

Periksa berkas HTML, CSS, dan JavaScript aplikasi. Kecualikan folder pribadi `file/`. Jalankan tes JavaScript sebelum pemindaian dan arahkan scanner ke [laporan cakupan LCOV](https://docs.sonarsource.com/sonarqube-community-build/analyzing-source-code/test-coverage/javascript-typescript-test-coverage) yang dihasilkan alat pengujian.

| Metrik | Usulan target proyek |
| --- | --- |
| Quality Gate | Passed |
| Reliability, Security, Maintainability | A untuk setiap kategori |
| Security Hotspots Reviewed | 100% |
| Cakupan pengujian kode baru | ≥ 80% |
| Duplikasi kode baru | ≤ 3% |

Pada PR yang mengubah kode aplikasi, catat revisi yang dipindai, status Quality Gate aktual, dan perbandingan metrik dengan target di atas. Tandai metrik yang belum tersedia. Untuk PR yang hanya mengubah dokumentasi, tulis “Tidak berlaku — hanya dokumentasi” pada bagian verifikasi SonarQube.

## Strategi rilis

Kerjakan perubahan di branch issue. Tinjau diff, hasil tes, dan checks PR sebelum squash merge ke `main`.

Untuk deployment berikutnya, rilis hanya aset web yang diperlukan dari revisi yang lolos pemeriksaan. Ulangi alur lengkap dari tautan publik. Jika gagal, kembalikan versi terakhir yang lolos uji atau gunakan bukti tangkapan layar sambil mencatat batas verifikasi.
