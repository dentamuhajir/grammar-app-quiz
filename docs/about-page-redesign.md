# About page — tema baru

Halaman `/about` memakai palet netral, bingkai tipis, kartu putih, bayangan
lembut, dan tipografi yang selaras dengan menu belajar. Badge merah diganti
badge lembut yang mengikuti accent. Warna Drill dan badge mengikuti preferensi
pengguna, termasuk highlight yang lebih terang di dark mode.

Hero menampilkan label halaman dan badge dalam satu baris fleksibel. Cerita
berada di kartu tersendiri; pendekatan belajar memakai tiga kartu responsif.
Bagian tujuan, informasi AI, kredit, email, GitHub, dan tautan kembali berlatih
dipertahankan. Seluruh teks cerita tetap sama, termasuk kebijakan konten About
yang menggunakan bahasa Inggris pada kedua rute locale.

Validasi: 40 tes i18n/deployment/navigasi lulus dan build produksi berhasil.
Browser memeriksa delapan kombinasi accent/light-dark, isi dan tautan, serta
320, 390, 768, 1024, 1440 px tanpa overflow horizontal atau runtime exception.
Prerender `/about/` dan `/id/about/` tetap memuat cerita, canonical, dan JSON-LD.

Screenshot: `output/about-page-redesign/`. Belum deploy.
