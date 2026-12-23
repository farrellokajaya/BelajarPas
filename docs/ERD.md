# ERD konseptual · BelajarPas

**Versi 0.1 · Draf · 23 Desember 2026**

Diagram ini menggambarkan hubungan data dalam satu halaman kuis sesuai Bagian 3A. Entitas di bawah dapat diwujudkan dengan data JavaScript dan kontrol HTML. Tidak diperlukan tabel database atau migrasi.

```mermaid
erDiagram
    SOAL ||--|{ OPSI : memiliki
    KATEGORI ||--|{ OPSI : mengelompokkan
    SESI ||--o{ JAWABAN : memuat
    OPSI ||--o{ JAWABAN : dipilih
    SESI ||--o| HASIL : menghasilkan
    KATEGORI ||--o{ HASIL : menentukan

    SOAL {
        int nomor PK
        string teks
    }
    OPSI {
        string id PK
        int nomorSoal FK
        string kodeKategori FK
        string teks
    }
    KATEGORI {
        string kode PK
        string label
        string tips
    }
    SESI {
        string tahap
    }
    JAWABAN {
        string idOpsi FK
    }
    HASIL {
        string kodeKategori FK
    }
```

## Cara membaca model

PK menandai pengenal unik dalam katalog. FK menunjukkan rujukan ke data lain. Sesi adalah halaman yang sedang terbuka. Hubungan sesi dengan jawaban dan hasil cukup diwakili oleh kepemilikan data di halaman tersebut, tanpa ID pelacakan.

| Data | Aturan | Masa pakai |
| --- | --- | --- |
| Soal dan opsi | Tepat 8 soal bernomor 1–8. Usulan 3 opsi per soal, masing-masing mewakili satu kategori berbeda. ID opsi unik di seluruh kuis. | Aset statis |
| Kategori | V, A, dan K masing-masing memiliki label serta tips yang tidak kosong. | Aset statis |
| Sesi | Satu tahap aktif, yaitu kuis, formulir, atau hasil. | Halaman aktif |
| Jawaban | 0–8 pilihan per sesi. Nomor soal diperoleh dari opsi. Pilihan baru pada soal yang sama menggantikan pilihan lama. | Sampai halaman dimuat ulang atau ditutup |
| Hasil | 0 atau 1 hasil per sesi. Kode kategori diperoleh dari [aturan skor](TECHNICAL_REQUIREMENT_SHEET.md#aturan-skor). | Dihitung saat formulir valid |

## Contoh penelusuran

Jika opsi `q2-v` merujuk ke soal 2 dan kategori V, pilihan itu memberi satu poin visual. Ketika pengguna menggantinya dengan `q2-a`, hanya pilihan auditori yang ikut dihitung. Skor dihitung ulang dari delapan pilihan terakhir.

Nama dan email contoh hanya menjadi syarat tampilan hasil. Keduanya berada sementara di kolom formulir dan dikosongkan setelah validasi berhasil. Tidak ada entitas pengguna, riwayat kontak, atau hubungan antara email dan kategori.
