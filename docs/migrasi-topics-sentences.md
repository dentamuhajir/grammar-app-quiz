# Migrasi Topics ke Sentences

Keputusan produk dicatat pada 5 Desember 2026. Tahap 1 memetakan implementasi
yang tersedia sebagai dasar penggabungan navigasi, materi, dan latihan berikutnya.
Tahap 3 menyatukan sesi dan menu utama Sentences. Tahap 4 sudah memigrasikan URL
serta intent tautan materi dari Articles dan Playbooks. Tahap 5 memfinalkan nama
menu menjadi Practice dan Reading Lab serta menuntaskan verifikasi lokal rilis.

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
- Sesuai perubahan keputusan pengguna pada tahap 3, menu Topics terpisah sudah
  disembunyikan sekarang. Penghapusan menu tidak lagi menunggu tahap 5; alamat
  Topics lama tetap dikenali untuk kompatibilitas.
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
ketika tidak ada layar asal. Tombol kembali ke latihan juga memakai nama Sentences.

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
  Pada akhir tahap 2, menu Topics dan siklus mount/sesi masih terpisah. Keadaan
  ini sudah diganti oleh penyatuan menu dan sesi pada tahap 3; routing dan
  intent tautan materi tetap dijadwalkan pada tahap 4.

Verifikasi tahap 2 pada 5 Desember 2026: seluruh `npm test` lulus (215 tes),
TypeScript dan build produksi berhasil, audit inventaris tetap cocok. Enam tes
navigasi baru mencakup kedua bahasa, pencarian alias, pemilihan jenis latihan,
desktop/mobile, hide menu/CTA, fallback Tenses, dan pintasan filter terkait.
Chrome headless lokal memeriksa tampilan pada 1440x1000 dan 390x844, perpindahan
Susun/Isian, panel mobile, kapitalisasi label, ukuran input pencarian, serta menu
Lainnya. Pada sampel tersebut tidak ditemukan scroll horizontal. Pemeriksaan ini
menggunakan profil sementara terpisah, tanpa mengubah profil browser pengguna.

## Hasil tahap 3

- [PracticeWorkspace](../src/ui/PracticeWorkspace.tsx) dimiliki satu instance App.
  Komponen isian dan kalimat penuh memakai penyimpanan sesi yang sama, sementara
  generator dan checker tetap mengikuti kontrak masing-masing.
- Snapshot isian dipisahkan menurut topik dan pilihan pola pertanyaan. Snapshot
  kalimat penuh dipisahkan menurut filter sah dan mode Susun/Konteks/Terjemahkan.
  Urutan array filter tidak membuat sesi lain jika pilihan efektifnya sama.
- Soal kanonis, posisi siklus generator, urutan cue acak, draft, hasil, status
  reveal, petunjuk yang tersedia, serta panel materi/analisis desktop dipulihkan
  saat kembali. Modal mobile dan playback tidak dibuka/diputar otomatis.
- Pengaturan terakhir per fokus dipulihkan ketika berpindah topik. Menerapkan
  konfigurasi yang sama mempertahankan soal; Next/Skip memajukan siklus. Reset
  tetap mengembalikan filter ke paket Dasar, tanpa menghapus progres bersama.
- Hitungan selesai dan streak tersedia pada kedua jenis latihan, desktop dan
  mobile. Benar menambah selesai/streak; salah dan skip soal belum selesai
  memutus streak; reveal menambah selesai dan memutus streak. Input kosong tidak
  mengubah progres. Identitas kemunculan soal mencegah hitungan ganda ketika soal
  selesai dibuka lagi, termasuk setelah mengerjakan soal lain.
- Draft dan riwayat latihan inline AI mengikuti identitas soal asal. Permintaan
  yang masih berjalan dibatalkan saat komponen ditinggalkan; respons terlambat
  tidak menimpa sesi yang dipulihkan. Membuka kembali prompt yang sudah ada
  tidak membuat permintaan pembuka baru.
- Menu utama hanya menampilkan Sentences, Playbooks, Tenses, dan Articles.
  Sentences tetap ditandai aktif saat mengerjakan isian. Navigasi kembali ke
  Sentences dari fitur lain melanjutkan jenis latihan/topik terakhir. Menu mobile
  memiliki Sentences dan pemilih fitur lain, tanpa slot Topics yang kosong.
- Alamat `/topics/...` tetap membuka isian di workspace Sentences. Parser URL,
  alias, metadata kanonis, dan intent Pelajari/Latihan pada tautan lama belum
  dimigrasi ke skema baru; bagian itu tetap tahap 4.

Penyimpanan sesi berlaku selama instance App/tab tetap hidup. Reload atau menutup
tab memulai sesi baru; preferensi browser tetap berlaku. Closure generator dan
identitas objek soal tidak diserialisasi ke localStorage. Ini membatasi pemulihan
draft tahap 3 pada navigasi di dalam aplikasi, bukan pemulihan setelah reload.

Tes integrasi mencakup pemulihan dua draft pada topik yang sama, hasil/hint,
reveal/skip, hitungan tanpa duplikasi, pengaturan modal, pilihan pola pertanyaan,
Konteks/Terjemahkan, konfigurasi identik, kembali dari Playbooks, draft inline AI,
serta filter pintasan pasif yang benar-benar diterapkan. Pemeriksaan Chrome lokal
pada 1440x1000 dan 390x844 memverifikasi menu tunggal, draft/progres setelah
perpindahan jenis latihan, navigasi mobile dua kolom dan pintasan pasif. Tidak
ditemukan scroll horizontal atau exception runtime pada skenario tersebut.

Verifikasi tahap 3 pada 5 Desember 2026: seluruh `npm test` lulus (221 tes),
TypeScript/build produksi berhasil, dan audit inventaris cocok dengan provider
yang aktif. Enam tes baru pada suite navigasi menguji sesi bersama dan identitas
soal di atas. Menu tunggal diuji pada kedua bahasa, desktop, dan mobile.

## Hasil tahap 4

Seluruh tautan baru dibuat melalui [routing.ts](../src/routing.ts) dan
[practiceRoutes.ts](../src/practiceRoutes.ts), memakai pemilik topik pada katalog.
Nama mode internal `basics`, ID topik/fokus, dan format preferensi v1 tetap sama.

| Tujuan | Contoh URL EN |
| --- | --- |
| Latihan Tense | `/` (alias `/sentences` tetap diterima) |
| Campuran Topik | `/sentences/mixed` |
| Isian topik | `/sentences/articles/fill-in` |
| Susun kalimat topik | `/sentences/modals/build` |
| Susun dalam cakupan subtopik | `/sentences/prepositions/build/time-prepositions` |
| Materi topik | `/sentences/articles/fill-in?view=guide` |

Versi Indonesia memakai awalan `/id`. Base path GitHub Pages tetap didukung.
`/topics/:topic`, `/basics/:topic`, dan `/sentences/:focus` lama dibuka sesuai
jenis latihan asal, lalu alamat dinormalisasi dengan `history.replaceState`.
Contoh: `/sentences/modals` lama tetap menuju Susun, sementara `/topics/modals`
menuju Isian. Alias camelCase tetap dikenali. Topik tanpa provider Susun jatuh
ke Isian topik yang sama. Normalisasi ini berlangsung di aplikasi, bukan HTTP
redirect dari server.

- **Pelajari** dari Articles/Playbooks membuka materi topik melalui `view=guide`:
  panel pendamping di desktop, sheet di mobile. **Latihan** dari Playbooks
  membuka provider Susun yang sesuai. Referensi tense tetap membuka Tenses
  Explorer. Seluruhnya juga mempunyai `href` untuk dibuka di tab baru.
- Tombol kembali ke Articles/Playbooks mempertahankan komponen sumber selama
  kunjungan materi: teks, kalimat/frasa terpilih, pencarian, tab, dan posisi
  sumber tidak diinisialisasi ulang. Membuka materi tidak meminta analisis AI
  baru. Kembali dari Explorer juga membawa opsi latihan asal.
- Filter yang diterapkan tersimpan pada query: tense, jenis/bentuk kalimat,
  pola, keluarga gerund, fungsi/waktu modal, serta Konteks/Terjemahkan. Pilihan
  pola pertanyaan Isian memakai `pattern`. URL yang berisi konfigurasi eksplisit
  mengungguli preferensi browser. Query tidak sah dibersihkan; filter memakai
  validator yang sama dengan preferensi.
- Pergantian bahasa mempertahankan konfigurasi, intent materi, dan draft sesi.
  Back/forward memulihkan konfigurasi beserta draft terkait. Parameter lain dan
  hash dipertahankan, sedangkan parameter latihan lama dibersihkan saat pindah
  fitur. Menutup materi atau memajukan soal menghapus `view=guide`.
- Metadata canonical/hreflang mengikuti jalur Sentences baru, tanpa varian
  query materi/filter. Referensi `topicIds`/`tenseIds` Articles dan jenis tautan
  Playbooks tetap menggunakan ID lama yang valid; API/cache tidak dimigrasi atau
  dianalisis ulang.

Reload tetap memulai sesi soal baru. Konfigurasi pada URL dipulihkan, tetapi
draft, closure generator, serta tombol kembali ke sumber hanya berlaku pada
instance aplikasi yang masih hidup. Ini bukan penyimpanan riwayat lintas tab.

Verifikasi tahap 4 pada 5 Desember 2026: seluruh `npm test` lulus (228 tes),
TypeScript/build produksi berhasil, dan audit inventaris tetap cocok: 28 topik,
15 fokus, 737 soal tersimpan. Tujuh tes baru mencakup alias lintas bahasa/base,
roundtrip konfigurasi, query tidak sah, materi desktop/mobile, history/draft,
return Playbooks, serta return Articles tanpa request AI. Chrome lokal terpisah
pada 1440x1000 dan 390x844 memeriksa normalisasi, intent materi, locale/draft,
history, reload pola pertanyaan, metadata dan koneksi sumber. Tidak ditemukan
overflow horizontal atau exception runtime pada skenario tersebut. Tahap 5
tetap mencakup pemeriksaan rilis yang lebih luas.

## Hasil tahap 5

Nama menu akhir adalah **Practice → Tenses → Playbooks → Reading Lab**. Desktop
memakai urutan tersebut; menu fitur tambahan mobile memakai Tenses, Playbooks,
Reading Lab. Label tooltip, panel pilihan, tombol kembali, judul Reading Lab,
metadata, dan deskripsi PWA disesuaikan. Materi grammar Articles (a/an/the) tetap
bernama Articles. URL `/sentences/...` dan `/articles` tetap berlaku.

Hanya ikon Reading Lab yang diganti menjadi dokumen dengan kaca pembesar. Ikon
pensil Practice, jam Tenses, dan buku Playbooks dipertahankan.

Temuan pemeriksaan yang diperbaiki:

- BottomSheet memindahkan fokus ke kontrol pertama, menjaga Tab/Shift+Tab di
  dialog teratas, menutup dengan Escape, dan mengembalikan fokus ke pembuka yang
  masih tersedia. Ini juga berlaku pada materi dengan `closeButtonOnly`;
  pembatasan backdrop/gestur tetap mengikuti pilihan komponen.
- Build GitHub Pages menghasilkan fallback `404.html` yang mengarahkan ke root
  dan memulihkan URL sebelum aplikasi dirender. Path, query dan hash dipertahankan;
  origin dan base diperiksa sehingga tujuan eksternal/di luar base tidak diterima.
  Vercel tetap memakai rewrite yang sudah ada.

Verifikasi lokal pada 5 Desember 2026:

| Pemeriksaan | Hasil |
| --- | --- |
| Seluruh tes otomatis | 229 lulus; mencakup pemulihan URL statis dan urutan/nama menu |
| Audit materi | Cocok: 28 topik, 15 fokus, 737 soal tersimpan |
| Build | TypeScript dan build produksi root/GitHub Pages berhasil |
| Seluruh rute latihan | 28 Isian + 15 Susun dalam EN/ID dirender dari aset produksi |
| Tampilan | Lebar 320, 390, 768, 1024, 1440; empat fitur utama; tanpa overflow horizontal pada sampel |
| Keyboard | Radio dengan tombol panah, aktivasi Enter, Tab/Shift+Tab dialog, Escape dan pemulihan fokus lulus |
| Bahasa, tema, sumber | Draft setelah ganti bahasa; kembali dari materi ke sumber; history; terang/gelap lulus |
| Metadata | Canonical dan hreflang pada 56 halaman Isian mengikuti bahasa/jalur baru |
| Deep link | Alias lama, query/hash, reload pola pertanyaan dan fallback static hosting lulus |
| Offline | Service worker dari build membuka deep link Isian dengan materi tanpa jaringan |

Pemeriksaan Chrome memakai profil sementara terpisah dan server lokal untuk build
root serta simulasi static hosting dengan base `/grammar-app-quiz/`. Tercatat 121
pemeriksaan halaman, tanpa exception runtime atau request API AI. Peninjauan
screenshot mencakup menu baru, Reading Lab terang/gelap dan latihan mobile.

Implementasi dan verifikasi lokal tahap 5 selesai; deployment produksi belum
dijalankan. Tahap 6 merupakan pengembangan generator lanjutan dan tidak menghalangi
rilis migrasi ini. Draft/closure soal tetap hanya bertahan selama instance App hidup,
sesuai batas penyimpanan sesi pada tahap 3–4.

## Urutan tahap dan batas selesai

| Tahap | Hasil | Status |
| --- | --- | --- |
| 1. Katalog dan pemetaan | 28 topik, enam kategori, 15 fokus, materi/provider/filter, kaitan lintas fitur dan tes konsistensi | Selesai |
| 2. Struktur Sentences | Sidebar terpadu, pengaturan relevan, label Latihan Tense; hide Chat/Stories diterapkan bersama navigasi | Selesai |
| 3. Integrasi latihan | Sesi/draft/progres bersama, materi/checker/provider tetap sesuai, mode lama dipertahankan, menu Sentences tunggal | Selesai |
| 4. Routing dan koneksi | Tautan Articles/Playbooks, alias URL lama, preferensi, panel materi dan bahasa | Selesai |
| 5. Verifikasi dan rilis | Nama/urutan menu, ikon Reading Lab, perilaku/link, desktop/mobile, keyboard, metadata, build dan static fallback | Verifikasi lokal selesai; siap rilis, belum deploy produksi |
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
