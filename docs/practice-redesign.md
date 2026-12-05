# Practice redesign

## Tahap 1 — mockup

Preview statis tersedia di `mockups/grammar-drill/index.html` dan
`mockups/grammar-drill/practice.html`.

## Tahap 2 — integrasi React

Desain diterapkan pada latihan Susun dan Isian: sidebar fokus, area soal,
composer jawaban, panel panduan, dan navigasi aktif. CSS di `src/practice.css`
dibatasi oleh `.practice-redesign`. Halaman fitur lain tetap memakai stylenya.
Practice dikecualikan dari aturan kartu terang pada dark theme lama.

Desktop memakai tiga kolom mulai 1024 px. Mobile mempertahankan settings dan
materi dalam BottomSheet. Tombol Guide/Materi membuka panduan melalui alur yang
sama dengan tautan materi sebelumnya. Engine, pemeriksaan jawaban, routing,
filter, dan penyimpanan draft tetap memakai implementasi yang ada.

Validasi: 240 tes lulus, build produksi berhasil, browser tidak melaporkan
runtime exception, dan tidak ada overflow horizontal pada 320, 390, 768, 1024,
serta 1440 px. Screenshot review di `output/practice-redesign-stage2/`.
Tes tambahan memastikan membuka panduan mempertahankan draft pada desktop
dan mobile, baik Susun maupun Isian.

## Tahap 3 — penerimaan akhir

Review pengguna atas desain aktual dan pemeriksaan alur lengkap sebelum rilis.
Tahap 2 belum mencakup deploy.
