# Reading Lab — mockup sebelum penerapan

Buka `reading-lab.html` langsung di browser atau dari `index.html`.
File terkait: `reading-lab.css`, `reading-lab.js`, `reading-lab-data.js`, dan
shared `tenses.css`. Google Font opsional dengan fallback sistem saat offline.

## Desain dan interaksi

Desktop memakai tiga kolom: bacaan/daftar kalimat, teks asli, dan penjelasan atau
latihan. Warna mengikuti Practice/Tenses/Playbooks: putih, netral hangat, krem,
sage, pilihan aktif gelap, dan aksi oranye. Tidak ada ikon dekoratif.
Tablet/mobile memakai susunan vertikal dengan tautan menuju panel penjelasan.

Contoh offline beserta penjelasan dan pertanyaan tag disalin dari modul aplikasi
`src/grammar/articles/reader.ts` serta `tagPractice.ts`: dua kalimat, empat
catatan grammar, dan lima pertanyaan tag. Frasa yang bertumpang tindih
dikelompokkan seperti pada aplikasi. Ini snapshot statis, bukan sinkronisasi.

Interaksi yang tersedia:

- Pilih kalimat dari teks atau daftar, lalu pilih kelompok frasa.
- Buka penjelasan, tautan materi, dan latihan tag berdasarkan catatan contoh.
- Periksa tag, coba ulang, buka penjelasan, lewati/lanjut, dan ulangi latihan.
- Buka teks sendiri untuk preview layout, dengan pemisahan kalimat lokal.
  Spasi dan pergantian baris dipertahankan dalam teks yang ditampilkan.
- Find & fix berupa satu contoh koreksi `have spoken` menjadi `has spoken`.
- Terang/gelap, dialog native dengan Escape/fokus, serta layout responsif.

Tidak ada permintaan AI, penyimpanan teks, audio, atau cache produksi. Untuk
teks sendiri, panel menjelaskan bahwa analisis belum tersedia dalam mockup.
Tautan materi membuka mockup Practice/Tenses tanpa mengatur filter tujuan.
Find & fix adalah contoh tampilan, bukan deck latihan produksi.

Validasi browser: lima soal tag selesai, pilihan frasa, jawaban salah/reveal,
teks sendiri, serta koreksi Find & fix diperiksa tanpa runtime exception.
Tidak ada overflow horizontal pada 320, 390, 768, 1024, dan 1440 px.
Screenshot berada di `output/reading-lab-mockup/` pada root repo.
Kode aplikasi React belum diubah untuk mockup ini.

## Fase setelah review mockup

1. **Penerapan tema:** panel bacaan, teks asli, sorotan frasa, penjelasan,
   formulir teks, dan latihan memakai style yang selaras dengan menu lain.
   Pertahankan analisis AI, cache, draft, teks asli, dan navigasi materi.
2. **Penyempurnaan dan verifikasi alur:** periksa perpindahan kalimat/frasa,
   latihan tag serta Find & fix, status kosong/loading/error, pemulihan draft,
   tautan Practice/Tenses dan kembali membaca, mobile, dark mode, dan keyboard.
   Jalankan tes yang relevan serta build sebelum rilis.

Mockup adalah langkah review sebelum dua fase implementasi ini. Belum deploy.
