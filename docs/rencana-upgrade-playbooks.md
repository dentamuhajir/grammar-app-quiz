# Rencana Upgrade Playbooks — Peta Pola Bahasa Situasi Nyata (Tahap 1–4)

> Dokumen spesifikasi siap eksekusi untuk memperluas **Playbooks** dari 5 skenario berbasis tense saja menjadi **15–20 skenario kehidupan nyata** dengan 4 lapisan grammar (*Tense, Modal/Fungsi, Question, Grammar Pattern*), deep-link ke `Tenses`/`Topics`/`Sentences`, serta kuis refleks yang lebih kaya.

## Status Implementasi — 1 Desember 2026

- **Tahap 1 sudah diimplementasikan:** fondasi 4 lapisan, kategori desktop/mobile, pencarian desktop, 19 contoh kesalahan umum beserta tautan materi, dan 25 soal (5 per playbook; campuran pola dan respons).
- `mainTense` dipertahankan untuk kompatibilitas dengan Chat. Label tautan opsional memakai `LocalizedText`; istilah UI dan metadata diperluas menjadi pola kalimat. Soal latar pantai diperjelas menjadi kegiatan orang yang sedang berlangsung.
- Verifikasi otomatis: TypeScript, seluruh 144 tes, dan build produksi lulus. Tes render mencakup kelima playbook, kedua bahasa, dan kedua jenis kuis.
- Pemeriksaan interaktif desktop/mobile belum terverifikasi karena alat computer-use menolak akses Google Chrome.
- **Tahap 2 sudah diimplementasikan:** tambah playbook `ordering-food`, `complaints-refunds`, `airport-hotel`, `doctor-pharmacy`, dan `apologies-mistakes`. Total sekarang 10 playbook, 40 situasi, dan 50 soal; semua konten baru mendukung EN–ID.
- Tiga playbook baru terhubung ke Chat melalui `coffee`, `return-shoes`, dan `hotel`. `roleplayStarterId` kini opsional; tombol Chat disembunyikan pada Dokter/Apotek dan Permintaan Maaf sampai ada starter yang sesuai. Jumlah starter Chat tetap 35.
- Materi perjalanan membedakan Present Continuous untuk rencana pribadi yang sudah diatur dari Present Simple untuk jadwal resmi.
- Tes cepat: `npm run test:playbooks` (suite `qa` dan `i18n`), atau `npm test -- qa i18n`. `npm test` tetap menjalankan seluruh suite. Runner memakai direktori sementara di proyek pada Windows agar tidak terhambat path TEMP pendek.
- Verifikasi tahap 2: TypeScript dan seluruh 145 tes lulus. Tes terarah mencakup 24 tes (~1 detik waktu pengujian, ~4 detik termasuk persiapan); seluruh suite berjalan ~12 detik. Tampilan baru memakai komponen tahap 1; pemeriksaan interaktif browser tetap belum terverifikasi.
- **Tahap 3 sudah diimplementasikan:** tambah `formal-emails`, `meetings-deadlines`, `presentations-discussions`, `invitations-responses`, dan `directions-transport`. Total kini 15 playbook, 60 situasi, dan 75 soal; setiap playbook baru memiliki 4 situasi dan 5 soal campuran pola/respons dengan konten EN–ID.
- Chat tahap 3 memakai starter `deadline`, `study`, `birthday`, dan `directions`. Email Formal belum memiliki starter khusus, sehingga tombol Chat disembunyikan. Jumlah starter tetap 35.
- Materi tahap 3 mencakup permintaan formal tidak langsung, Present Perfect, passive, conditionals Type 1–2, modal negosiasi, perbandingan, although/however, respons undangan, Future Continuous, imperatives, serta preposisi tempat dan gerakan. Semua situasi memakai komponen Language Map yang sudah ada.
- Verifikasi tahap 3: TypeScript, 25 tes terarah, dan seluruh 146 tes lulus. Tes render EN–ID otomatis mencakup kelima playbook baru, validitas tautan materi, dan visibilitas tombol Chat opsional.
- **Tahap 4 sudah diimplementasikan:** tambah `problems-handover`, `wishes-regrets`, `introductions-childhood`, `reported-messages`, dan `shared-living`. Total akhir 20 playbook, 80 situasi, dan 100 soal dengan konten EN–ID.
- Chat tahap 4 memakai `handover`, `exchange`, dan `flatmate`. Penyesalan/Harapan dan Reported Speech memakai opsi tanpa tombol Chat sampai tersedia starter yang sesuai; jumlah starter tetap 35.
- Setiap playbook memiliki URL `/playbooks/:id` dan `/id/playbooks/:id`, judul dan deskripsi metadata sesuai bahasa, serta tautan navigasi yang mendukung Ctrl/Cmd+Click. Pilihan playbook mengikuti rute saat membuka URL langsung, berpindah bahasa, dan memakai riwayat browser. Tautan dari Chat menuju URL playbook yang sesuai.
- Verifikasi tahap 4: TypeScript, seluruh 149 tes, dan build produksi lulus. Tes mencakup seluruh 20 rute EN–ID dengan base path, metadata unik, URL tidak valid, render playbook terpilih, pergantian bahasa, serta simulasi navigasi history. Build masih memberi peringatan ukuran bundle JavaScript.
- **Keempat tahap sudah diimplementasikan.** Pemeriksaan interaktif browser tetap belum terverifikasi; tes rute menggunakan simulasi history dan tes render EN–ID.

---

## Baseline Sebelum Upgrade
- **Layout desktop 3 panel sudah selesai** di `src/ui/PlaybookPractice.tsx`, `src/App.tsx`, dan `src/index.css` (Panel Kiri: daftar playbook + jump situasi; Panel Tengah: hero + kartu situasi; Panel Kanan: companion 2 tab `Cheat Sheet` & `Latihan Refleks`).
- **Routing deep-link sudah selesai** di `src/routing.ts` (`buildAppHref`, `TENSE_SLUGS`, `TOPIC_SLUGS`, `FOCUS_SLUGS`) untuk `/tenses/:tense`, `/topics/:topic`, `/sentences/:focus` beserta versi `/id/...`.
- **Konten saat ini:** 5 playbook (`job-interview`, `holiday-stories`, `daily-catchup`, `work-study-update`, `plans-advice`), 19 situasi, 13 soal kuis di `src/grammar/playbooks.ts`.
- **Catatan kecil yang perlu diperbaiki di data lama:** `src/grammar/playbooks.ts` (situasi `giving-advice`) memiliki `cheatSupport.en: "should (saran), could (opsi)"` — perbaiki menjadi `"should (advice), could (option)"`.
- **Aturan multi-bahasa (`AGENTS.md`):** Semua label, petunjuk, penjelasan, dan data baru **wajib mendukung `en` dan `id`**, dan di mode `en` **tidak boleh ada terjemahan/teks bahasa Indonesia**.

---

## Tahap 1 — Fondasi 4 Lapisan, Kategori Navigasi & Upgrade 5 Playbook Lama

### 1.1 Perluasan Skema di `src/grammar/playbooks.ts`
Pertahankan `mainTense: string` agar tetap *backward-compatible* dengan `src/ui/QADialoguePractice.tsx`, lalu tambahkan field berikut:

```ts
export type PlaybookPatternLayer = "tense" | "modal" | "question" | "structure";
export type PlaybookQuizKind = "pattern" | "response";
export type PlaybookCategory =
  | "work"
  | "travel"
  | "daily"
  | "social"
  | "service"
  | "health"
  | "academic";

export const PLAYBOOK_CATEGORIES: ReadonlyArray<{
  id: PlaybookCategory;
  icon: string;
  label: LocalizedText;
}> = [
  { id: "work", icon: "💼", label: { en: "Work & Career", id: "Kerja & Karier" } },
  { id: "travel", icon: "✈️", label: { en: "Travel & Places", id: "Perjalanan" } },
  { id: "daily", icon: "☕", label: { en: "Everyday Life", id: "Keseharian" } },
  { id: "social", icon: "🤝", label: { en: "Social & Relationships", id: "Sosial & Relasi" } },
  { id: "service", icon: "🛍️", label: { en: "Services & Shopping", id: "Layanan & Transaksi" } },
  { id: "health", icon: "🏥", label: { en: "Health & Care", id: "Kesehatan" } },
  { id: "academic", icon: "🎓", label: { en: "Study & Academic", id: "Studi & Akademik" } },
];

export const PLAYBOOK_LAYER_META: Record<
  PlaybookPatternLayer,
  { icon: string; label: LocalizedText }
> = {
  tense: { icon: "🕒", label: { en: "Tense", id: "Tense" } },
  modal: { icon: "🎯", label: { en: "Modal & Function", id: "Modal & Fungsi" } },
  question: { icon: "❓", label: { en: "Question", id: "Pertanyaan" } },
  structure: { icon: "🧩", label: { en: "Grammar Pattern", id: "Pola Grammar" } },
};

export type PlaybookGrammarLink =
  | { kind: "tense"; id: Tense; label?: string }
  | { kind: "topic"; id: BasicsTopic; label?: string }
  | { kind: "sentence"; id: NonNullable<MultiQuizFilter["focus"]>; label?: string };

export interface PlaybookCommonMistake {
  wrong: string;
  right: string;
  note: LocalizedText;
}
```

- Tambahkan `category: PlaybookCategory` pada `Playbook`:
  - `job-interview` → `"work"`
  - `work-study-update` → `"work"`
  - `holiday-stories` → `"travel"`
  - `daily-catchup` → `"daily"`
  - `plans-advice` → `"social"`
- Tambahkan pada `PlaybookSituation`:
  - `mainLayer: PlaybookPatternLayer` (mis. `giving-advice` → `"modal"`, `real-conditions` → `"structure"`, sisanya `"tense"`).
  - `commonMistake?: PlaybookCommonMistake` (isi untuk semua 19 situasi lama, contoh: `"I have been to Bali last year."` → `"I went to Bali last year."`).
  - `links?: PlaybookGrammarLink[]` (1–3 link valid ke `/tenses/:tense`, `/topics/:topic`, atau `/sentences/:focus`).
- Tambahkan pada `PlaybookQuizItem`:
  - `kind?: PlaybookQuizKind` (`"pattern"` default untuk pilih tense/pola; `"response"` untuk pilih respons paling natural/sopan).
  - Perbanyak kuis di 5 playbook lama menjadi **minimal 5 soal per playbook** (total 25 soal, campuran `"pattern"` dan `"response"`).

### 1.2 Upgrade UI di `src/ui/PlaybookPractice.tsx`, `src/App.tsx`, dan `src/index.css`
- Ubah label **"Pemetaan Tense"** → **"Peta Pola Kalimat"** (EN: **"Language Map"**).
- Kelompokkan daftar playbook berdasarkan `PLAYBOOK_CATEGORIES` (hanya tampilkan kategori yang punya >= 1 playbook) di **sidebar desktop** dan **picker mobile**; tambahkan kotak pencarian ringkas di sidebar desktop (seperti `Topics`) agar siap menampung 15–20 playbook.
- Pada `SituationCard`:
  - Tampilkan badge lapisan (`🕒 Tense`, `🎯 Modal & Fungsi`, `❓ Pertanyaan`, `🧩 Pola Grammar`) dengan warna aksen halus per lapisan.
  - Tampilkan blok **"Watch out / Kesalahan umum"** (`❌ wrong` → `✅ right` + `note`).
  - Tampilkan deretan tautan deep-link (`<a href={buildAppHref(locale, targetMode, appBase, link.id)}>`) yang memanggil callback `onNavigateRoute(mode, detail)` dari `src/App.tsx` (tetap mendukung Ctrl/Cmd+Click untuk tab baru).
- Pada `PlaybookQuiz`:
  - Sesuaikan instruksi soal & badge otomatis berdasarkan `item.kind === "response"` vs `"pattern"`.

### 1.3 Verifikasi Otomatis Tahap 1
- Perbarui `tests/qa.test.ts` & `tests/i18n.test.ts`:
  - Setiap playbook punya `category` valid dan `quiz.length >= 5`.
  - Setiap `situation.links` menunjuk ke slug valid di `TENSE_SLUGS`, `TOPIC_SLUGS`, atau `FOCUS_SLUGS`.
  - Setiap `commonMistake` & `quiz` memiliki EN & ID lengkap, dan render mode `en` bebas kebocoran teks Indonesia.
- Jalankan `npx tsc -p tsconfig.app.json --noEmit --incremental false` dan `npm test`.

---

## Tahap 2 — Batch 1: 5 Playbook Prioritas Tertinggi (Total → 10 Playbook)

| # | Playbook | Kategori | Pola Utama (4 Lapisan) | Link Chat (`starters.ts`) |
| :-: | :--- | :--- | :--- | :--- |
| 6 | 🍽️ **Pesan Makanan & Minuman** | `service` | Modals sopan (*Can I get…, I'd like…, Could we…*), Quantifiers & Countable/Uncountable, WH-questions (*What do you recommend?*) | `coffee` |
| 7 | 🛍️ **Komplain, Tukar Barang & Refund** | `service` | Past Simple, Present Perfect, Passive (*was damaged*), Comparatives (*a bigger size*), WH-questions (*How long does a refund take?*) | `return-shoes` |
| 8 | ✈️ **Bandara, Imigrasi & Check-in Hotel** | `travel` | Present Continuous (jadwal), Future Continuous (*will be staying*), Passive (*Is breakfast included?*), Indirect Questions | `hotel` |
| 9 | 🏥 **Ke Dokter & Apotek** | `health` | **Present Perfect Continuous** (*I've been coughing for 3 days*), Past Simple (kapan mulai), Modals (*should / have to / must not*) | *(tambah starter baru atau optional CTA)* |
| 10 | 🙏 **Minta Maaf & Menjelaskan Kesalahan** | `social` | Past Continuous + Past Simple, *should have + V3*, *I didn't mean to*, Future Simple (janji perbaikan) | *(tambah starter baru atau optional CTA)* |

*(Catatan: jika playbook belum punya starter di `src/grammar/qa/starters.ts`, boleh jadikan `roleplayStarterId?: string` opsional atau tambahkan starter barunya di `starters.ts` — cek `tests/qa.test.ts` yang mengecek `ROLEPLAY_STARTERS.length`!)*

---

## Tahap 3 — Batch 2: 5 Playbook Kerja, Akademik & Sosial (Total → 15 Playbook)

| # | Playbook | Kategori | Pola Utama | Link Chat |
| :-: | :--- | :--- | :--- | :--- |
| 11 | ✉️ **Email Formal ke Dosen / Atasan** | `academic` | *I am writing to…*, *I was wondering if…* (indirect), Present Perfect, Passive formal | *(opsional / starter baru)* |
| 12 | 🧑‍💼 **Meeting, Negosiasi & Deadline** | `work` | Conditional Type 1 & 2 (*If we had more time, we could…*), Modals (*Could we…?, might*) | `deadline` |
| 13 | 🎓 **Presentasi & Diskusi Kelas** | `academic` | Present Simple (fakta), Passive (*data was collected*), Comparatives, Conjunctions (*however, although*) | `study` / `book-club` |
| 14 | 🤝 **Mengundang, Menerima & Menolak dengan Sopan** | `social` | *Would you like to…?*, *I'd love to, but I'm + V-ing*, Future Continuous | `birthday` |
| 15 | 🗺️ **Tanya Arah & Transportasi** | `travel` | Indirect Questions (*Could you tell me how to…?*), Imperatives, Prepositions of place & movement | `directions` |

---

## Tahap 4 — Batch 3: 5 Playbook Penutup Komprehensif (Total → 20 Playbook) + Deep-Link Playbook

| # | Playbook | Kategori | Pola Utama | Link Chat |
| :-: | :--- | :--- | :--- | :--- |
| 16 | 🔧 **Melaporkan Masalah & Serah Terima Tugas** | `work` | Passive (*The file was deleted*), Present Perfect, Past Perfect | `support` / `handover` |
| 17 | 💭 **Penyesalan, Harapan & Pengandaian** | `social` | Wishes (*I wish…*), Conditional Type 2 & 3, *should have + V3* | *(opsional / starter baru)* |
| 18 | 👤 **Perkenalan Diri & Cerita Masa Kecil** | `daily` | *used to / would*, Past Simple, Present Simple | `exchange` |
| 19 | 🗣️ **Menyampaikan Ulang Pesan Orang Lain** | `social` | Reported Speech (*She said…, He asked me to…*) | *(opsional / starter baru)* |
| 20 | 🏠 **Hidup Bersama: Kos & Pembagian Tugas** | `daily` | *have to / don't have to*, *Would you mind + V-ing?*, Present Continuous | `flatmate` |

- **Bonus Tahap 4:** tambahkan deep-link `/playbooks/:id` dan `/id/playbooks/:id` di `src/routing.ts` agar tiap playbook punya URL unik dan metadata SEO sendiri.
