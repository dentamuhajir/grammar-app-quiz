# Panduan perubahan Sentence Practice

- Gunakan komponen dan gaya bahan kalimat yang sudah ada agar seluruh fokus latihan terlihat konsisten.
- Sajikan bahan sebagai bagian bermakna seperti subjek, kata kerja, pelengkap, dan keterangan waktu. Pertahankan frasa yang perlu dipahami bersama, misalnya “some books”.
- Untuk kalimat yang terdiri dari beberapa klausa, tampilkan tiap klausa sebagai kelompok berlabel, misalnya “Syarat” dan “Hasil”. Gunakan warna dan tanda pemisah yang sudah digunakan Sentence Practice.
- Pastikan petunjuk menampilkan informasi yang diperlukan untuk menentukan jawaban, termasuk tense, jenis, dan bentuk ketika relevan.
- Saat menambahkan fokus atau filter, pastikan soal yang dihasilkan mengikuti pilihan pengguna dan pemeriksa menerima variasi jawaban yang didukung.

# Panduan multi-bahasa (EN & ID)

- Semua fitur baru, kontrol UI, petunjuk, dan penjelasan wajib mendukung bahasa Inggris (`en`) dan bahasa Indonesia (`id`) sejak awal melalui `src/i18n` (`useLocale`, `Locale`, `LocalizedText`).
- Bahasa default untuk pengunjung baru adalah `en` (`DEFAULT_LOCALE = "en"`). Di mode `en`, sembunyikan terjemahan/padanan bahasa Indonesia agar pengalaman belajar tetap bersih.
