# Grammar Drill — Review Produk dan Backlog

**Ditinjau** · [www.grammardrill.online](https://www.grammardrill.online/) · 3 Desember 2026

## Keputusan produk

Grammar Drill sudah layak dibagikan untuk uji coba. Playbooks memperlihatkan bagaimana beberapa pola grammar bekerja dalam satu percakapan. Tenses Explorer memvisualisasikan waktu dan aspek. Sentences dan Topics sudah memberi koreksi yang spesifik pada sampel yang diuji. Kekurangan utamanya ada pada **alur pengguna baru, akurasi beberapa penjelasan, dan latihan memilih pola tanpa diberi tahu nama tense-nya**.

Arah yang saya sarankan adalah **latihan grammar untuk menulis dan menjawab dalam situasi sehari-hari dan kerja**. Jadikan Playbooks pintu masuk berdasarkan situasi. Gunakan drill untuk memperbaiki bagian yang masih sulit. Selesaikan satu perjalanan belajar dari contoh sampai revisi sebelum memperluas katalog.

## Keputusan per fitur

| Fitur | Keputusan | Pekerjaan berikutnya |
| --- | --- | --- |
| **Playbooks** | **Pertahankan dan perluas.** Ini fitur paling kuat. | Mulai dari **Job Interview**. Sesudah contoh dan Reflex Quiz, minta jawaban tanpa petunjuk tense, beri feedback dan kesempatan revisi, lalu lanjutkan ke roleplay. |
| **Sentences** | **Pertahankan. Perbaiki feedback dulu.** | Betulkan label fungsi kata. Terus gunakan Starter untuk latihan membentuk kalimat. Tambah soal yang meminta pengguna memilih pola berdasarkan situasi. |
| **Tenses Explorer** | **Pertahankan dan perluas perbandingan.** | Prioritaskan Present Perfect vs Past Simple, Present Perfect vs Present Perfect Continuous, dan Past Perfect vs Past Simple. Pakai satu situasi yang sama agar perbedaan makna terlihat. Tautkan ke drill terkait. |
| **Topics** | **Pertahankan. Gabungkan aksesnya dengan Sentences di menu Latihan.** | Susun jalur dasar seperti subject–verb agreement, pertanyaan do/does, articles, dan modals. Tetap sediakan daftar 28 topik dan Mixed untuk pengguna yang ingin memilih sendiri. |
| **Stories — Free Writing** | **Pertahankan sebagai mode awal Stories.** | Utamakan prompt yang jawabannya berubah mengikuti pengalaman, seperti akhir pekan atau proyek terkini. Jadikan kata bantu dan pola opsional. Ajak pengguna merevisi satu kalimat setelah feedback. |
| **Stories — Grammar Missions** | **Pertahankan. Sederhanakan target dan hasil.** | Pakai satu target untuk Starter. Gunakan beberapa target jika masuk alami dalam cerita. Tampilkan pola yang terdeteksi dan saran revisi. Lepas angka relevansi dari ringkasan utama. |
| **Chat** | **Pertahankan Roleplay. Hubungkan dengan Playbooks.** | Buka skenario yang tepat langsung dari Playbook. Beri satu koreksi utama per giliran dan kesempatan menjawab ulang. Rapikan bahasa antarmuka. Turunkan prioritas Quick Practice dan Ask Questions. |
| **Article Lab** | **Pertahankan, pindahkan ke Alat Belajar.** | Pertahankan bedah frasa, contoh bawaan, dan tautan ke materi. Tunda perluasan sampai alur inti teruji. |
| **Background music** | **Keluarkan dari header.** | Pindahkan ke pengaturan jika tetap disediakan. |

**Takeout dari layar utama** · Kontrol musik, akses langsung ke Article Lab, dan pilihan Chat yang kurang relevan bagi sesi pertama. Uji penyederhanaan navigasi sebelum menghapus implementasinya. Susunan yang bisa dicoba adalah **Mulai Belajar · Latihan · Stories · Alat Belajar**. Tempatkan Roleplay di jalur Playbook yang sesuai.

## Backlog

### P0 — Akurasi materi dan feedback

- [ ] **Sentences.** Pada `Olivia runs fast`, Answer Analysis memberi label `Object / complement` untuk `fast`. Label yang tepat adalah `Adverb of manner`. Cek pula `They arrived early` dan `She reads books` agar aplikasi membedakan adverb dan objek.
- [ ] **Playbooks.** Di Career Goals pada Job Interview, ubah label `Tense` untuk `be going to / would like to` menjadi `Language pattern`. Cek istilah di keempat situasi pada Playbook tersebut.
- [ ] **Grammar Missions.** Sampel dengan `I was very stress` dan `my friends was angry` tetap mendapat **3/3 pola terdeteksi** dan **100% relevansi** dalam mode lokal. Ringkas menjadi **Pola misi ditemukan 3/3** dan **Perkiraan topik sesuai**. Jelaskan cakupan pemeriksaan di dekat hasil. Beri satu petunjuk revisi dan tawarkan Tutor AI untuk feedback tambahan.

### P1 — Satu sesi belajar dari awal sampai revisi

- [ ] **Hubungkan Job Interview dengan latihan dan roleplay.** Pakai `I’ve worked on several API integrations` untuk pengalaman umum dan `Last year, I built a reconciliation API` untuk pencapaian spesifik. Lalu minta pengguna bercerita tentang pengalamannya memakai API dengan satu contoh. Sediakan feedback, kesempatan revisi, dan tautan ke roleplay.
- [ ] **Buat tindakan utama untuk pengguna baru.** Uji **Mulai belajar** untuk jalur terpandu dan **Langsung latihan** bagi pengguna yang sudah tahu kebutuhannya.
- [ ] **Ulangi kesalahan dengan konteks baru.** Setelah salah memilih Past Simple atau Present Perfect, munculkan prompt baru yang menguji keputusan yang sama. Terima jawaban alternatif yang wajar ketika instruksi soal terbuka.

### P2 — Perluasan sesudah uji

- [ ] Terapkan alur yang sama pada **Work & Study Progress Update** dan **Daily Life & Weekend Catch-Up**.
- [ ] Tambah latihan untuk pola yang paling sering membuat pengguna salah.
- [ ] Perluas Article Lab, Chat, atau evaluasi lokal berdasarkan hambatan yang terlihat saat uji coba.

**Soal tetap dan dinamis** · Gunakan soal tetap yang dikurasi untuk contoh awal dan kasus yang rawan salah nilai. Gunakan soal dinamis untuk latihan ulang. Mengganti subjek menguji bentuk verba. Mengganti situasi dan tujuan komunikasi menguji pilihan grammar.

**Tunda untuk rilis berikutnya** · Penambahan banyak Playbook, bank topik besar, mode Chat baru, dan penggantian model AI. Fokuskan rilis pada satu alur yang bisa diselesaikan dan dipercaya.

## Patokan sebelum pindah ke .org

Pakai .online untuk mendapatkan masukan sekarang. Jadikan .org keputusan branding setelah alur yang ingin ditonjolkan sudah teruji.

1. **Ajak 3–5 orang mencoba lewat HP.** Minta mereka menemukan materi interview, menjawab satu pertanyaan, lalu merevisi jawabannya. Catat tempat mereka ragu, berhenti, atau meminta bantuan. Angka ini adalah usulan untuk uji awal.
2. **Cek pemahaman lewat soal kedua.** Beri konteks berbeda dan lihat apakah pengguna bisa memilih pola yang sesuai setelah membaca feedback.
3. **Cek alur utama dan klaim offline.** Uji tautan antarfitur, akurasi koreksi pada contoh utama, dan mode yang diklaim offline dengan koneksi dimatikan.
4. **Siapkan perpindahan domain.** Jika .org menjadi alamat utama, siapkan redirect dari .online. Uji dampak perubahan origin terhadap progres lokal, cache PWA, dan instalasi yang sudah ada.

## Cakupan audit

Audit mencakup sampel dari tujuh menu utama. Jawaban diuji di Sentences, Topics, dan Grammar Missions dengan Tutor AI dimatikan. Chat ditinjau dari skenario dan panduannya. Feedback AI, mikrofon, PWA offline, dan ketersediaan domain .org belum diverifikasi.
