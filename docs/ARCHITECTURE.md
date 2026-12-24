# Arsitektur BelajarPas

**Versi 0.2 · Implementasi per 25 Desember 2026**

Bagian 3A membutuhkan kuis, formulir contoh, dan hasil dalam satu kunjungan. Seluruh interaksi dapat berjalan di browser dengan HTML, CSS, dan JavaScript. Hosting hanya bertugas menyediakan berkas statis.

## Batas sistem

```mermaid
flowchart TD
    Repo[GitHub] -->|Deployment| Host[Vercel HTTPS]
    Local[Server HTTP lokal] --> UI
    Host -->|HTML, CSS, JavaScript| UI
    subgraph Browser
        UI[Antarmuka kuis] -->|Pilihan terakhir| Check{8 jawaban sah?}
        Check -->|Belum| UI
        Check -->|Ya| Form[Formulir nama dan email contoh]
        Form --> Valid{Isian valid?}
        Valid -->|Belum| Form
        Valid -->|Ya| Read[Baca ulang 8 jawaban]
        Read -->|Jawaban berubah dan tidak lengkap| UI
        Read -->|Kategori pilihan saja| Score[Hitung skor]
        Catalog[Katalog soal, opsi, dan tips] --> UI
        Score -->|Kode kategori| Result[Hasil dan tips]
        Catalog --> Result
    end
```

Panah dari formulir ke pembacaan jawaban menunjukkan izin untuk melanjutkan. Nama dan email tidak ikut mengalir ke fungsi skor. Di [beranda publik](https://farrellokajaya-belajarpas.vercel.app/), tombol Mulai kuis membuka dialog pada soal pertama tanpa berpindah URL.

## Pembagian tanggung jawab

| Bagian | Tanggung jawab | Batas |
| --- | --- | --- |
| HTML | Struktur halaman, grup radio, label formulir, pesan kesalahan, dan judul hasil | Hanya tahap aktif yang terlihat dan bisa menerima fokus |
| CSS | Tata letak mobile-first, kontras, ukuran kontrol, indikator fokus | Tidak menentukan kelulusan validasi |
| Katalog JavaScript | Menyediakan soal, opsi, kode kategori, dan tips | Tidak memuat kontak atau rahasia |
| Pengendali halaman | Memeriksa kelengkapan, menangani formulir, berpindah tahap, mengatur fokus | Membaca pilihan terakhir dan membersihkan isian setelah berhasil |
| Logika skor | Mengubah delapan kategori menjadi satu kode hasil | Tidak mengakses jaringan, DOM, atau formulir kontak |

## Alur modul di browser

1. [index.html](../public/index.html) memuat [style.css](../public/style.css) dan [app.js](../public/app.js). Pengendali memeriksa delapan soal dari [questions.js](../public/questions.js) sebelum mengaktifkan tombol mulai.
2. `showQuestion()` menampilkan satu soal dan memulihkan pilihannya. Setiap perubahan memperbarui satu entri di `answers`.
3. Setelah formulir valid, `scoreQuiz()` di [scoring.js](../public/scoring.js) membaca jawaban sesuai urutan katalog. Pengendali mengosongkan formulir dan memakai kategori pemenang untuk mengambil deskripsi serta aktivitas dari [results.js](../public/results.js).
4. Tinjau jawaban menghapus hasil dan mempertahankan pilihan. Menutup dialog mengosongkan jawaban, formulir dan hasil.

## Keputusan dan konsekuensi

- **Satu halaman kuis.** Satu grup radio dipakai bergantian. [Peta jawaban](ERD.md) menyimpan pilihan terakhir setiap soal. Aplikasi kembali ke tahap awal saat dimuat ulang. Pengguna tidak dapat melanjutkan sesi di perangkat lain.
- **Validasi di browser.** Formulir mengatur urutan tampilan. Pengguna yang memeriksa kode dapat melihat katalog dan aturan skor. Desain ini sesuai untuk simulasi dan tidak menyediakan kontrol akses untuk data rahasia.
- **Distribusi statis.** Server lokal dan Vercel menyajikan aset dari `public/`. Setelah aset tersedia, proses menjawab hingga melihat hasil tidak membutuhkan permintaan jaringan tambahan.
- **Batas publikasi.** Publikasikan hanya aset aplikasi. Dokumen tugas lokal, konfigurasi rahasia, dan berkas kerja tidak termasuk dalam aset rilis.

## Referensi desain

- [PRD](PRD.md) menjelaskan kebutuhan pengguna dan titik masuk dari landing page.
- [ERD](ERD.md) merinci hubungan soal, opsi, jawaban, dan hasil.
- [Technical Requirement Sheet](TECHNICAL_REQUIREMENT_SHEET.md) menetapkan kontrak data, skenario kegagalan, pengujian, dan rilis.
