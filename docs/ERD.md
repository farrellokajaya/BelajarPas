# ERD konseptual · BelajarPas

**Versi 0.2 · Implementasi per 25 Desember 2026**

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
        string idSoal PK
        string teks
    }
    OPSI {
        string idSoal PK, FK
        string kodeKategori PK, FK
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
        string idSoal FK
        string kodeKategori FK
    }
    HASIL {
        string kodeKategori FK
        int skorV
        int skorA
        int skorK
    }
```

## Cara membaca model

PK menandai pengenal unik dalam katalog. FK menunjukkan rujukan ke data lain. Sesi adalah halaman yang sedang terbuka. Hubungan sesi dengan jawaban dan hasil cukup diwakili oleh kepemilikan data di halaman tersebut, tanpa ID pelacakan.

| Data | Aturan | Masa pakai |
| --- | --- | --- |
| Soal dan opsi | [Delapan soal](../public/questions.js) ber-ID `q1` hingga `q8`. Pasangan ID soal dan kode kategori mengidentifikasi satu opsi. Setiap soal memiliki opsi V, A dan K. | Aset statis |
| Kategori | V, A, dan K masing-masing memiliki label serta tips yang tidak kosong. | Aset statis |
| Sesi | Dialog menampilkan soal, formulir atau hasil. | Sejak Mulai kuis sampai dialog ditutup atau halaman dimuat ulang |
| Jawaban | 0–8 pilihan per sesi. [app.js](../public/app.js) menyimpan satu kode kategori per ID soal dalam `Map`. | Sampai dialog ditutup atau halaman dimuat ulang |
| Hasil | 0 atau 1 hasil per sesi. Kode kategori diperoleh dari [aturan skor](TECHNICAL_REQUIREMENT_SHEET.md#aturan-skor). | Dihitung saat formulir valid dan dihapus ketika meninjau jawaban atau mengakhiri sesi |

## Contoh penelusuran

Saat pengguna memilih Visual di soal kedua, `answers.get("q2")` bernilai `"V"`. Jika pilihan berubah menjadi Auditori, nilai untuk kunci yang sama menjadi `"A"`. [scoreQuiz()](../public/scoring.js) menghitung ulang tiga skor dari delapan pilihan terakhir. Saat seri, urutan soal menentukan pemenang. Contohnya, `K V A A V K A V` menghasilkan `{ category: "V", scores: { V: 3, A: 3, K: 2 } }`.

Nama dan email contoh hanya menjadi syarat tampilan hasil. Keduanya berada sementara di kolom formulir dan dikosongkan setelah validasi berhasil. Tidak ada entitas pengguna, riwayat kontak, atau hubungan antara email dan kategori.
