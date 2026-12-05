# Practice redesign — tahap 1

Buka `index.html`, lalu pilih **Open the Practice mockup**, atau buka
`practice.html` langsung. Kedua halaman bisa dibuka lewat `file://` tanpa npm.
Simpan `practice.css` dan `practice.js` di folder yang sama.

Mockup mengikuti referensi gambar: panel putih, latar netral hangat, border tipis,
bayangan lembut, navigasi aktif gelap, dan tombol utama oranye. Tema gelap tersedia.
Di layar kecil, topik dan panduan memakai dialog native yang mendukung Escape/fokus.

Interaksi preview: search, kategori, quick packs, filters, Isian/Susun, Shuffle,
Skip, contoh jawaban, Guide/Answer analysis, close/reopen guide, dan terang/gelap.
28 nama topik ditampilkan; contoh hanya tersedia untuk Tense practice (dua soal)
dan Articles. Topik lain menggunakan contoh tense yang sama. Packs dan sentence
form hanya ilustrasi kontrol; tidak mengubah bank soal. Check memperlihatkan
contoh dan membuka analisis, bukan menilai jawaban. Tidak ada API atau AI.

Contoh nominal membedakan **Were my parents…?** dan **Was Emma…?**. Panduan
membahas keadaan di masa lalu, bukan rumus verbal yang tidak sesuai nominal.

Font Inter dimuat dari Google Fonts bila online, dengan fallback sistem bila offline.
Aplikasi React dan halaman produksi tidak diubah pada tahap ini. Tahap 2 adalah
integrasi desain ke komponen aplikasi; tahap 3 verifikasi perilaku menyeluruh.
