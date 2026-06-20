# design.md — Design System MyTravel

Dokumen ini mendefinisikan **bahasa visual** project. Setiap nilai di sini WAJIB jadi token di `src/styles.css`. Jangan duplikasi warna/font/spacing di komponen.

---

## 1. Filosofi Desain

- **Mood:** Editorial luxury travel — terinspirasi majalah perjalanan high-end (Condé Nast Traveler) dipadu warmth khas Indonesia.
- **Prinsip:** Generous whitespace, tipografi serif sebagai hero, aksen script handwritten untuk sentuhan elegan, foto travel sebagai pahlawan visual.
- **Hindari:** Gradien ungu-pink, font Inter polos sebagai display, kartu kotak datar, ikon flat tanpa konteks.

---

## 2. Color Tokens

Format: **OKLCH** di `:root` (`src/styles.css`).

| Token                | OKLCH                  | Penjelasan          | Pemakaian                            |
| -------------------- | ---------------------- | ------------------- | ------------------------------------ |
| `--background`       | `oklch(0.98 0.012 85)` | Cream sangat terang | Body background                      |
| `--foreground`       | `oklch(0.18 0.03 250)` | Navy tua            | Body text                            |
| `--navy`             | `oklch(0.22 0.05 250)` | Navy brand          | Heading, CTA primary, footer accent  |
| `--cream`            | `oklch(0.97 0.015 85)` | Cream               | Background section, text on dark     |
| `--gold`             | `oklch(0.72 0.13 75)`  | Emas hangat         | Eyebrow label, ikon highlight, badge |
| `--accent`           | `oklch(0.93 0.02 85)`  | Cream lebih dalam   | Background icon circle               |
| `--muted`            | `oklch(0.95 0.012 85)` | Muted bg            | Surface sekunder                     |
| `--muted-foreground` | `oklch(0.5 0.02 250)`  | Abu kebiruan        | Body sekunder                        |
| `--border`           | `oklch(0.9 0.015 85)`  | Border halus        | Garis pemisah, ring                  |
| `--card`             | `oklch(1 0 0)`         | Putih murni         | Card                                 |

**Aturan:**

- Komponen pakai class semantic: `bg-navy text-cream`, `text-gold`, `bg-accent`.
- Jangan pernah: `text-white`, `bg-black`, `bg-[#0f172a]`.
- Dark mode belum diperlukan, tapi tetap definisikan token agar siap.

---

## 3. Typography

Load via `<link>` di `head()` route, BUKAN `@import` di CSS.

```html
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Pinyon+Script&display=swap"
/>
```

Token di `@theme`:

```css
--font-display: "Cormorant Garamond", serif;
--font-sans: "Inter", system-ui, sans-serif;
--font-script: "Pinyon Script", cursive;
```

| Element       | Font               | Size    | Weight | Tracking                         |
| ------------- | ------------------ | ------- | ------ | -------------------------------- |
| H1 hero       | Cormorant Garamond | 60–72px | 500    | -0.01em                          |
| H2 section    | Cormorant Garamond | 30–40px | 500    | normal                           |
| H3 card       | Cormorant Garamond | 18–24px | 500    | normal                           |
| Eyebrow       | Inter              | 12px    | 600    | 0.25em uppercase, color `gold`   |
| Script accent | Pinyon Script      | 28–32px | 400    | normal, color `gold`             |
| Body          | Inter              | 14–16px | 400    | normal, color `muted-foreground` |
| Micro         | Inter              | 11–12px | 400    | normal                           |

`h1, h2, h3, h4` di-set default `font-display` via `@layer base`.

---

## 4. Spacing & Layout

- **Container:** `max-w-6xl mx-auto px-6`.
- **Section padding:** `py-20` (mobile `py-12`).
- **Grid gap:** `gap-5` untuk card, `gap-8`–`gap-12` antar block besar.
- **Radius:**
  - Card foto: `rounded-2xl` (1.5rem)
  - Pill button & nav: `rounded-full`
  - Input/badge kecil: `rounded-md`
- **Shadow:** `shadow-sm` + `ring-1 ring-border/50` untuk card. Hindari shadow tebal kecuali nav floating (`shadow-lg`).

---

## 5. Komponen Visual Kunci

### 5.1 Navbar

- Floating pill: `rounded-full bg-white/95 backdrop-blur shadow-lg`.
- Active link: `text-navy font-medium` + dot kecil di bawah (`h-1 w-1 rounded-full bg-navy`).
- Inactive: `text-foreground/80 hover:text-navy`.
- CTA kanan: pill `bg-navy text-cream` dengan ikon `MessageCircle`.
- Active state pakai TanStack `activeProps={{ className: "text-navy font-medium" }}`.

### 5.2 Hero

- Background full image (1600x1100), `object-cover`.
- Overlay: `bg-gradient-to-r from-cream/60 via-transparent to-transparent`.
- Script eyebrow: "Explore the Beauty of" → `font-script text-gold text-3xl`.
- H1 dua baris, `text-navy`.
- Curved bottom via inline SVG dengan `fill="var(--cream)"`.

### 5.3 Eyebrow Label

```tsx
<p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">
  TENTANG KAMI
</p>
```

Selalu di atas H2 section.

### 5.4 Stat Counter (About)

- Ikon dalam circle `bg-accent` 56px, ikon `text-gold`.
- Angka `font-display text-2xl text-navy`.
- Label `text-xs text-muted-foreground`.

### 5.5 Service Card

- 5 kolom di desktop (`lg:grid-cols-5`), card `bg-white rounded-2xl p-6 ring-1 ring-border/50`.
- Ikon dalam circle `bg-accent`, ikon `text-navy`.
- Center-aligned.

### 5.6 Advantage Card (image-bg)

- `relative h-64 rounded-2xl overflow-hidden`.
- Gradient overlay: dark variant `from-navy/85`, light variant `from-white/90`.
- Konten anchored bottom-left: ikon → title → desc.

### 5.7 Package Card

- `h-72 rounded-2xl`, image dengan hover scale 105.
- Gradient `from-navy/90 via-navy/30 to-transparent`.
- Badge "Best Seller": `bg-gold text-navy text-[10px] rounded-md`.
- Harga: `font-display text-xl` + suffix `/pax` italic muted.

### 5.8 Testimonial Card

- White card, quote mark besar `text-gold`.
- Avatar 40px circle + bintang gold.

### 5.9 FAQ Accordion

- Pakai `<details>` native atau `Accordion` shadcn.
- Plus icon rotate-45 saat open.

### 5.10 CTA Banner

- `bg-navy text-cream rounded-2xl`, paper-plane icon dalam circle `bg-cream/10`.

### 5.11 Footer

- `bg-cream`, 5 kolom, social icons line-style 16px.

---

## 6. Iconography

- Library: `lucide-react` only.
- Size default: `h-4 w-4` untuk inline, `h-5 w-5` untuk card, `h-6 w-6` untuk hero.
- Stroke width default (2).

---

## 7. Imagery Style

- Warna hangat, golden hour, sedikit film grain feel.
- Subjek: pantai tropis, gunung, kota Asia, traveler dengan pakaian putih/krem.
- Hindari stock photo generik dengan watermark.
- Format: `.jpg` (hero & foto), `.png` hanya untuk transparent.
- Lazy load semua kecuali hero (`loading="lazy"`).

---

## 8. Motion

- Hover scale 105 pada package card image (`transition-transform duration-500`).
- Hindari animasi berlebihan. Kalau perlu, pakai `framer-motion` hanya untuk hero entrance.

---

## 9. Aksesibilitas

- Kontras minimum AA: cek navy on cream (✅), gold on cream (cukup untuk label kecil, JANGAN untuk body text).
- Setiap `<img>` punya `alt` deskriptif (kosong `""` hanya untuk dekoratif).
- Tombol pakai `<button>` atau `<Link>`, jangan `<div onClick>`.
- Focus ring: andalkan default Tailwind, jangan hilangkan `outline`.
