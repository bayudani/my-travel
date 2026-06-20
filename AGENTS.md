# AGENTS.md — Panduan untuk AI Agent

Dokumen ini adalah **kontrak kerja** untuk AI agent (Lovable, Claude, Cursor, dll.) yang akan membangun ulang atau melanjutkan project **MyTravel** — sebuah Company Profile untuk agen travel.

Tujuan akhir: hasil visual **sama persis** dengan referensi, dan **semua menu navigasi berfungsi** (bukan hanya anchor `#`).

---

## 1. Identitas Project

- **Nama brand:** MyTravel
- **Jenis:** Company Profile / Marketing Website (agen travel)
- **Bahasa konten:** Bahasa Indonesia
- **Tone:** Elegant, luxury, editorial — bukan generic SaaS
- **Target device:** Desktop-first, fully responsive (mobile, tablet, desktop)

---

## 2. Tech Stack (WAJIB)

| Layer         | Pilihan                                                                                                           |
| ------------- | ----------------------------------------------------------------------------------------------------------------- |
| Framework     | **TanStack Start v1** (React 19 + Vite 7)                                                                         |
| Routing       | File-based di `src/routes/` (TanStack Router)                                                                     |
| Styling       | **Tailwind CSS v4** via `@import` di `src/styles.css`                                                             |
| UI Primitives | shadcn/ui (`src/components/ui/*`)                                                                                 |
| Icons         | `lucide-react`                                                                                                    |
| Fonts         | Google Fonts via `<link>` di route head: `Cormorant Garamond` (display), `Inter` (body), `Pinyon Script` (accent) |
| Backend       | **TIDAK ADA** untuk versi ini (pure static). Aktifkan Lovable Cloud hanya kalau user minta form/auth/CMS.         |

**Larangan:**

- ❌ Jangan pakai `react-router-dom`, Next.js, atau `src/pages/`.
- ❌ Jangan hardcode warna (`text-white`, `bg-[#fff]`) — pakai design token.
- ❌ Jangan `@import` URL Google Fonts di `styles.css` (Lightning CSS akan gagal). Gunakan `<link>` di `head()`.
- ❌ Jangan ganti font default jadi Inter/Poppins polos.

---

## 3. Struktur Routes (WAJIB — semua menu harus jalan)

Menu di navbar: **Beranda, Tentang Kami, Paket, Layanan, Galeri, Testimoni, FAQ, Kontak**.

Buat **route file terpisah** untuk setiap section utama (bukan hash anchor) supaya SEO-friendly, shareable, dan tiap halaman punya meta tag sendiri:

```
src/routes/
├── __root.tsx           # Shell: html/head/body + <Navbar/> + <Outlet/> + <Footer/>
├── index.tsx            # / → Beranda (Hero + ringkasan semua section)
├── tentang.tsx          # /tentang → Tentang Kami (about lengkap + tim + sejarah)
├── paket.tsx            # /paket → Daftar semua paket wisata
├── paket.$slug.tsx      # /paket/:slug → Detail paket (itinerary, harga, booking CTA)
├── layanan.tsx          # /layanan → 5 layanan + detail
├── galeri.tsx           # /galeri → Grid galeri lengkap
├── testimoni.tsx        # /testimoni → Semua testimoni
├── faq.tsx              # /faq → FAQ lengkap (accordion)
└── kontak.tsx           # /kontak → Info kontak + form + map
```

Aturan tiap route file:

- Wajib `head()` dengan `title` + `description` **unik** per halaman.
- Tambahkan `og:title`, `og:description`. Tambahkan `og:image` HANYA di leaf route (jangan di `__root.tsx`).
- Gunakan `<Link to="/paket">` dari `@tanstack/react-router`, **bukan** `<a href>`.
- Untuk dynamic route pakai `params={{ slug }}`, jangan interpolasi string.

`__root.tsx` wajib render `<Outlet />` — jangan hilangkan.

---

## 4. Komponen yang Harus Dipecah

Pindahkan dari satu file besar menjadi komponen reusable:

```
src/components/
├── layout/
│   ├── Navbar.tsx       # Glass pill nav, active state via activeProps
│   ├── Footer.tsx       # Multi-column footer
│   └── CtaBanner.tsx    # Banner CTA WhatsApp (dipakai di banyak halaman)
├── sections/
│   ├── Hero.tsx
│   ├── AboutPreview.tsx
│   ├── ServicesGrid.tsx
│   ├── Advantages.tsx
│   ├── PackagesCarousel.tsx
│   ├── TestimonialCard.tsx
│   ├── GalleryGrid.tsx
│   └── FaqList.tsx
└── shared/
    ├── Logo.tsx
    ├── SectionEyebrow.tsx   # Label kecil emas uppercase
    └── PillButton.tsx       # Rounded-full CTA
```

Halaman = komposisi sections. Halaman `/` = ringkasan + tombol "Selengkapnya" → halaman penuh.

---

## 5. Data Layer (sementara)

Sebelum ada backend, simpan data sebagai **typed module** di `src/data/`:

```
src/data/
├── packages.ts     # export const packages: Package[]
├── services.ts
├── testimonials.ts
├── gallery.ts
└── faqs.ts
```

Tiap entri `package` punya `slug` agar `/paket/$slug` bisa lookup. Kalau nanti pakai CMS/Cloud, tinggal ganti source-nya tanpa ubah komponen.

---

## 6. Workflow Eksekusi (untuk AI agent)

1. **Baca `design.md`** → pahami token, tipografi, spacing, dan komponen visual.
2. **Baca `arsitektur.md`** → pahami file layout, routing, data flow.
3. Generate semua **asset gambar** dulu (lihat list di `arsitektur.md`).
4. Tulis `src/styles.css` dengan token dari `design.md`.
5. Buat `src/data/*` (mock data).
6. Buat komponen `shared/` → `layout/` → `sections/`.
7. Buat semua route file. **Test tiap link** dengan Playwright (lihat directive `browser-use`).
8. Verifikasi: tiap menu di Navbar berpindah halaman, scroll ter-reset, active state tampil.

---

## 7. Definition of Done

- ✅ 9 route aktif, semua bisa diakses via klik menu Navbar.
- ✅ Setiap route punya `head()` unik (title + description).
- ✅ Tidak ada warna hardcoded di komponen.
- ✅ Tidak ada `<a href="#...">` untuk navigasi antar halaman.
- ✅ Build sukses (`bun run build`) tanpa error.
- ✅ Lighthouse ≥ 90 untuk Performance & SEO di `/`.
- ✅ Responsive di 375px, 768px, 1280px.

