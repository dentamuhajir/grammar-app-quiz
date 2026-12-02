# Status roadmap latihan komunikasi

Dicatat: 2 Desember 2026.

Catatan untuk melanjutkan pekerjaan setelah fokus Articles selesai. Dokumen ini mencatat status implementasi, bukan instruksi untuk langsung mengerjakan semua poin.

## Ringkasan

| No. | Pekerjaan | Status |
| --- | --- | --- |
| 1 | User mengajukan pertanyaan, follow-up, dan klarifikasi | Sudah diimplementasikan |
| 2 | Melengkapi Question Formation yang belum kuat | Pengayaan yang direkomendasikan belum dikerjakan |
| 3 | Memperkaya bantuan Stories dengan dialog dan deskripsi | Bantuan umum sudah diperkaya; dialog dan deskripsi indrawi belum |
| 4 | Latihan nada chat santai versus profesional | Latihan khusus belum dikerjakan |

## 1. Latihan bertanya — sudah

Lokasi: **Chat / Q&A → Latihan bertanya** (EN: **Ask questions**).

- Enam skenario: liburan, proyek, kafe, transportasi, acara sekolah, dan artikel tentang proyek masyarakat rekaan.
- Tiga tahap: pertanyaan pembuka → follow-up berdasarkan respons → klarifikasi detail yang belum jelas.
- AI menilai grammar, relevansi, dan kesesuaian dengan tujuan tahap, lalu membuat respons lawan bicara.
- Pertanyaan yang belum memenuhi tujuan dapat diperbaiki tanpa maju tahap.
- Bantuan dan bahasa feedback mengikuti EN/ID.
- Desktop memakai pola Roleplay: pilihan di kiri, latihan di tengah, analisis/bantuan di kanan. Latihan Singkat juga sudah mengikuti struktur tiga panel.
- Latihan Singkat tetap memakai pemeriksaan lokal; Roleplay dan Latihan Bertanya memakai AI.

Implementasi utama:

- [Antarmuka latihan bertanya](../src/ui/QuestionAskingPractice.tsx)
- [Integrasi pilihan mode dan Latihan Singkat](../src/ui/QAPractice.tsx)
- [Skenario dan bantuan per tahap](../src/grammar/qa/asking.js)
- [Instruksi dan validasi tutor](../server/asking.js)
- [Endpoint roleplay](../api/roleplay.js)

Validasi terakhir: 30 tes Q&A/roleplay lulus dan build berhasil. Respons penyedia AI diuji dengan mock. Pemeriksaan visual langsung di Chrome belum selesai karena akses Computer Use tidak diizinkan.

## 2. Question Formation — pengayaan belum dikerjakan

Fondasi yang sudah ada: Yes/No dan WH-questions, be/modal questions, subject versus object questions, question tags, dan indirect questions. Sentence Practice juga sudah mendukung bentuk pertanyaan; Playbooks memiliki contoh pertanyaan dalam konteks.

Pengayaan yang perlu dilanjutkan:

- [ ] Audit contoh dan soal yang ada sebelum menambah agar tidak duplikatif.
- [ ] Choice questions: memilih antara dua atau lebih pilihan.
- [ ] Negative questions beserta nuansa ekspektasi, konfirmasi, atau keheranan.
- [ ] Open-ended questions dan follow-up berdasarkan informasi yang baru diterima.
- [ ] Clarifying questions yang merujuk detail atau ungkapan tertentu.
- [ ] Latihan mengubah pertanyaan langsung menjadi permintaan informasi yang lebih sopan.
- [ ] Hubungkan materi yang sesuai dengan Latihan Bertanya dan Playbooks.
- [ ] Sediakan materi dan latihan dalam EN/ID.

Catatan: keberadaan pola di materi lama tidak berarti pengayaan di atas sudah selesai. Latihan Bertanya pada poin 1 sudah melatih pemakaiannya, tetapi belum otomatis memperbarui Grammar Topics.

## 3. Bantuan Stories — sebagian sudah

Yang sudah diimplementasikan:

- 14 topik tambahan; total 72 topik Menulis Bebas.
- Kerangka awal–pengembangan–penutup, awalan kalimat, bantuan sesuai jenis tulisan, dan contoh sesuai sejumlah topik.
- Tense, modal, penghubung, perasaan/refleksi, relative clauses, serta catatan kesalahan umum.
- Materi lanjutan dibuka sesuai kebutuhan; pola tetap opsional.
- Materi bantuan Menulis Bebas dan instruksi bahasa feedback tutor mengikuti EN/ID.

Yang belum dikerjakan dalam pengayaan berikutnya:

- [ ] Bantuan menulis dialog dan direct speech, termasuk tanda baca dan reporting verbs.
- [ ] Bantuan reported speech dalam konteks cerita, dengan tautan ke materi existing.
- [ ] Deskripsi indrawi: suara, penampilan, aroma, tekstur, dan suasana sesuai konteks.
- [ ] Penggunaan adjective/adverb untuk detail yang mendukung cerita.
- [ ] Ungkapan pembingkai cerita dan refleksi, misalnya “Looking back…”.
- [ ] Historical present sebagai materi lanjutan opsional jika diperlukan.

Hindari mewajibkan banyak tense atau modal sekaligus. Cerita sederhana dengan Past Simple tetap dapat diterima. Mode Misi Grammar belum sepenuhnya berbahasa Inggris.

Referensi: [panduan menulis](../src/grammar/story/writingGuides.ts), [pola tambahan](../src/grammar/story/writingHints.ts), dan [UI Menulis Bebas](../src/ui/PersonalStoryPractice.tsx).

## 4. Nada chat santai versus profesional — latihan khusus belum

Playbooks sudah memiliki sebagian ungkapan sopan dan konteks sosial/kerja. Belum ada latihan khusus yang sistematis untuk membandingkan dan mengubah register.

- [ ] Beri situasi, penerima pesan, dan tujuan yang jelas.
- [ ] Latihan memilih respons yang sesuai untuk teman, rekan kerja, dan konteks profesional.
- [ ] Latihan menulis ulang pesan tanpa mengubah maksudnya.
- [ ] Ajarkan softeners/hedging, permintaan, ketidaksetujuan, dan klarifikasi yang sopan.
- [ ] Bahas ellipsis, contractions, singkatan, dan ungkapan santai sesuai konteks; jangan menganggap semua bentuk informal sebagai kesalahan.
- [ ] Nilai kejelasan, kesesuaian nada, dan makna; terima variasi alami.
- [ ] Sediakan bantuan dan feedback EN/ID.

## Fokus saat ini: Articles

Pengayaan poin 2–4 menunggu kelanjutan pembahasan. Fokus pekerjaan saat ini adalah Article Lab.

Fase 1 sudah diimplementasikan:

- Workspace desktop tiga panel: daftar kalimat/teks di kiri, artikel utuh di tengah, penjelasan frasa di kanan; tampilan bertumpuk untuk mobile.
- Analisis hanya untuk kalimat yang dipilih, dengan dukungan EN/ID termasuk contoh offline.
- Hingga 40 hasil analisis disimpan secara lokal berdasarkan konteks dan bahasa; hasil kosong yang valid juga disimpan agar tidak dianalisis berulang.
- Draf, teks aktif, dan kalimat terpilih dipulihkan selama sesi tab.
- Bank soal bawaan dan Cari & Perbaiki dipindahkan ke “Latihan tambahan” yang tertutup secara default.
- Validasi: 23 tes Articles/i18n lulus, build produksi berhasil. Respons AI diuji dengan mock; pemeriksaan visual browser belum dilakukan.

Fase 2 sudah diimplementasikan:

- AI menghasilkan topicIds dan tenseIds dari katalog 28 Grammar Topics dan 12 tenses dalam permintaan analisis yang sama.
- Aplikasi memvalidasi ID lalu membuat tautan lokal ke materi; pemetaan tidak membutuhkan panggilan AI kedua.
- Satu frasa bisa terhubung ke beberapa materi. Label dan penjelasan spesifik tetap ditampilkan.
- Jika tidak ada kecocokan, penjelasan tetap tersedia tanpa memaksakan tautan.
- Tautan mengikuti EN/ID dan navigasi aplikasi. Saat kembali ke Articles, teks serta analisis dipulihkan dari penyimpanan fase 1.
- Analisis lama tetap dapat dibuka. User bisa memperbaruinya secara eksplisit untuk mendapatkan tautan materi; tidak ada pembaruan otomatis yang menghabiskan permintaan AI.
- Contoh offline juga memiliki tautan materi.
- Validasi: 25 tes Articles/i18n lulus dan build berhasil; respons penyedia AI diuji dengan mock.

Fase 3 sudah diimplementasikan:

- Pilihan “Baca & pahami” dan “Latihan tag” tersedia setelah teks dibuka.
- Latihan dibentuk secara lokal dari rentang frasa dan ID tag pada analisis kalimat tempelan; tidak mengambil soal dari bank bawaan.
- Ada soal tense dan topik grammar sesuai metadata yang tersedia. Pilihan diacak dan satu dari beberapa tag yang cocok dapat diterima.
- Anotasi dengan rentang identik digabung; tag dari anotasi yang tumpang tindih tidak dijadikan pengecoh yang dianggap salah.
- Kunci jawaban, penjelasan, dan tautan materi disembunyikan pada mode latihan sampai jawaban sesuai atau user membuka penjelasan setelah mencoba.
- User dapat mencoba ulang, melewati soal, melanjutkan ke tag berikutnya, mengulang latihan, atau memilih kalimat lain.
- Pemeriksaan jawaban dan pembuatan soal tidak memerlukan panggilan AI baru. Kalimat yang belum dianalisis tetap memerlukan analisis awal seperti fase 1.
- Analisis tanpa ID yang dikenali tidak dipaksakan menjadi soal. Hasil lama tetap bisa dibuka atau diperbarui secara eksplisit.
- Dukungan EN/ID, contoh offline, dan layout tiga panel tetap dipakai. Bank soal bawaan tetap menjadi latihan tambahan.
- Validasi: 27 tes Articles/i18n lulus dan build berhasil. Respons AI diuji dengan mock; pemeriksaan visual browser belum dilakukan.

User sudah meminta pengerjaan fase 1–3. Ketiganya sudah diimplementasikan; pekerjaan komunikasi pada poin 2–4 di atas tetap belum dilanjutkan.
