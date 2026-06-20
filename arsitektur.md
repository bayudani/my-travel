# arsitektur.md — Arsitektur Project MyTravel

Cetak biru teknis. Ikuti urutan implementasi dari atas ke bawah.

---

## 1. Struktur Direktori Lengkap

```
project-root/
├── AGENTS.md
├── design.md
├── arsitektur.md
├── package.json
├── vite.config.ts
├── tsconfig.json
├── src/
│   ├── styles.css              # Tailwind v4 + design tokens
│   ├── router.tsx
│   ├── start.ts
│   ├── server.ts
│   ├── routeTree.gen.ts        # auto-generated, JANGAN edit manual
│   ├── routes/
│   │   ├── __root.tsx          # Shell + Navbar + Footer + <Outlet/>
│   │   ├── index.tsx           # /
│   │   ├── tentang.tsx         # /tentang
│   │   ├── paket.tsx           # /paket
│   │   ├── paket.$slug.tsx     # /paket/:slug
│   │   ├── layanan.tsx         # /layanan
│   │   ├── galeri.tsx          # /galeri
│   │   ├── testimoni.tsx       # /testimoni
│   │   ├── faq.tsx             # /faq
│   │   └── kontak.tsx          # /kontak
│   ├── components/
│   │   ├── ui/                 # shadcn (sudah ada)
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── CtaBanner.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── AboutPreview.tsx
│   │   │   ├── ServicesGrid.tsx
│   │   │   ├── Advantages.tsx
│   │   │   ├── PackagesCarousel.tsx
│   │   │   ├── TestimonialCard.tsx
│   │   │   ├── GalleryGrid.tsx
│   │   │   └── FaqList.tsx
│   │   └── shared/
│   │       ├── Logo.tsx
│   │       ├── SectionEyebrow.tsx
│   │       └── PillButton.tsx
│   ├── data/
│   │   ├── packages.ts
│   │   ├── services.ts
│   │   ├── advantages.ts
│   │   ├── testimonials.ts
│   │   ├── gallery.ts
│   │   ├── faqs.ts
│   │   └── nav.ts
│   ├── lib/
│   │   └── utils.ts
│   └── assets/                 # gambar generated
│       ├── hero.jpg
│       ├── about.jpg
│       ├── bali.jpg
│       ├── labuan.jpg
│       ├── tokyo.jpg
│       ├── singapore.jpg
│       ├── agent.jpg
│       ├── mountains.jpg
│       ├── cappadocia.jpg
│       ├── g1.jpg … g8.jpg
│       ├── testi.jpg
│       └── footer.jpg
```

---

## 2. Routing Map

| URL            | File                     | Loader?                                   | Komponen utama                                                                                                                       |
| -------------- | ------------------------ | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | --- |
| `/`            | `routes/index.tsx`       | —                                         | Hero, AboutPreview, ServicesGrid, Advantages, PackagesCarousel (limit 4), Testimoni preview, GalleryGrid (4), FaqList (4), CtaBanner |
| `/tentang`     | `routes/tentang.tsx`     | —                                         | Hero kecil, story panjang, visi-misi, tim, stat counter                                                                              |
| `/paket`       | `routes/paket.tsx`       | —                                         | Filter (destinasi/durasi), grid semua paket                                                                                          |
| `/paket/$slug` | `routes/paket.$slug.tsx` | `params.slug` → lookup `data/packages.ts` | Gallery, itinerary day-by-day, harga, include/exclude, CTA WA                                                                        |     |
| `/layanan`     | `routes/layanan.tsx`     | —                                         | Detail 5 layanan + FAQ singkat per layanan                                                                                           |
| `/galeri`      | `routes/galeri.tsx`      | —                                         | Masonry / grid penuh, lightbox                                                                                                       |
| `/testimoni`   | `routes/testimoni.tsx`   | —                                         | Grid semua testimoni                                                                                                                 |
| `/faq`         | `routes/faq.tsx`         | —                                         | Accordion lengkap dikelompokkan kategori                                                                                             |
| `/kontak`      | `routes/kontak.tsx`      | —                                         | Info kontak, form (mailto: untuk versi awal), embed map                                                                              |

**404:** `__root.tsx` set `notFoundComponent` → halaman dengan ilustrasi + tombol kembali ke `/`.

---

## 3. Kontrak Tiap Route File

```tsx
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/paket")({
  head: () => ({
    meta: [
      { title: "Paket Wisata — MyTravel" },
      {
        name: "description",
        content: "Pilih paket wisata domestik & internasional terbaik.",
      },
      { property: "og:title", content: "Paket Wisata — MyTravel" },
      {
        property: "og:description",
        content: "Pilih paket wisata domestik & internasional terbaik.",
      },
    ],
  }),
  component: PaketPage,
});

function PaketPage() {
  /* ... */
}
```

Aturan:

- Title & description **unik** per halaman.
- Untuk dynamic route, generate meta dari loader data.
- Wajib import `<Link>` dari `@tanstack/react-router`.

---

## 4. `__root.tsx` (Shell)

Tanggung jawab:

1. `<html>`, `<head>` (preconnect Google Fonts, stylesheet fonts).
2. Render `<Navbar />` (sticky/floating).
3. Render `<Outlet />` ← WAJIB, jangan hilangkan.
4. Render `<CtaBanner />` + `<Footer />`.
5. Set `notFoundComponent` & `errorComponent`.

Catatan: Hero punya navbar transparan-overlay → solusinya, Navbar pakai `position: fixed top-6 inset-x-0 z-50` dan halaman `/` berikan padding-top 0 (hero sudah full bleed). Halaman lain berikan `pt-28` di section pertama.

---

## 5. Data Layer

`src/data/packages.ts`:

```ts
import bali from "@/assets/bali.jpg";
// ...

export type Package = {
  slug: string;
  title: string;
  duration: string;
  price: string;
  image: string;
  bestSeller?: boolean;
  destination: "Domestik" | "Internasional";
  highlights: string[];
  itinerary: { day: number; title: string; details: string }[];
  includes: string[];
  excludes: string[];
};

export const packages: Package[] = [
  {
    slug: "bali-paradise",
    title: "Bali Paradise",
    duration: "4 Hari 3 Malam",
    price: "Rp 3.950.000",
    image: bali,
    bestSeller: true,
    destination: "Domestik",
    highlights: ["Uluwatu", "Ubud", "Tanah Lot"],
    itinerary: [
      { day: 1, title: "Arrival & Kuta", details: "..." },
      // ...
    ],
    includes: ["Hotel 3★", "Tiket masuk", "Tour leader"],
    excludes: ["Tiket pesawat", "Pengeluaran pribadi"],
  },
  // labuan-bajo, tokyo-explorer, singapore-escape, ...
];

export const getPackageBySlug = (slug: string) =>
  packages.find((p) => p.slug === slug);
```

`src/data/nav.ts`:

```ts
export const navLinks = [
  { label: "Beranda", to: "/" },
  { label: "Tentang Kami", to: "/tentang" },
  { label: "Paket", to: "/paket" },
  { label: "Layanan", to: "/layanan" },
  { label: "Galeri", to: "/galeri" },
  { label: "Testimoni", to: "/testimoni" },
  { label: "FAQ", to: "/faq" },
  { label: "Kontak", to: "/kontak" },
] as const;
```

Navbar map `navLinks` → `<Link to={item.to} activeProps={{ className: "..." }}>`.

---

## 6. Asset Generation Plan

Gunakan tool `imagegen` (quality `fast`, kecuali hero pakai `standard`):

| File             | Prompt singkat                                                       | Size      |
| ---------------- | -------------------------------------------------------------------- | --------- |
| `hero.jpg`       | Tropical sea overlook, infinity pool edge, golden hour, cinematic    | 1600x1100 |
| `about.jpg`      | Santorini-style white buildings & blue dome, traveler in white dress | 800x600   |
| `bali.jpg`       | Bali rice terrace + temple, lush green                               | 800x900   |
| `labuan.jpg`     | Padar island viewpoint, turquoise bays                               | 800x900   |
| `tokyo.jpg`      | Shibuya neon night, cherry blossom corner                            | 800x900   |
| `singapore.jpg`  | Marina Bay skyline at blue hour                                      | 800x900   |
| `agent.jpg`      | Smiling Asian female travel agent with headset, warm light           | 800x800   |
| `mountains.jpg`  | Misty mountain range at sunrise, layered silhouettes                 | 800x800   |
| `cappadocia.jpg` | Cappadocia hot air balloons at dawn                                  | 800x800   |
| `g1`–`g8.jpg`    | Variasi travel moment (beach, market, temple, hiking, café)          | 600x600   |
| `testi.jpg`      | Friendly Indonesian woman portrait, soft background                  | 200x200   |
| `footer.jpg`     | Wide tropical coastline strip                                        | 800x300   |

Simpan semua di `src/assets/`, import ES6 (`import bali from "@/assets/bali.jpg"`).

---

## 7. Styling Pipeline

`src/styles.css` urutan:

```css
@import "tailwindcss" source(none);
@source "../src";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  /* radius, color-*, font-* (lihat design.md) */
}

:root {
  /* OKLCH tokens (lihat design.md) */
}

@layer base {
  * {
    border-color: var(--color-border);
  }
  body {
    background: var(--color-background);
    color: var(--color-foreground);
    font-family: var(--font-sans);
  }
  h1,
  h2,
  h3,
  h4 {
    font-family: var(--font-display);
  }
}
```

**Larangan:** `@import url("https://fonts.googleapis.com/...")` — gagal di Lightning CSS. Load fonts via `<link>` di route head.

---

## 8. Navigation Pattern

```tsx
// components/layout/Navbar.tsx
import { Link } from "@tanstack/react-router";
import { navLinks } from "@/data/nav";

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-6 z-50 px-6">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full bg-white/95 px-5 py-3 shadow-lg backdrop-blur">
        <Logo />
        <ul className="hidden items-center gap-7 text-sm lg:flex">
          {navLinks.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "text-navy font-medium" }}
                inactiveProps={{
                  className: "text-foreground/80 hover:text-navy",
                }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          to="/kontak"
          className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2.5 text-sm text-cream"
        >
          <MessageCircle className="h-4 w-4" /> Hubungi Kami
        </Link>
      </nav>
    </header>
  );
}
```

`<Link>` WAJIB digunakan untuk semua navigasi antar route. Hash anchor (`#`) hanya untuk in-page scroll (mis. ToC di halaman FAQ).

---

## 9. Error & Not Found

```tsx
// __root.tsx
import { createRootRoute, Outlet } from "@tanstack/react-router";

export const Route = createRootRoute({
  notFoundComponent: NotFound,
  errorComponent: ErrorPage,
  component: RootLayout,
});

function NotFound() {
  /* ilustrasi + <Link to="/">Kembali</Link> */
}
function ErrorPage({ error, reset }) {
  const router = useRouter();
  return (
    <button
      onClick={() => {
        reset();
        router.invalidate();
      }}
    >
      Coba lagi
    </button>
  );
}
```

Wajib import `useRouter` dari `@tanstack/react-router`.

---

## 10. Build & Verifikasi

```bash
bun install
bun run dev          # cek di localhost:8080
bun run build        # harus sukses tanpa error
```

Checklist verifikasi manual (Playwright headless):

1. Buka `/` → screenshot hero.
2. Klik tiap menu Navbar → URL berubah, screenshot, pastikan konten unik.
3. Buka `/paket/bali-paradise` → detail muncul.
4. Buka `/halaman-tidak-ada` → 404 page tampil.
5. Resize 375×800, 768×1024, 1280×800 → screenshot tiap halaman.

---

## 11. Roadmap Lanjutan (opsional, perlu Lovable Cloud)

- Form kontak → simpan ke tabel `inquiries` + email notif (Resend).
- Admin login → CRUD paket via Supabase + RLS.
- Booking flow → integrasi Stripe/Paddle.
- Multi-bahasa (ID/EN) via `@tanstack/router` search params.

Aktifkan Lovable Cloud HANYA saat fitur di atas diminta user.
