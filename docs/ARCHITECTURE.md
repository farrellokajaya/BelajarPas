# Arsitektur BelajarPas

**Versi 0.1 · Draf · 23 Desember 2026**

Bagian 3A membutuhkan kuis, formulir contoh, dan hasil dalam satu kunjungan. Seluruh interaksi dapat berjalan di browser dengan HTML, CSS, dan JavaScript. Hosting hanya bertugas menyediakan berkas statis.

## Batas sistem

```mermaid
flowchart TD
    Host[Server statis lokal atau hosting HTTPS] -->|HTML, CSS, JavaScript| UI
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

Panah dari formulir ke pembacaan jawaban menunjukkan izin untuk melanjutkan. Nama dan email tidak ikut mengalir ke fungsi skor. Pengguna dapat membuka kuis langsung. Jika landing page 3B+ dibuat, tombolnya mengarah ke awal kuis.

## Pembagian tanggung jawab

| Bagian | Tanggung jawab | Batas |
| --- | --- | --- |
| HTML | Struktur halaman, grup radio, label formulir, pesan kesalahan, dan judul hasil | Hanya tahap aktif yang terlihat dan bisa menerima fokus |
| CSS | Tata letak mobile-first, kontras, ukuran kontrol, indikator fokus | Tidak menentukan kelulusan validasi |
| Katalog JavaScript | Menyediakan soal, opsi, kode kategori, dan tips | Tidak memuat kontak atau rahasia |
| Pengendali halaman | Memeriksa kelengkapan, menangani formulir, berpindah tahap, mengatur fokus | Membaca pilihan terakhir dan membersihkan isian setelah berhasil |
| Logika skor | Mengubah delapan kategori menjadi satu kode hasil | Tidak mengakses jaringan, DOM, atau formulir kontak |

Pembagian ini menjelaskan tanggung jawab kode. Implementasi awal dapat menempatkan logika JavaScript dalam satu berkas.

## Keputusan dan konsekuensi

- **Satu halaman kuis.** Gunakan kontrol radio sebagai sumber jawaban agar perubahan pilihan tidak menggandakan poin. Aplikasi kembali ke tahap awal saat dimuat ulang. Pengguna tidak dapat melanjutkan sesi di perangkat lain.
- **Validasi di browser.** Formulir mengatur urutan tampilan. Pengguna yang memeriksa kode dapat melihat katalog dan aturan skor. Desain ini sesuai untuk simulasi dan tidak menyediakan kontrol akses untuk data rahasia.
- **Distribusi statis.** Jalankan melalui HTTP lokal untuk pengujian dan HTTPS untuk demo daring. Setelah aset tersedia, proses menjawab hingga melihat hasil tidak membutuhkan permintaan jaringan tambahan.
- **Batas publikasi.** Publikasikan hanya aset aplikasi. Dokumen tugas lokal, konfigurasi rahasia, dan berkas kerja tidak termasuk dalam aset rilis.

## Referensi desain

- [PRD](PRD.md) menjelaskan kebutuhan pengguna dan titik masuk dari landing page.
- [ERD](ERD.md) merinci hubungan soal, opsi, jawaban, dan hasil.
- [Technical Requirement Sheet](TECHNICAL_REQUIREMENT_SHEET.md) menetapkan kontrak data, skenario kegagalan, pengujian, dan rilis.
