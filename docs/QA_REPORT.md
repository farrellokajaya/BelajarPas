# Laporan QA BelajarPas — Issue #17

**24 Desember 2026 · Revisi pengujian dan SonarQube `ce472a2` · Aplikasi `bf54aa2`**

Alur kuis lulus di tiga browser. Semua percobaan klik dan keyboard memenuhi target usulan 200 ms. Saat skrip menjawab delapan soal sekaligus, percobaan pertama dalam dua rangkaian melampaui target.

## Lingkungan

Windows build 26300, Intel Core Ultra 9 185H, Node.js 22.12.0. Playwright menjalankan browser tanpa jendela dengan server HTTP lokal yang menyajikan isi `public/`. Setiap sel menunjukkan jumlah skenario hasil yang lulus.

| Browser | 360 × 800 | 390 × 844 | 768 × 1024 | 1280 × 720 | 1920 × 1080 |
|---|---|---|---|---|---|
| Chrome 159.0.8154.113 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| Edge 159.0.4402.78 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| Firefox 162.0.1 (Playwright) | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |

Tidak ditemukan kegagalan khusus browser pada 45 skenario. Pengujian terbatas pada simulasi ukuran layar di Windows. Perangkat fisik, Safari, pembaca layar, beban hosting dan demo publik belum diuji.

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

AC-04, AC-05 dan persetujuan pemilik proyek tetap menjadi bagian serah terima.
