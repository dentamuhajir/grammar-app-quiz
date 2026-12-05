# Migrasi Topics ke Sentences

Keputusan produk dicatat pada 5 Desember 2026. Tahap 1 memetakan implementasi
yang tersedia sebagai dasar penggabungan navigasi, materi, dan latihan berikutnya.
Tahap 2 sudah menerapkan pemilih latihan bersama; migrasi URL dan penyatuan sesi
belum diterapkan.

## Keputusan dan cakupan

- Articles tetap tampil: analisis bacaan dan tautan materinya adalah bagian inti.
- Chat dan Stories disembunyikan dari navigasi pada tahap 2; bukan dihapus. Tombol
  lintas fitur yang membuka Chat/Stories, termasuk roleplay dari Playbooks, ikut
  diperhitungkan agar tidak menjadi pintu masuk yang tertinggal.
- Playbooks dan Tenses Explorer tetap tersedia. Nama Tenses belum diganti menjadi
  Grammar Map; Parts of Speech merupakan pengembangan terpisah.
- Sentences menjadi satu tempat latihan: Latihan Tense, Campuran Topik, dan 28
  topik dalam enam kelompok. Tense merupakan pengaturan relevan, bukan kategori
  yang harus ditempelkan ke setiap topik.
- Jenis tugas: isian, susun, dan transformasi mengikuti dukungan materi. Mode
  Konteks/Terjemahkan pada Latihan Tense dipertahankan. Transformasi pasif saat ini
  berada dalam mode Susun; belum ada mode Transformasi terpisah.
- Bank terkurasi dan generator konstruksi tetap dipakai bersama. Fungsi engine
  umum menangani agreement/tense/auxiliary; modul topik menentukan konteks,
  kecocokan bahan, alternatif jawaban, dan analisis.
- Hide menu Chat tidak otomatis menghapus latihan inline **Coba pakai sendiri · AI**
  di kartu soal. Panel ini merupakan latihan penerapan pola, bukan navigasi ke
  halaman Chat. Perilakunya dipertahankan saat migrasi latihan, kecuali ada
  perubahan cakupan berikutnya.

## Hasil tahap 1

Katalog kanonis berada di [topicCatalog.ts](../src/grammar/topicCatalog.ts).
Inventaris yang membaca provider aktif berada di
[topicInventory.ts](../src/grammar/topicInventory.ts).
[Inventaris lengkap](topics-sentences-inventory.md) memuat kategori, pemetaan ID,
sumber bank, aturan materi dan bank, pola latihan yang bisa dipilih, filter per
pola, pemeriksa jawaban, serta batas cakupan untuk seluruh 28 topik.

Hasil audit: 15 fokus Sentence memiliki pemilik topik; dua topik lain mempunyai
kaitan langsung dengan Latihan Tense (Question Formation dan Passive Voice).
Sebelas topik lainnya belum mempunyai fokus Sentence khusus atau tautan latihan
umum yang dipetakan sebagai penggantinya. Isian mereka tetap menjadi latihan
awal yang dimigrasi; Agreement sudah memakai generator isian.

Bank tersimpan berisi 737 soal; stream aktif menggunakan 736. Perbedaannya satu
soal dasar Agreement yang digantikan generator, bukan dihapus dari sumber.
Generator Agreement memiliki 276 variasi yang dihitung terpisah. Jumlah variasi
Sentence tidak disamakan dengan jumlah kombinasi filter.

### Kontrak ID dan kompatibilitas

- Pertahankan 28 ID Topics sebagai ID topik kanonis. ID ini sudah disimpan pada
  hasil analisis Articles dan data Playbooks; perubahan navigasi tidak perlu
  memaksa analisis AI ulang.
- Petakan fokus lama ke topik: `gerundInfinitive` -> `gerunds`, `comparisons` ->
  `comparatives`, `relativeClause` -> `relatives`, `reasonClause` -> `conjunctions`.
- `frequencyAdverbs` adalah subtopik `adjectives`; `timePrepositions` adalah
  subtopik `prepositions`. Keduanya tidak menambah jumlah topik menjadi 30.
- General Practice -> entri **Latihan Tense**. Topics `all` -> entri
  **Campuran Topik**. Kedua entri tidak menjadi topik ke-29/30.
- Pemilik fokus bukan pernyataan seluruh aturan topik sudah tercakup. Misalnya,
  latihan preposisi waktu tidak menggantikan isian preposisi tempat/durasi.
- Label aturan materi dan bank bukan ID subpola baru. Gunakan ID pilihan yang
  sudah tersedia (Question Formation, Agreement, dan pola Sentence); stabilkan
  ID aturan tambahan saat filter baru benar-benar dikembangkan.

### Kontrak kemampuan latihan

- Ambil kombinasi sah dari provider terkait; jangan mengalikan daftar tense,
  jenis, dan bentuk yang diringkas dalam inventaris.
- Modals memakai fungsi/waktu/konteks; Conditionals memakai jenis conditional.
  Tense penjadwalan internal tidak boleh menjadi filter tense bebas.
- Fokus khusus saat ini hanya memakai Susun. Konteks/Terjemahkan tidak boleh
  ditawarkan untuk fokus baru hanya karena tersedia pada Latihan Tense.
- Isian mempertahankan `checkBasicsAnswer` dan jawaban alternatif eksplisit.
  Kalimat penuh mempertahankan `checkAnswer` beserta variasi yang didukung.
  Memindahkan menu tidak menyatukan kedua kontrak pemeriksaan secara otomatis.
- Materi tersedia dalam ID/EN melalui `getBasicsTopicGuide`. Gerund di Sentence
  memiliki `gerundGuide` yang mengikuti pilihan konstruksi. Keduanya dicatat
  agar materi lebih spesifik tidak hilang saat penggabungan.

## Migrasi koneksi pada tahap berikutnya

| Sumber | Referensi sekarang | Tujuan yang direncanakan |
| --- | --- | --- |
| Articles: Pelajari lebih lanjut | `topicIds` | Topik di Sentences dengan panduan terbuka |
| Articles: materi tense | `tenseIds` | Tenses Explorer pada tense yang sama |
| Playbooks: Pelajari topik | `kind: topic` | Topik di Sentences dengan panduan terbuka |
| Playbooks: Latihan | `kind: sentence` | Pemetaan fokus/subpola dan latihan yang tersedia |
| Playbooks: Pelajari tense | `kind: tense` | Tenses Explorer |
| Bookmark Topics lama | `/topics/:slug`, `/id/topics/:slug` dan alias | Topik dan bahasa yang sama di Sentences |
| Tautan Sentence lama | `/sentences/:focus` dan versi ID | Fokus/subtopik yang sama, bukan sekadar halaman utama |
| Preferensi Sentence | `grammar-drill.sentence-settings.v1` | Dibaca dan dipetakan tanpa membuang pengaturan yang masih valid |

Tautan materi dan tautan latihan mempunyai intent berbeda. Skema URL baru untuk
topik/subpola, jenis latihan, dan panel materi ditetapkan pada pekerjaan routing;
contoh URL dalam percakapan bukan kontrak URL yang sudah dirilis. Back/Forward,
reload, bahasa, posisi sumber bacaan/playbook, dan draft latihan perlu diuji.

### Titik kode yang perlu dimigrasi

| Lokasi | Perubahan tahap berikutnya |
| --- | --- |
| `src/ui/BasicsPractice.tsx`, `src/ui/SentenceSidebar.tsx`, `src/ui/SentenceFilters.tsx` | Memakai kategori/topik kanonis, mempertahankan pilihan pola, memisahkan jenis latihan dan pengaturan konstruksi |
| `src/App.tsx` | Menyatukan tujuan latihan, menyembunyikan Chat/Stories dan pintu masuknya, menghubungkan callback lintas fitur serta pemulihan layar asal |
| `src/ui/ArticleMaterialLinks.tsx` | Referensi topik membuka panduan Sentences; callback saat ini hanya mengenal basics/explorer |
| `src/ui/PlaybookPractice.tsx`, `src/grammar/playbooks.ts` | Mempertahankan intent Pelajari/Latihan dan memetakan ID topik/fokus lama |
| `src/grammar/articles/materialCatalog.js`, `.d.ts`, `api/article.js` | Menjaga konsistensi ID valid tanpa mengganti referensi pada analisis tersimpan |
| `src/routing.ts` | Parser, pembentuk tautan, alias lama, metadata, bahasa, dan tujuan topik/subpola/jenis latihan/panel materi |
| `src/grammar/sentencePreferences.ts` | Memetakan preferensi lama ke pilihan yang tetap sah |

Fallback `exitExplorer()` di `App.tsx` sudah diarahkan ke Sentences pada tahap 2
ketika tidak ada layar asal. Tombol kembali berlabel Grammar Topics dan fallback
navigasi lain tetap perlu diperiksa saat tujuan latihan disatukan.

## Hasil tahap 2

- [GrammarPracticePicker](../src/ui/GrammarPracticePicker.tsx) dipakai bersama
  sidebar Sentence, sidebar isian, dan panel pemilihan/pengaturan mobile.
  Pencarian mencakup label, deskripsi, kategori, ID topik, dan alias fokus lama.
- Latihan Tense dan Campuran Topik berada di atas enam kategori kanonis. Paket
  cepat hanya muncul pada Latihan Tense. General Practice memakai label baru
  Latihan Tense/Tense practice, termasuk pemilih fokus pada pengaturan lanjutan.
- Memilih topik mempertahankan jenis latihan bila tersedia. Jika topik tujuan
  belum mempunyai fokus susun, pemilih membuka isian yang sudah ada. Pilihan
  Isian/Susun hanya ditampilkan sesuai kemampuan topik; preposisi waktu dan
  frequency adverbs diberi keterangan fokus susun yang spesifik.
- Passive Voice dan Question Formation mempunyai pintasan ke Latihan Tense
  dengan filter pasif atau pertanyaan langsung Yes/No dan WH. Ini tetap memakai
  provider umum; bukan klaim transformasi seluruh aturan kedua topik.
- Pengaturan tense/jenis/bentuk tetap mengikuti konstruksi. Modals memakai
  fungsi dan waktu/konteks; Conditionals memakai jenis conditional. Fokus khusus
  tetap Susun, sedangkan Konteks/Terjemahkan tersedia di Latihan Tense.
- Menu desktop/mobile tidak lagi menampilkan Chat/Stories. Tombol roleplay dari
  Playbooks tidak ditampilkan di App. Articles, Tenses, Playbooks, serta latihan
  inline Coba pakai sendiri tetap tersedia. URL langsung Chat/Stories tetap
  dikenali untuk kompatibilitas; fitur disembunyikan, tidak dinonaktifkan.
- Pemilih menghubungkan komponen latihan yang sudah ada melalui callback App.
  URL masih `/topics/...` untuk isian dan `/sentences/:focus` untuk susun. Menu
  Topics terpisah tetap tersedia sampai tahap 5. Pergantian Isian/Susun masih
  mengikuti siklus mount/sesi lama; penyatuan state dan pemulihan draft lintas
  jenis latihan adalah pekerjaan tahap 3, routing dan tautan materi tahap 4.

Verifikasi tahap 2 pada 5 Desember 2026: seluruh `npm test` lulus (215 tes),
TypeScript dan build produksi berhasil, audit inventaris tetap cocok. Enam tes
navigasi baru mencakup kedua bahasa, pencarian alias, pemilihan jenis latihan,
desktop/mobile, hide menu/CTA, fallback Tenses, dan pintasan filter terkait.
Chrome headless lokal memeriksa tampilan pada 1440x1000 dan 390x844, perpindahan
Susun/Isian, panel mobile, kapitalisasi label, ukuran input pencarian, serta menu
Lainnya. Pada sampel tersebut tidak ditemukan scroll horizontal. Pemeriksaan ini
menggunakan profil sementara terpisah, tanpa mengubah profil browser pengguna.

## Urutan tahap dan batas selesai

| Tahap | Hasil | Status |
| --- | --- | --- |
| 1. Katalog dan pemetaan | 28 topik, enam kategori, 15 fokus, materi/provider/filter, kaitan lintas fitur dan tes konsistensi | Selesai |
| 2. Struktur Sentences | Sidebar terpadu, pengaturan relevan, label Latihan Tense; hide Chat/Stories diterapkan bersama navigasi | Selesai |
| 3. Integrasi latihan | Bank/generator/materi terhubung; state soal, hint, reveal, analisis, audio, skor, dan mode lama dipertahankan | Belum dikerjakan |
| 4. Routing dan koneksi | Tautan Articles/Playbooks, alias URL lama, preferensi, panel materi dan bahasa | Belum dikerjakan |
| 5. Verifikasi dan rilis | Tes perilaku, link, desktop/mobile, keyboard, metadata dan build; menu Topics terpisah dilepas setelah lolos | Belum dikerjakan |
| 6. Perluasan dinamis | Generator konstruksi diperluas menurut kesiapan data/checker | Belum dikerjakan |

Tahap 1 hanya menambahkan katalog dan inventaris. Pada tahap 2, kategori katalog
mulai dipakai UI; kontrak bank, generator, checker, dan API Articles tetap sama.
Katalog belum menjadi pengganti routing lama.

## Memeriksa dan memperbarui inventaris

```powershell
npm run topics:audit
npm test -- topic-catalog
npm run typecheck
```

Saat sumber materi berubah, jalankan `npm run topics:audit -- --write`, periksa
perubahan dokumen, lalu jalankan audit lagi. Audit membaca kode lokal tanpa
memanggil AI atau mengacak sesi pengguna. Tes katalog memastikan seluruh topik,
referensi Articles/Playbooks, sumber soal, batas modal/conditional, dan kombinasi
bank dapat ditelusuri. Tes ini bukan verifikasi visual browser.

Verifikasi tahap 1 pada 5 Desember 2026: audit inventaris cocok dengan kode,
enam tes katalog lulus, seluruh `npm test` lulus (209 tes), `npm run typecheck`
lulus, dan build produksi berhasil. UI tidak diubah pada tahap ini, sehingga
pemeriksaan visual sidebar baru dilakukan setelah implementasi tahap 2.
