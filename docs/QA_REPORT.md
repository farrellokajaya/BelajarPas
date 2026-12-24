# Laporan QA BelajarPas

## Ringkasan eksekutif

**25 Desember 2026.** [Demo Vercel](https://farrellokajaya-belajarpas.vercel.app/) dapat dibuka tanpa login. Sepuluh alur klik memenuhi target waktu tampil hasil 200 ms. Pada dua rangkaian input instan, percobaan pertama masing-masing melewati target. Penyebabnya masih terbuka.

| Pemeriksaan | Hasil | Lingkup |
|---|---|---|
| [Tes otomatis dan SonarQube](#kualitas-kode) | 14/14 tes lulus, cakupan baris, cabang dan fungsi JavaScript 100%, Quality Gate lulus | Node.js dan pemindaian lokal |
| [Lintas browser](#lingkungan) | 45/45 skenario lulus | Chrome, Edge dan Firefox pada lima ukuran layar simulasi, tiga kategori per ukuran |
| [Audit beranda](#audit-beranda) | 100/100 untuk performa, aksesibilitas, praktik terbaik dan SEO | Satu audit Lighthouse seluler |
| [Hasil kuis di Vercel](#alur-kuis-dan-waktu-tampil-hasil) | Klik 10/10 dalam 26,0–31,3 ms. Input instan 18/20 dalam batas target | Chrome, sejak formulir dikirim hingga kategori dan tips terlihat |

## Pengujian lokal · Issue #17

**24 Desember 2026 · Revisi pengujian dan SonarQube `ce472a2` · Aplikasi `bf54aa2`**

Alur kuis lulus di tiga browser. Semua percobaan klik dan keyboard memenuhi target usulan 200 ms. Saat skrip menjawab delapan soal sekaligus, percobaan pertama dalam dua rangkaian melampaui target.

## Lingkungan

Windows build 26300, Intel Core Ultra 9 185H, Node.js 22.12.0. Playwright menjalankan browser tanpa jendela dengan server HTTP lokal yang menyajikan isi `public/`. Setiap sel menunjukkan jumlah skenario hasil yang lulus.

| Browser | 360 × 800 | 390 × 844 | 768 × 1024 | 1280 × 720 | 1920 × 1080 |
|---|---|---|---|---|---|
| Chrome 159.0.8154.113 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| Edge 159.0.4402.78 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| Firefox 162.0.1 (Playwright) | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |

Tidak ditemukan kegagalan khusus browser pada 45 skenario. Pengujian terbatas pada simulasi ukuran layar di Windows. Perangkat fisik, Safari, pembaca layar dan beban hosting belum diuji. [Verifikasi Vercel](#verifikasi-vercel) dilakukan terpisah.

## Hasil verifikasi

| Area | Langkah dan hasil |
|---|---|
| AC-01 · Kuis | Soal pertama dan kedelapan yang kosong menghalangi perpindahan. Delapan soal masing-masing memuat tiga radio berlabel. Indikator urutan benar. Kembali mempertahankan jawaban dan perubahan mengganti pilihan lama. |
| AC-02 · Formulir | Nama kosong atau spasi, email kosong dan `abc@` memicu pesan Indonesia. Fokus berpindah ke kolom pertama yang salah. Isian contoh valid membuka hasil. Pengiriman ganda tidak menggandakan skor. |
| AC-02 · Privasi | Uji tambahan di Chrome mencakup muat ulang saat kolom terisi, Escape, kirim ganda dan muat ulang setelah hasil. Data contoh tidak muncul di permintaan, URL, konsol, cookie, localStorage, sessionStorage atau teks hasil. Tidak ada permintaan saat mengirim. |
| AC-03 · Hasil | Ketiga pola di bawah diuji berurutan melalui **Tinjau jawaban**. Kategori dan aktivitas mengikuti perubahan. **Ke beranda** lalu memulai sesi baru mengosongkan jawaban. |
| Aksesibilitas | Pengujian Chrome dengan Tab, Space dan Enter dari awal sampai kembali ke beranda memeriksa indikator fokus. Ketiga browser mengembalikan fokus ke tombol mulai setelah Escape. Tes Node memeriksa hubungan kontrol dengan pesan galat. |
| Tampilan | Tidak ditemukan luapan horizontal pada komponen yang diukur. Judul Kinestetik muat di lebar 360 px. Rasio kontras dari warna CSS adalah 15,38:1 untuk teks utama di atas krem, 5,95:1 untuk ungu di atas krem, 6,25:1 untuk putih di atas ungu dan 6,72:1 untuk teks galat di atas krem. |
| Tanpa JavaScript | Ketiga browser menampilkan petunjuk aktivasi. Tombol mulai dan kirim tetap nonaktif. |
| Konsol | Tidak ada galat aplikasi pada skenario terukur. Server HTTP pengujian Node mengeluarkan peringatan deprekasi DEP0066. |

| Jawaban | V/A/K | Hasil | Aktivitas |
|---|---|---|---|
| K V A A V K A V | 3/3/2 | Visual | Menggambar siklus air |
| A V V A V A A V | 4/4/0 | Auditori | Menjelaskan hujan dengan suara keras |
| K K V A K K V K | 2/1/5 | Kinestetik | Mengurutkan kartu |

Tes Node juga mencakup [lima contoh skor resmi](TECHNICAL_REQUIREMENT_SHEET.md#aturan-skor), tujuh atau sembilan jawaban, ID salah dan kode tidak sah.

## Waktu tampil hasil

Chrome lokal, 1280 × 720. Buka ulang halaman untuk setiap percobaan. Skrip uji menambahkan atribut `elementtiming` pada `#category` dan `#tip` sebelum mengirim formulir valid. Waktu diukur dari `performance.mark` pada fase capture event `submit` hingga nilai `renderTime` terakhir dari kedua elemen melalui `PerformanceObserver`. Selisih di bawah dalam milidetik.

- **Klik dan keyboard** menunggu font serta gambar siap lalu melewati kedelapan soal satu per satu. Klik menggunakan K V A A V K A V. Keyboard memilih opsi pertama setiap soal. Keduanya menghasilkan Visual.
- **Instan A dan B** memanggil klik DOM kedelapan soal secara sinkron setelah halaman dimuat dan font siap. Pola jawaban sama dengan alur klik. Seluruh percobaan pertama disertakan.

| Percobaan | Klik | Keyboard | Instan A | Instan B |
|---|---:|---:|---:|---:|
| 1 | 30.9 | 37.1 | 226.7 | 213.2 |
| 2 | 27.9 | 22.5 | 25.9 | 27.6 |
| 3 | 29.0 | 21.7 | 26.1 | 25.0 |
| 4 | 26.7 | 20.4 | 24.3 | 25.2 |
| 5 | 25.6 | 18.3 | 26.6 | 25.7 |
| 6 | 24.5 | 21.9 | 22.7 | 28.6 |
| 7 | 27.4 | 44.0 | 25.9 | 23.8 |
| 8 | 27.3 | 28.3 | 23.8 | 28.0 |
| 9 | 25.1 | 35.2 | 24.6 | 25.5 |
| 10 | 26.1 | 33.3 | 24.7 | 23.6 |
| Minimum | 24.5 | 18.3 | 22.7 | 23.6 |
| Rata-rata | 27.05 | 28.27 | 45.13 | 44.62 |
| Maksimum | 30.9 | 44.0 | 226.7 | 213.2 |
| ≤ 200 ms | 10/10 | 10/10 | 9/10 | 9/10 |

**Investigasi.** Pada uji diagnostik terpisah dengan pengisian instan, penanganan submit pertama selesai dalam 13,7 ms dan kedua elemen tercatat tampil pada 239,2 ms. Dua percobaan berikutnya memerlukan 27,2 dan 23,2 ms. Sebagian besar jeda pertama terjadi setelah penanganan submit. Penyebab pastinya belum diketahui. Target belum terpenuhi secara konsisten untuk pengisian instan pada halaman pertama.

## Kualitas kode

Jalankan `npm run coverage` lalu `sonar-scanner` dengan server lokal aktif. Tes regresi memeriksa hubungan pesan galat dengan kontrol dan penghapusan data saat keluar sebelum mengirim formulir.

| Pemeriksaan | Hasil |
|---|---|
| Node.js | 14 lulus, 0 gagal |
| Cakupan baris, cabang dan fungsi JavaScript | 100% masing-masing |
| LCOV | Dibuat dan dibaca SonarScanner |
| Quality Gate | Lulus |
| Reliability, Security, Maintainability | A, A, A |
| Cakupan kode baru | 100% (target ≥ 80%) |
| Duplikasi kode baru | 0% (target ≤ 3%) |
| Temuan baru | 0 |
| Security Hotspots Reviewed | Tidak berlaku, 0 hotspot |

## Pemeriksaan lanjutan 25 Desember 2026

Pada revisi `231f96f`, isi `public/` sama dengan `bf54aa2`. Pengulangan `npm run coverage` dengan Node.js 22.12.0 menghasilkan 14 tes lulus dan cakupan baris, cabang serta fungsi 100%. Angka SonarQube di atas berasal dari pemindaian 24 Desember.

Untuk FR-01, Playwright mengubah respons katalog di Chrome secara terpisah untuk empat kasus. Saat jumlah soal hanya tujuh, ID ganda, kategori asing menggantikan A, atau opsi A hilang, tombol mulai tetap nonaktif dan pesan Kuis belum tersedia muncul. Berkas katalog asli tidak berubah.

Di Chrome pada 360 × 720 dan 1280 × 720, pengujian tanpa tetikus menggunakan Tab, Spasi, panah atas dan bawah, serta Enter. Fokus terlihat pada tiap tahap. Soal kosong dan formulir berisi spasi serta `abc@` menampilkan galat dan menghalangi hasil. Setelah perbaikan, delapan pilihan K menampilkan Kinestetik. Tombol Ke beranda mengembalikan fokus ke Mulai kuis. Lebar halaman dan komponen yang diperiksa, termasuk pesan galat serta judul hasil, tidak melampaui area tampil.

[Bukti AC-04 dan AC-05](FINAL_SUBMISSION.md#verifikasi-bukti) lengkap secara lokal. Keputusan akhir pemilik proyek masih terbuka.

## Pengukuran ulang 25 Desember 2026

Playwright menjalankan Chrome 159.0.8154.113 tanpa jendela pada 1280 × 720. Setiap baris memakai proses Chrome baru, sepuluh navigasi lokal dan pola instan K V A A V K A V. Skenario dasar mengikuti [metode sebelumnya](#waktu-tampil-hasil). Dua variasi diagnostik memberi browser kesempatan menggambar sebelum pengukuran. Waktu tunggu tersebut tidak termasuk dalam durasi hasil.

Semua waktu dalam ms sejak event submit. Tiga kolom waktu pertama mengacu pada percobaan pertama. Kolom klik mencatat saat pemanggilan `click()` tombol kirim selesai, kolom frame mencatat callback `requestAnimationFrame` berikutnya, dan kolom tampil mencatat saat kategori dan tips keduanya terlihat.

| Skenario | Klik selesai | Frame | Tampil | Tampil percobaan 2–10 | ≤ 200 ms |
|---|---:|---:|---:|---:|---:|
| Instan A | 3,8 | 1.494,6 | 1.640,5 | 13,9–40,9 | 9/10 |
| Instan B | 3,9 | 422,6 | 574,7 | 13,4–32,7 | 9/10 |
| Dua frame sebelum kirim A | 4,7 | 30,4 | 115,9 | 17,8–19,5 | 10/10 |
| Dua frame sebelum kirim B | 4,6 | 35,7 | 112,2 | 17,5–19,4 | 10/10 |
| Gambar siap dan dua frame sebelum kuis A | 4,6 | 79,2 | 122,0 | 14,1–16,9 | 10/10 |
| Gambar siap dan dua frame sebelum kuis B | 5,4 | 7,0 | 109,8 | 13,7–16,9 | 10/10 |

**Kesimpulan.** Pada kedua lonjakan, sebagian besar jeda terjadi setelah klik selesai dan sebelum callback frame berikutnya. Pola ini muncul pada navigasi pertama proses Chrome baru. Pengukuran belum mengisolasi penyebab internal browser atau pengaruh beban perangkat. Target dasar tetap **18/20**. Hasil 40/40 pada variasi diagnostik tidak membuktikan perbaikan aplikasi. Menambahkan waktu tunggu sebelum pengiriman akan memindahkan jeda ke luar pengukuran. Kode aplikasi tetap sama.

## Verifikasi Vercel

Pada 25 Desember 2026, [demo publik BelajarPas](https://farrellokajaya-belajarpas.vercel.app/) terbuka tanpa login. Beranda, CSS, ilustrasi SVG dan empat modul JavaScript mengembalikan HTTP 200. Permintaan HEAD ke `/docs/QA_REPORT.md`, `/test/app.test.js` dan `/package.json` mengembalikan 404. Pemeriksaan ini terbatas pada tiga jalur tersebut.

### Audit beranda

Satu audit Lighthouse 12.8.2 dengan simulasi perangkat seluler memberi skor 100/100 untuk masing-masing kategori Performance, Accessibility, Best Practices dan SEO. Konten pertama dan elemen konten terbesar tampil pada 0,8 detik. Speed Index mencapai 1,2 detik, Total Blocking Time 10 ms dan Cumulative Layout Shift 0. Audit ini mengukur pemuatan beranda. Waktu tampil hasil kuis diukur terpisah.

### Alur kuis dan waktu tampil hasil

Playwright menjalankan Chrome 159.0.8154.113 tanpa login. Soal kosong, nama berisi spasi dan email `abc@` menghalangi pengguna melanjutkan. Setelah isian diperbaiki, kategori dan tips sesuai dengan katalog. Tidak ada galat JavaScript yang tertangkap selama sepuluh alur klik.

Durasi berikut memakai [metode Element Timing](#waktu-tampil-hasil) dari pengiriman formulir hingga kategori dan tips terlihat. Rentang mencakup seluruh percobaan, termasuk percobaan pertama.

| Skenario | Rentang (ms) | ≤ 200 ms |
|---|---|---:|
| Klik | 26,0–31,3 | 10/10 |
| Instan A | 12,7–1.447,8 | 9/10 |
| Instan B | 19,0–351,2 | 9/10 |

Pada alur klik, percobaan kedua dan ketiga memakai lebar 360 px untuk Auditori dan Kinestetik. Delapan lainnya memakai 1280 px untuk Visual. Ketiganya mengikuti pola jawaban pada [tabel verifikasi](#hasil-verifikasi).

Kedua rangkaian instan memakai lebar 1280 px dan pola Visual. Hanya percobaan pertama tiap proses Chrome yang melewati target. Klik selesai dalam 4,8 dan 4,1 ms, sedangkan callback frame berikutnya baru berjalan setelah 1.300,8 dan 215,5 ms. Pola yang sama muncul secara lokal. Pengujian ini belum membuktikan penyebab jeda atau peningkatan kecepatan hasil setelah deployment.
