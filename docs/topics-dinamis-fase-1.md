# Topics dinamis fase 1

Fase 1 menetapkan kontrak pilot Subject–Verb Agreement untuk generator fase 2.
Katalog berada di [agreementBlueprint.ts](../src/grammar/basics/agreementBlueprint.ts).
Generator dari katalog ini sudah dipakai oleh latihan Topics melalui integrasi
fase 3. Bank terkurasi tetap tersedia untuk topik lain dan kasus agreement khusus.

## Perluasan fase 5

Agreement kini mendukung positif, negatif, dan pertanyaan Yes/No dalam Present
Simple. Masing-masing bentuk memiliki 92 kombinasi bahan yang sama, sehingga
totalnya 276 variasi. Bagian cakupan dan contoh pilot di bawah mencatat dasar
positif fase 1; perluasan yang aktif saat ini dijelaskan pada bagian ini.

| Pola | Negatif | Pertanyaan Yes/No | Target isian |
|---|---|---|---|
| Be | She ___ not ready now. | ___ she ready now? | is |
| Verb | She ___ not study English every evening. | ___ she study English every evening? | does |
| Have | He ___ not have any books at home. | ___ he have any books at home? | does |

Negatif menyediakan not di luar isian dan tetap meminta satu kata, sehingga
doesn't/does not tidak cocok pada isian tersebut. Pertanyaan meminta satu kata
bantu sebelum subjek. Cue menampilkan am/is/are untuk be dan do/does untuk verb
serta lexical have. Semua bentuk disajikan dengan petunjuk dan pembahasan ID/EN.

Verb utama pada negatif/pertanyaan tetap V1, termasuk have. Pilot ini menargetkan
do-support untuk lexical have; pertanyaan possession bergaya lain, have got,
kontraksi, dan pertanyaan WH belum ditawarkan. Bahan books memakai some pada
positif dan any pada negatif/pertanyaan netral melalui nonPositiveTail, bukan
penggantian teks sembarang.

`AGREEMENT_FORMS` mencatat tiga bentuk yang didukung. `agreementSelections()`
tetap mengembalikan 92 pilihan positif sebagai default, sedangkan
`agreementSelections({ form: "all" })` mengembalikan 276 pilihan. Generator
menerima form tertentu dan tetap positif bila form tidak diberikan. Contoh:

```ts
generateAgreementQuestion({
  patternId: "verb-present", subjectId: "she", materialId: "study",
  form: "yesNoQuestion",
}, "en");
// ___ she study English every evening? → does
```

Stream Topics menggunakan seluruh bentuk. Pola mendapat giliran sekali per tiga
soal dinamis; setiap pola kemudian merotasi ketiga bentuk sekali per tiga giliran
pola tersebut. Lima kelompok orang/jumlah dijadwalkan terpisah untuk setiap pasangan
pola–bentuk. Variasi dalam kelompok tetap memakai bag dan jendela delapan variasi
terakhir. variationId kini mencakup bentuk agar positif, negatif, dan pertanyaan
tidak dianggap soal yang sama. Porsi dinamis/terkurasi tetap 50:50 dan pembobotan
mode campuran tetap per topik.

Tes memeriksa seluruh 276 variasi dalam dua bahasa, 12 contoh negatif/pertanyaan
independen, penolakan kontraksi atau kata bantu yang keliru, perubahan some/any,
serta pemerataan dan cakupan stream. Tes interaksi menyelesaikan sembilan pasangan
pola–bentuk dalam komponen Topics sambil berganti bahasa dan memeriksa skor.
Seluruh suite lulus dengan 181 tes; typecheck dan build produksi juga lulus.
Batas pemeriksaan browser nyata dari fase 4 tetap berlaku.

## Verifikasi fase 4

Pemeriksaan otomatis dilakukan pada 5 Desember 2026. Seluruh suite `npm test`
lulus (178 tes), disusul pemeriksaan ulang suite interaksi setelah penambahan
skenario swipe jawaban selesai dan pemilihan topik mobile. Build produksi juga
lulus, termasuk kompilasi TypeScript.

[topics-interaction.test.ts](../tests/topics-interaction.test.ts) menjalankan
komponen BasicsPractice, BasicsSession, LocaleProvider, dan handler aslinya melalui
React Test Renderer. Stub hanya menyediakan API lingkungan seperti matchMedia,
history, dan storage; tes ini tidak mengukur layout browser atau event native.
Paket renderer ditambahkan sebagai devDependency dengan versi React 18 yang sama.

| Pemeriksaan | Hasil |
|---|---|
| Input kosong, salah, lalu benar | Feedback sesuai; soal tetap; progres bertambah sekali setelah benar |
| Membuka materi dan hint | Input serta soal dipertahankan; hint muncul setelah percobaan salah |
| Pergantian ID/EN sebelum dan sesudah selesai | Input, soal, status, jumlah selesai, dan streak dipertahankan |
| Reveal pada soal terkurasi | Selesai bertambah sekali; streak nol; bahasa dapat diganti tanpa menambah selesai |
| Next dan Skip desktop | Pindah soal; input, feedback, hint, dan panel materi direset |
| Pergantian topik desktop | Filter benar; skor baru nol; kembali ke Agreement memulai soal dinamis |
| Sheet materi/hint mobile | Dapat dibuka dan ditutup tanpa mengganti soal |
| Swipe mobile dengan jawaban belum selesai | Diblokir selama input masih berisi |
| Swipe mobile dengan input kosong atau jawaban selesai | Berpindah soal dan mengosongkan input |
| Pilihan topik mobile | Sheet tertutup; soal mengikuti topik yang dipilih |
| Seluruh 92 variasi dan 21 kasus khusus | Pemeriksaan jawaban dan rotasi lulus; kasus khusus tetap tersedia |

Tinjauan bahan mencakup adjective ready/quiet untuk orang dan benda, kegiatan
read/study/watch/play untuk subjek orang, serta have dengan enough time/some books.
Pasangan itu sesuai dengan batas pilot positif Present Simple; tidak ditemukan
pasangan yang perlu diubah. Tinjauan ini tidak menilai semua materi terkurasi
seluruh aplikasi atau membenarkan kombinasi di luar katalog.

**Pemeriksaan browser interaktif belum selesai.** Browser access host tidak
tersedia dan kontrol native Chrome mengembalikan “Computer Use was not approved
to use Google Chrome”. Karena itu tampilan desktop/mobile nyata, animasi swipe,
fokus keyboard, dan perilaku native browser belum dapat dinyatakan terverifikasi.
Tes komponen yang lulus tidak menggantikan pemeriksaan tersebut. Pemeriksaan
manual dapat dimulai di `/id/topics/agreement` dengan skenario pada tabel di atas.

## Implementasi fase 3

[topicCycle.ts](../src/grammar/basics/topicCycle.ts) menyediakan
`createTopicQuestionCycle(filter)`. BasicsSession menyimpan stream dan soal aktif
sebagai state, lalu memanggil stream berikutnya hanya ketika Next atau Skip.
Mengetik jawaban, membuka hint/materi, dan mengganti bahasa tidak mengacak soal.
Komponen sesi masih memakai key filter sehingga pergantian topik memulai stream
dan skor baru seperti sebelumnya.

- Agreement dimulai dengan soal dinamis dan bergantian dinamis/terkurasi (50:50).
  Tiga pola dinamis muncul masing-masing sekali per tiga giliran dinamis, dengan
  pengacakan dan pencegahan pola sama pada batas putaran.
- Setiap pola memiliki lima kelompok orang/jumlah: I, you, we, orang ketiga
  tunggal, dan orang ketiga jamak. Setiap kelompok muncul sekali per lima giliran
  pola tersebut. Variasi subjek/bahan dalam kelompok juga memakai bag tanpa
  pengulangan sebelum habis. Delapan variasi dinamis terakhir dihindari.
- Soal tetap `topic-agreement-third-person` digantikan oleh pola verb dinamis.
  Seluruh 21 kasus khusus agreement lainnya tetap bergiliran tanpa duplikasi
  langsung pada batas putaran. Data, ID, dan terjemahan soal lama tetap disimpan.
  Latihan agreement yang menjadi bagian pengajaran topik Plurals tetap berada di
  topik tersebut.
- Mode campuran memberi setiap topik satu giliran per putaran 28 topik. Setiap
  topik menyimpan posisi siklusnya sendiri. Banyaknya variasi dinamis tidak
  menambah bobot Agreement. Ini mengubah pembobotan campuran lama berdasarkan
  jumlah soal bank menjadi pembobotan merata per topik.
- Filter topik lainnya tetap mencakup setiap soal terkurasi sekali per siklus.
  Fungsi createDeck dan BASICS_POOL dipertahankan sebagai kontrak bank terkurasi;
  stream sesi tidak mengubah bank tersebut.
- Pencatatan sesi menggunakan objek soal kanonis yang disimpan di state, bukan
  hasil lokalisasi tampilan. Karena itu pergantian bahasa tidak menghitung selesai
  dua kali. Kemunculan ulang soal tetap mendapat objek baru dan dapat dihitung
  sebagai latihan berikutnya. Reducer bersama Sentence Practice tidak diubah.

Uji fase 3 memeriksa putaran berulang dengan sumber acak seeded dan nilai batas,
seluruh 92 variasi, pemerataan pola dan kelompok, jendela anti-pengulangan,
retensi kasus khusus, mode campuran, serta alur reducer untuk salah, benar, skip,
reveal, dan kemunculan ulang. Verifikasi browser interaktif dan tinjauan kewajaran
bahasa yang lebih luas tetap menjadi bagian fase 4.

## Implementasi fase 2

Generator tersedia di
[agreementGenerator.ts](../src/grammar/basics/agreementGenerator.ts). Gunakan `agreementSelections()` untuk
mendapatkan seluruh 92 pilihan valid atau menyaring berdasarkan patternId,
subjectId, dan materialId.

```ts
const question = generateAgreementQuestion({
  patternId: "verb-present",
  subjectId: "she",
  materialId: "study",
  occurrenceId: "session-1-question-1",
}, "id");
// She ___ English every evening. → studies
const englishQuestion = resolveBasicsQuestion(question, "en");
```

Jika pilihan tidak diisi, generator memilih pola yang tersedia dengan bobot sama,
lalu satu variasi pola tersebut. Sumber angka acak dapat diberikan sebagai argumen
ketiga untuk pengujian. Pilihan yang tidak valid ditolak dengan RangeError.
Ini pemilihan satu soal; penjadwalan dan pencegahan pengulangan ada pada stream
fase 3 yang dijelaskan di atas.

Hasilnya kompatibel dengan BasicsQuestion dan menyimpan `localizations.id/en`
untuk rule, hint, dan explanation. Resolver memprioritaskan template tersebut
sebelum pencarian ID lama, termasuk saat kembali ke bahasa Indonesia. Prompt,
cue, jawaban, dan identitas variasi tidak berubah saat bahasa diganti. Resolver
mengembalikan objek yang sama jika bahasa feedback sudah sesuai; pergantian ke
bahasa lain menghasilkan objek baru. Sesi fase 3 memakai objek kanonis untuk
pencatatan skor agar perubahan objek tampilan tidak menghitung ulang soal.

`generation` menyimpan patternId, subjectId, materialId, variationId, dan
occurrenceId. Jika occurrenceId tidak diberikan, generator memakai penghitung
lokal modul; ini identitas sementara, bukan ID untuk penyimpanan lintas reload.
Pemanggil yang memasok occurrenceId bertanggung jawab atas keunikannya dalam
sesi. ID soal berawalan `dynamic-agreement:` dan tidak memakai ID bank lama.

Fase 2 diverifikasi dengan 92 kombinasi dalam dua bahasa, contoh penerimaan
independen, penolakan bentuk salah, validasi pilihan, identitas kemunculan, dan
pergantian bahasa dua arah. Hint berisi aturan sebelum jawaban; explanation
menjelaskan subject dan perubahan bentuk yang benar pada soal tersebut.

## Cakupan pilot

Satu kalimat positif Present Simple dengan satu isian `___`. Pengguna mengisi
kata yang kosong. Targetnya memilih bentuk sesuai orang dan jumlah subjek.

| Pola | Target | Cue | Bahan tetap per pilihan |
|---|---|---|---|
| be-present | am / is / are | Pilihan am / is / are | ready now; quiet today |
| verb-present | V1 atau orang ketiga tunggal | Kata dasar read / study / watch / play | a book every evening; English every evening; a movie every weekend; football every weekend |
| have-present | have / has sebagai verb kepemilikan | Pilihan have / has | enough time today; some books at home |

Bahan verb dan pelengkap pada satu baris katalog adalah pasangan utuh. Jangan
memasangkan study dengan football atau mencampur waktu dari pola lain. Pelengkap
be memakai adjective agar tidak memerlukan perubahan a teacher menjadi teachers.
Have di sini bukan kata bantu Present Perfect dan belum mencakup have got.

## Subjek dan kombinasi

Metadata person/number diambil dari `SUBJECTS` dalam
[subjects.ts](../src/grammar/data/subjects.ts), bukan ditebak dari teks.
Katalog menyimpan ID lokal stabil dan teks untuk menemukan data tersebut.

| Kelompok | Subjek yang diizinkan | Pola |
|---|---|---|
| Orang | I, you, we, they, he, she, Emma, Emma and James, the teacher, the students, the children | Ketiga pola |
| Benda | it, the machines | Hanya be-present |

Setiap pasangan subjek dan bahan dalam kelompok yang diizinkan termasuk cakupan
pilot. Ada 92 kombinasi: 26 be, 44 verb, dan 22 have. Jumlah ini adalah ukuran
ruang kombinasi, bukan panjang sesi atau ukuran deck yang wajib dibentuk.

Aturan jawaban:

- Be: I → am; orang ketiga tunggal → is; sisanya → are. You tetap are
  meskipun data menandainya singular.
- Verb: orang ketiga tunggal memakai `thirdSingular`, sisanya `base` dari `VERBS`.
  Pilot mencakup read/reads, study/studies, watch/watches, dan play/plays.
- Have: orang ketiga tunggal → has; sisanya → have.

Engine sudah mengekspor `nominalClusters` dan `verbalClusters` untuk membentuk
target be dan verb. Daftar `VERBS` saat fase 1 belum menyediakan lexical have;
gunakan paradigma eksplisit dalam katalog, jangan mengambil kata bantu perfect
untuk menyamarkan latihan kepemilikan.

## Contoh penerimaan

| Soal | Benar | Contoh yang ditolak | Tujuan |
|---|---|---|---|
| I ___ ready now. | am | is, are | Pengecualian orang pertama |
| You ___ ready now. | are | am, is | You tidak mengikuti pola he/she |
| Emma and James ___ ready now. | are | is | Pasangan nama membentuk subjek jamak |
| She ___ English every evening. | studies | study, studys | Orang ketiga dan konsonan + y |
| The students ___ English every evening. | study | studies | Subjek jamak |
| The teacher ___ a movie every weekend. | watches | watch, watchs | Akhiran -es |
| He ___ football every weekend. | plays | play, plaies | Vokal + y tetap ditambah -s |
| He ___ enough time today. | has | have, haves | Bentuk have yang tidak beraturan |
| The children ___ some books at home. | have | has | Noun jamak tidak beraturan |

Contoh lengkap beserta jawaban salah berada di `AGREEMENT_EXAMPLES`. Contoh ini
ditulis terpisah dari engine agar menjadi acuan implementasi, bukan salinan hasil
generator. Pemeriksaan case, spasi, dan tanda baca tetap mengikuti checker Topics.

## Batas yang ditunda

| Kasus | Alasan dan syarat perluasan |
|---|---|
| Pertanyaan WH dan pertanyaan negatif | Negatif pernyataan dan pertanyaan Yes/No positif sudah tersedia pada fase 5. Bentuk lainnya memerlukan konteks dan slot tersendiri. |
| Past, future, perfect, continuous | Perubahan tense menambah tujuan latihan; konteks waktu dan slot jawaban harus ditentukan. |
| Everyone, each, nobody | Perlu aturan dan pembahasan khusus indefinite pronoun; tidak dimasukkan otomatis dari SUBJECTS. |
| The basket of apples dan klausa penyela | Perlu pemilihan kata inti serta penjelasan yang tahan terhadap noun pengalih. |
| Either/or, neither/nor, neither of | Agreement dan alternatif jawaban bergantung konstruksi serta gaya. |
| Collective nouns, jumlah uang, subjek klausa/gerund | Memerlukan konteks makna atau variasi penggunaan yang belum tercakup katalog sederhana. |
| Kegiatan untuk benda/hewan | Memerlukan pasangan kegiatan yang cocok; kategori entity saja belum cukup. |
| Kontraksi dan kalimat penuh | Pilot mengisi satu kata. Bentuk seperti she's menggantikan subject dan verb sekaligus. |

Soal tetap yang sudah mengajarkan kasus lanjutan dipertahankan. Keberadaan subject
atau tense pada Sentence Practice tidak otomatis mengizinkannya dalam pilot.

## Kontrak untuk fase 2 dan 3

1. Pilih pola dan pasangan bahan yang diizinkan, lalu bangun satu hasil soal yang
   stabil sampai pengguna menekan Next atau Skip. Jangan mengacak saat render.
2. Bentuk prompt, cue, answer, acceptedAnswers, hint, dan explanation dari pilihan
   yang sama. Seluruh jawaban yang dinyatakan sah harus ada dalam acceptedAnswers
   jika field tersebut diisi; checker saat ini menggunakan daftar itu sebagai
   pengganti answer, bukan tambahan otomatis.
3. Gunakan penjelasan sesuai person/number: I/you tidak boleh disebut orang ketiga
   tunggal; studies tidak boleh memakai penjelasan khusus watch/watches.
4. Pisahkan identitas pola, identitas variasi (pola + bentuk + subjek + bahan), dan identitas
   kemunculan soal. Pola dipakai untuk pemerataan; variasi untuk mencegah pengulangan;
   kemunculan untuk siklus UI. Rincian API ditetapkan saat integrasi.
5. Lokalisasi template ID/EN sebelum ditampilkan. Pergantian bahasa mempertahankan
   subjek, bahan, dan jawaban. Resolver lama memakai ID soal tetap dan bisa
   menimpa prompt/jawaban; ID dinamis tidak boleh memakai ID soal tetap tersebut.
6. Pertahankan objek soal aktif selama jawaban diproses. Reducer sesi saat ini
   memakai identitas objek untuk mencegah pencatatan selesai berulang; lokalisasi
   saat ini dapat menghasilkan objek baru dan perlu ditinjau saat integrasi.
7. Pembagian giliran berdasarkan aturan, lalu variasi orang/jumlah dan bahan.
   Hindari pengulangan variasi dekat, termasuk pada batas siklus. Panjang siklus
   dan porsi soal terkurasi diputuskan fase 3; jangan memakai 92 variasi sebagai
   bobot otomatis dalam mode campuran.
8. Hindari dua salinan soal dasar dengan bobot berbeda: saat integrasi, petakan
   soal tetap mana yang diganti generator dan mana yang dipertahankan. ID soal
   tetap serta terjemahan lamanya tidak dihapus tanpa pemeriksaan pemakaian.

## Verifikasi dan gerbang fase berikutnya

Fase 1 memeriksa referensi subjek/verb, keunikan ID, cakupan person/number,
kecocokan kelompok bahan, seluruh 92 kombinasi terhadap engine/paradigma,
contoh penerimaan, dan penolakan kesalahan agreement pada checker Topics.

Fase 2 dinyatakan selesai setelah generator menghasilkan seluruh kombinasi valid
dengan satu isian, jawaban dan pembahasan yang sesuai, serta template ID/EN yang
lengkap. Uji tidak cukup hanya memastikan answer diterima: bentuk lawannya juga
harus ditolak dan hasil kalimat diperiksa terhadap contoh independen.

Fase 3 memerlukan pemeriksaan Next, Skip, hint, reveal, pergantian bahasa, reset
filter, skor/streak, serta mode campuran. Tes lama yang menyatakan deck sama persis
dengan BASICS_POOL harus tetap berlaku untuk bank terkurasi dan dilengkapi kontrak
terpisah untuk siklus dinamis. Fase 4 melakukan verifikasi menyeluruh dan tinjauan
kewajaran bahasa; fase 5 memperluas pola setelah pilot stabil.
