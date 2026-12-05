# Playbooks — mockup sebelum implementasi

Buka `playbooks.html` langsung di browser atau melalui `index.html`.
File memakai `playbooks.css`, `playbooks.js`, `playbooks-data.js`, dan shared
`tenses.css`. Font Google opsional dengan fallback sistem saat offline.

Desain mengikuti Practice/Tenses: panel putih, latar hangat, border tipis,
pilihan gelap, contoh sage, rumus abu lembut, serta catatan krem. Navigasi dan
tombol tidak memakai ikon dekoratif. Desktop memiliki tiga kolom: pustaka
skenario, materi situasi, dan latihan. Pada tablet/mobile panel disusun vertikal.

Snapshot materi Inggris berasal dari `src/grammar/playbooks.ts` beserta modul
yang diimpornya: 20 playbooks, 80 situasi, dan 100 pertanyaan kuis. Snapshot
disimpan sebagai data lokal; bukan sinkronisasi otomatis dengan aplikasi.

Interaksi tersedia:

- Search berdasarkan skenario/kategori/grammar dan ganti playbook.
- Lompat ke situasi, buka supporting grammar, ringkasan, dan tips.
- Quick quiz dengan penjelasan, skor, dan ulangi.
- Tab Roleplay dengan input pengguna dan contoh acuan statis. Tidak menilai
  jawaban dan tidak menghubungi AI; label preview terlihat di panel.
- Dialog layout Custom scenario; tombol generate dinonaktifkan. Input hanya
  berada dalam DOM selama halaman terbuka, tanpa penyimpanan atau pengiriman.
- Tema terang/gelap dan tampilan responsif.

Tidak ada audio dalam mockup ini. Grammar links membuka mockup Practice/Tenses
tanpa menerapkan filter tujuan. Reading Lab menuju indeks preview.
Tombol roleplay AI dan custom generation produksi tidak diubah.

Validasi browser: semua 20 playbooks dan 80 situasi dirender; 100 jawaban benar
dituntaskan hingga skor akhir. Pencarian, reset pencarian, input roleplay,
dialog/Escape, dan dark mode diperiksa tanpa runtime exception. Tidak ada
overflow horizontal pada 320, 390, 768, 1024, dan 1440 px.
Screenshot: `output/playbooks-redesign-mockup/` pada root repo.

## Rencana implementasi setelah review mockup

1. Terapkan tema pada komponen Playbooks yang ada, termasuk konten, contoh,
   panel roleplay, dialog custom, serta mobile dan dark mode. Pertahankan
   fitur, engine, dan hubungan materi dengan Practice/Tenses.
2. Sempurnakan alur yang disepakati dari review: perpindahan skenario, lompat
   situasi, posisi latihan/kuis, fokus/scroll, lalu pemeriksaan akhir.

Penempatan Quick quiz di panel samping adalah usulan mockup untuk direview.
Belum ada perubahan pada kode React atau deploy Playbooks.
