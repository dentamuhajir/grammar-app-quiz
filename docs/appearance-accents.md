# Accent colors

Pilihan berurutan: Teal (default), Orange, Indigo, Rose. Pengguna tanpa
preferensi tersimpan mendapat Teal. Mode system/light/dark tetap independen.

Palet ditetapkan di `src/appearance.css`. Seluruh halaman redesign menggunakan
token accent yang sama. Indigo tidak lagi dikecualikan dari styling; warna
tombolnya benar-benar indigo. Orange mempertahankan tombol oranye dengan teks
gelap, sedangkan Teal/Indigo/Rose memakai tombol berwarna dengan teks putih.
Warna lembut, fokus, dan highlight dark mode disesuaikan untuk setiap accent.

Logo Drill mengikuti accent yang dipilih, termasuk About; dark mode memakai highlight accent yang lebih terang. Palet status benar/
salah dan catatan revisi dipisahkan dari pilihan accent agar maknanya stabil.

Preferensi lama yang masih didukung tetap dipakai. Amber dibaca sebagai Orange;
record lama tidak ditulis ulang hanya karena dibaca. Penyimpanan baru memakai
nilai Orange saat pengguna mengubah pengaturan. Preference Indigo tetap Indigo
dan kini menampilkan warna yang sesuai namanya. Nilai rusak/tidak dikenal
kembali ke Teal tanpa membuang mode valid yang tersimpan.

Validasi: 244 tes lulus dan build produksi berhasil. Browser memeriksa 32
kombinasi empat accent, empat menu utama, dan light/dark, serta default baru,
penyimpanan setelah reload, migrasi Amber, logo, dan mobile 320/390 px.
Screenshot: `output/accent-colors/`. Belum deploy.
