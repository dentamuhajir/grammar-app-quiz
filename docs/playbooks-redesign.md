# Playbooks redesign — penerapan mockup

`src/playbooks.css` menyelaraskan Playbooks dengan Practice dan Tenses: panel
putih, latar netral hangat, border tipis, aksen oranye, contoh sage, rumus abu
lembut, serta catatan krem. Style dibatasi pada `.page-playbooks`; theme gelap
dan pilihan accent pengguna tetap didukung. Halaman ini dikecualikan dari
aturan legacy yang mempertahankan kartu terang di dark mode.

Desktop mempertahankan pustaka skenario di kiri, materi di tengah, dan panel
latihan di kanan. Panel kanan hanya menyediakan AI Roleplay; Quick quiz
dihapus dari UI sesuai review pengguna. Pada mobile tersedia pencarian skenario
dan tab Peta Pola serta AI Roleplay. Roleplay tetap memakai komponen dan layanan
aplikasi yang sebenarnya; pindah tab mobile mempertahankan sesi yang aktif.
Memilih skenario berbeda memulai konten latihan untuk skenario baru.

Materi, audio, penanda grammar, tautan Practice/Tenses, ringkasan/tips, dan
penyimpanan/penghapusan Custom Scenario dipertahankan. Backend AI tidak diubah.
Ikon dekoratif dikurangi; kontrol fungsional seperti close/delete tetap ada.

Validasi: seluruh 242 tes lulus, termasuk integrasi Roleplay/Custom Scenario
dengan API mock. Tes baru memeriksa kuis, perpindahan aktivitas, pencarian pada
kedua layout, pergantian skenario, serta buka/tutup dialog custom. Setelah
penyempurnaan persistensi aktivitas mobile, 36 tes navigasi/i18n diperiksa ulang.
Setelah Quick quiz dikeluarkan dari UI, 36 tes navigasi/i18n lulus; tes navigasi
memastikan tidak ada kartu kuis pada kedua layout. Build produksi berhasil.
Pemeriksaan browser lokal pada implementasi awal mencakup pencarian desktop/
mobile, progres kuis, pergantian skenario, panel Roleplay, dialog custom,
dark mode, serta 320, 390, 768, 1024, dan 1440 px tanpa overflow horizontal
atau runtime exception. Browser QA tidak mengirim permintaan ke AI.

Screenshot aplikasi: `output/playbooks-redesign-app/`.
Mockup: `mockups/grammar-drill/playbooks.html`.
Belum dilakukan deploy.
