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

## Navigasi situasi dan ringkasan

Navigasi situasi dipindahkan dari bagian bawah sidebar ke `In this playbook`
di kolom materi, setelah Quick Cheat Sheet & Tips. Chip membungkus teks yang
panjang, menunjukkan pilihan aktif, dan menuju kartu terkait. Desktop hanya
menggulir kolom materi; mobile menggulir halaman. Reduced motion dihormati.

Tabel cheat sheet diganti kartu per situasi pada kedua layout. Setiap kartu
memisahkan judul, pola utama, rumus, serta pola pendukung dengan label yang
jelas. Bagian pola makna dan tips memakai kartu dengan padding dan jarak
konsisten. Container query menyesuaikan kolom menurut lebar panel materi.
Seluruh materi tetap dipertahankan.

38 tes navigasi/i18n lulus dan build produksi berhasil. Browser memeriksa
ringkasan pada seluruh 20 playbooks, scroll kolom materi, theme gelap, dan lebar
320, 390, 768, 1024, 1440 px tanpa overflow atau konten kartu terpotong.
Screenshot: `output/playbooks-summary-update/`.
