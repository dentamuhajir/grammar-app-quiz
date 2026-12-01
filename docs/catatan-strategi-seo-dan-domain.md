# Catatan Strategi SEO & Domain — Grammar Drill

> Status: **Draft / Rencana** (disimpan untuk dieksekusi setelah fitur utama aplikasi selesai).

---

## 1. Keputusan Domain

Secara algoritma Google, semua gTLD umum (`.com`, `.org`, `.app`, `.online`) diperlakukan setara. Perbedaannya ada pada **kepercayaan pengguna (CTR)**, kemudahan diingat, dan positioning edukasi.

### Ranking Ekstensi untuk Situs Pembelajaran Interaktif
1. **`.com`** — Paling mudah diingat & fleksibel (edukasi maupun komersial/SaaS).
2. **`.org`** — **Pilihan terbaik untuk situs edukasi** jika `.com` tidak tersedia. Kesan terpercaya/akademis, CTR tinggi, harga perpanjangan stabil.
3. **`.app`** — Sangat cocok untuk web app interaktif / PWA offline; modern dan wajib HTTPS.
4. **`.net`** — Netral, alternatif klasik.
5. **`.online` / `.site`** — Tetap bisa rank di Google, tapi trust/CTR sedikit di bawah `.com`/`.org`/`.app`. Perhatikan harga *renewal* tahun ke-2.
6. **Hindari `.id` / `.co.id`** sebagai domain utama karena target produk ini **Global (`en`) + Indonesia (`id`)** (ccTLD `.id` mengasosiasikan situs khusus wilayah Indonesia).

### Urutan Cek Ketersediaan Sebelum Eksekusi SEO
1. `grammardrill.com`
2. `grammardrill.org` *(rekomendasi utama untuk niche edukasi)*
3. `grammardrill.app` *(alternatif kuat untuk web app/PWA)*
4. Variasi bersih tanpa tanda hubung jika perlu: `grammardrills.com`, `grammardrills.org`, `dailygrammardrill.com`.

### Checklist Konfigurasi Domain (Saat Mulai SEO)
- [ ] Putuskan domain final sebelum submit ke Google Search Console agar tidak perlu migrasi di tengah jalan.
- [ ] Jika jadi pindah dari `grammardrill.online` ke `.org`/`.com`/`.app`, pasang **301 Redirect** dari `grammardrill.online` ke domain utama di Vercel.
- [ ] Set domain canonical di Vercel (pilih non-`www`, redirect `www` → non-`www`).
- [ ] Pastikan subdomain lama `*.vercel.app` tidak ikut terindeks (`X-Robots-Tag: noindex` atau 301 redirect) untuk mencegah *duplicate content*.

---

## 2. Struktur URL Multi-Bahasa (`EN` & `ID`)

Saat ini bahasa hanya disimpan di `localStorage` (`src/i18n/LocaleContext.tsx`), sehingga Googlebot tidak akan mengindeks versi bahasa Indonesia.

**Rekomendasi struktur URL (selaras dengan `DEFAULT_LOCALE = "en"`):**
- **English (default global):** root `/`
  - `/`, `/sentences`, `/sentences/:focus`, `/topics`, `/topics/:topic`, `/tenses`, `/tenses/:tense`
- **Bahasa Indonesia:** prefix `/id/...`
  - `/id`, `/id/sentences`, `/id/sentences/:focus`, `/id/topics`, `/id/topics/:topic`, `/id/tenses`, `/id/tenses/:tense`

**Aturan teknis:**
- Pasang `hreflang="en"`, `hreflang="id"`, dan `hreflang="x-default"` (mengarah ke versi EN) pada setiap pasangan halaman.
- Sinkronkan `LanguageToggle` dengan URL path (bukan hanya `localStorage`).

---

## 3. Fokus Konten SEO Fase 1 (`Tenses`, `Topics`, `Sentences`)

Total potensi awal: **±116 halaman terindeks** (EN + ID) dari materi yang sudah ada di codebase.

| Pilar | Cakupan Aset Saat Ini | Estimasi Halaman (EN + ID) | Strategi Intent |
| :--- | :--- | :---: | :--- |
| **1. Tenses** *(Prioritas #1)* | 12 tenses (`src/grammar/tenseGuides.ts` & `tenseGuidesEn.ts`) | 26 halaman *(2 hub + 24 detail)* | Panduan rumus, contoh, *time signals*, *pitfalls*, perbandingan verbal/nominal/pasif, & timeline. |
| **2. Topics** *(Long-tail)* | 28 topik grammar (`src/grammar/labels.ts`) | 58 halaman *(2 hub + 56 detail)* | Panduan aturan visual + kuis pilihan/isian singkat (*rules, guide & quiz*). |
| **3. Sentences** *(Interactive drill)* | General + 15 focus (`src/grammar/sentenceSettings.ts`) | 32 halaman *(2 hub + 30 detail)* | Fokus intent **latihan menyusun kalimat** (*sentence builder & practice*). |

### Pencegahan *Keyword Cannibalization* (`Topics` vs `Sentences`)
Beberapa topik muncul di kedua mode (mis. `conditionals`, `modals`, `causatives`, `quantifiers`, `habits`, `wishes`, `reportedSpeech`). Bedakan targetnya secara tegas:
- `/topics/<slug>` → intent **belajar aturan + kuis cepat**.
- `/sentences/<slug>` → intent **latihan menyusun kalimat penuh (sentence builder)**.
- Saling hubungkan keduanya dengan **internal link** dua arah.

---

## 4. Audit Teknis Codebase yang Perlu Dibenahi

1. **Belum ada URL Routing:** `src/App.tsx` masih memakai `useState` untuk berpindah mode/halaman.
2. **Navigasi memakai `<button>`:** ubah tautan mode/tense/topic/focus menjadi `<a href="...">` agar bisa di-crawl Googlebot.
3. **Tag `<h1>` dipakai untuk logo navbar:** di `src/App.tsx`, `<h1 className="brand">Grammar Drill</h1>` selalu sama di semua halaman. Ubah logo menjadi `<a>`/`<span>`, dan pakai `<h1>` khusus untuk judul utama tiap halaman.
4. **Pure Client-Side SPA (`index.html`):** tanpa prerender HTML per route, metadata (`title`, `description`, Open Graph) akan selalu sama saat dibagikan atau di-crawl tanpa JS.
   - **Solusi tanpa pindah dari Vite + React:** tambahkan script build-time di `scripts/` (seperti `scripts/generate-pwa.mjs`) untuk men-generate HTML statis per route di `dist/` lengkap dengan `<title>`, `<meta name="description">`, `canonical`, `hreflang`, Open Graph, JSON-LD, dan ringkasan konten statis.
5. **File & Schema SEO belum ada:** perlu `robots.txt`, `sitemap.xml` (dengan `xhtml:link` untuk `hreflang`), serta JSON-LD (`WebApplication`, `LearningResource`, `BreadcrumbList`).

---

## 5. Urutan Eksekusi Nanti (Ketika Fitur Sudah Siap)

- [ ] **Tahap 0 — Domain & Webmaster:** Putuskan domain final, atur canonical + redirect di Vercel, verifikasi Google Search Console & Bing Webmaster Tools.
- [ ] **Tahap 1 — Routing & i18n URL:** Implementasi routing `/` + `/id/...`, sinkronisasi `LocaleContext`, ubah navigasi jadi `<a href>`, rapikan struktur `<h1>`.
- [ ] **Tahap 2 — Build-time SEO Generator:** Buat script generator untuk `robots.txt`, `sitemap.xml`, dan prerender HTML statis + metadata dinamis untuk `Tenses`, `Topics`, dan `Sentences`.
- [ ] **Tahap 3 — Internal Linking & Submit:** Tambah internal link antar-pilar (`Tenses` ↔ `Topics` ↔ `Sentences`), submit `sitemap.xml` ke Google Search Console, lalu pantau indexing.
