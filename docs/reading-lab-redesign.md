# Reading Lab — penerapan tema mockup

`src/readingLab.css` membatasi perubahan visual pada `.page-articles`: latar
netral hangat, panel putih, border tipis, sorotan sage/krem, pilihan frasa
aktif gelap, dan tombol aksi oranye. Theme gelap dan pilihan accent pengguna
tetap didukung. Kartu Reading Lab dikecualikan dari palet terang dark mode lama.

Desktop mempertahankan tiga kolom. Panel tengah transparan memuat teks asli
dalam kartu tersendiri; metadata dan footer ditempatkan di luar paragraf agar
isi bacaan tidak berubah. Panel kanan memakai judul Sentence guide atau
Practice from your text. Pada mobile, daftar kalimat muncul sebelum bacaan
setelah teks dibuka; kondisi awal tetap memprioritaskan formulir teks.

Implementasi analisis AI, cache, draft sesi, pengelompokan frasa tumpang tindih,
penilaian tag, navigasi ke materi dan kembali membaca tidak diubah. Alur
produksi tetap berfokus pada reader dan latihan tag yang berasal dari analisis.
Shortcut latihan lama yang tidak terlihat pada versi sebelumnya tidak diaktifkan
kembali, meskipun mockup memperlihatkan contoh Find & fix.

Validasi:

- Seluruh 242 tes lulus dan build produksi berhasil.
- Browser: contoh offline, pilih kalimat/frasa, tag benar, navigasi materi dan
  kembali membaca, serta teks asli yang tetap sama.
- Respons AI simulasi untuk teks sintetis: error, loading, retry, reuse cache,
  pemulihan draft dan analisis setelah reload. Tidak ada permintaan ke AI eksternal.
- Mode gelap dan lebar 320, 390, 768, 1024, 1440 px tanpa overflow horizontal
  atau runtime exception.

Screenshot aplikasi: `output/reading-lab-app/`.
Mockup review: `mockups/grammar-drill/reading-lab.html`.
Belum dilakukan deploy.

## Formulir Analyze text

Opsi Try an example dan kartu contoh di halaman awal dihapus. Tombol
Analyze text dengan badge AI berada dalam footer kotak teks, bersama penghitung
karakter. Tombol membuka teks dan langsung menganalisis kalimat pertama;
kalimat berikutnya tetap dipilih satu per satu. Teks bantuan menjelaskan alur
ini. Tombol tidak aktif untuk draft kosong atau saat analisis berlangsung.
Penanganan cache dan format contoh lama tetap kompatibel dengan sesi tersimpan.

52 tes articles/navigasi/i18n lulus dan build produksi berhasil. Tes baru
memastikan sumber yang baru ditempel dipakai untuk analisis pertama, cache
dipakai ulang, dan mengganti dokumen tidak menganalisis kalimat dokumen lama.
Browser memeriksa form pada 320–1440 px serta submit dengan API mock.
Screenshot: `output/reading-lab-analyze-text/`.
