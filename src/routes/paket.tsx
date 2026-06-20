import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { SectionEyebrow, SectionTitle } from "@/components/shared/SectionEyebrow";
import { packages } from "@/data/packages";
import type { Package } from "@/data/packages";
import baliImg from "@/assets/bali.jpg";
import labuanImg from "@/assets/labuan.jpg";
import tokyoImg from "@/assets/tokyo.jpg";
import singaporeImg from "@/assets/singapore.jpg";

const localImages: Record<string, string> = {
  "bali-paradise": baliImg,
  "labuan-bajo": labuanImg,
  "tokyo-explorer": tokyoImg,
  "singapore-escape": singaporeImg,
};

const resolveImage = (slug: string, original: string) => localImages[slug] || original;

const filters = ["Semua", "Domestik", "Internasional"] as const;

export const Route = createFileRoute("/paket")({
  head: () => ({
    meta: [
      { title: "Paket Wisata — MyTravel" },
      { name: "description", content: "Pilih paket wisata domestik & internasional terbaik dari MyTravel." },
      { property: "og:title", content: "Paket Wisata — MyTravel" },
      { property: "og:description", content: "Pilih paket wisata domestik & internasional terbaik." },
    ],
  }),
  component: PaketPage,
});

function PaketPage() {
  const [activeFilter, setActiveFilter] = useState<string>("Semua");
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isDetail = pathname !== "/paket";

  if (isDetail) return <Outlet />;

  const filtered = activeFilter === "Semua"
    ? packages
    : packages.filter((p) => p.destination === activeFilter);

  return (
    <div className="pt-28">
      <section className="mx-auto max-w-6xl px-6 py-8">
        <SectionEyebrow>Paket Wisata</SectionEyebrow>
        <SectionTitle>Pilih Petualangan Anda</SectionTitle>
        <p className="mt-4 max-w-xl text-sm text-muted-foreground">
          Dari keindahan Nusantara hingga pesona dunia, temukan paket perjalanan yang sesuai dengan impian Anda.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-4">
        <div className="flex flex-wrap gap-3">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`rounded-full px-5 py-2 text-sm transition-all ${
                activeFilter === f
                  ? "bg-navy text-cream"
                  : "bg-white text-muted-foreground ring-1 ring-border/50 hover:text-navy"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p: Package, i: number) => (
            <Link
              key={p.slug}
              to="/paket/$slug"
              params={{ slug: p.slug }}
              className={`group relative overflow-hidden rounded-2xl ${
                i === 0 ? "lg:col-span-2 lg:row-span-2 h-80 lg:h-[520px]" : "h-80"
              }`}
            >
              <img
                src={resolveImage(p.slug, p.image)}
                alt={p.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                {p.bestSeller && (
                  <span className="mb-2 inline-block rounded-md bg-gold px-2 py-0.5 text-[10px] font-semibold text-navy">
                    Best Seller
                  </span>
                )}
                <p className="text-xs text-cream/60 uppercase tracking-wider">{p.destination}</p>
                <h3 className={`mt-1 font-display text-cream ${i === 0 ? "text-3xl" : "text-2xl"}`}>
                  {p.title}
                </h3>
                <p className="text-xs text-cream/70">{p.duration}</p>
                {i === 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.highlights.map((h) => (
                      <span key={h} className="rounded-md bg-cream/20 px-2 py-0.5 text-[10px] text-cream">
                        {h}
                      </span>
                    ))}
                  </div>
                )}
                <p className={`mt-3 font-display text-cream ${i === 0 ? "text-3xl" : "text-2xl"}`}>
                  {p.price}
                  <span className="text-xs italic text-cream/60">/pax</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
