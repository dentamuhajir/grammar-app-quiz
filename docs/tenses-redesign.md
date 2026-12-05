# Tenses redesign

## Mockup

Preview statis tersedia di `mockups/grammar-drill/tenses.html`.

## Fase 1 — tema aplikasi

`src/tenses.css` menyelaraskan halaman `.page-explorer` dengan Practice: latar
netral hangat, panel putih, border tipis, bayangan lembut, pilihan aktif gelap,
rumus abu lembut, dan penanda sage/krem. Tema gelap dan pilihan accent pengguna
tetap didukung. Aturan kartu terang pada tema lama dikecualikan untuk Tenses.

Kontrol verbal/nominal/passive, subjek, verb/complement, time signal, tense,
aspect, dan keempat bentuk kalimat memakai komponen dan logika yang sama.
Timeline konseptual, larangan kombinasi tertentu, copy, audio, serta daftar
12 tense tetap tersedia. Kontrol mobile tetap memakai BottomSheet dan tab.
Susunan kontrol desktop dipertahankan pada fase ini; mockup bukan pengganti
engine atau pembatasan fitur produksi.

Validasi: 107 tes terkait lulus dan build produksi berhasil. Pemeriksaan browser
meliputi ketiga mode di Present/Past/Future, tema gelap, panel kontrol mobile,
serta lebar 320, 390, 768, 1024, dan 1440 px tanpa overflow horizontal atau
runtime exception. Screenshot di `output/tenses-redesign-phase1/`.

## Fase 2

Review susunan dan pengalaman eksplorasi setelah pengguna meninjau fase 1,
kemudian verifikasi akhir sebelum rilis. Belum dilakukan deploy pada fase 1.
