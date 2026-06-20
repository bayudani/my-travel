import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { SectionEyebrow, SectionTitle } from "@/components/shared/SectionEyebrow";
import { packages } from "@/data/packages";
import type { Package } from "@/data/packages";

export function PackagesCarousel({ limit }: { limit?: number }) {
  const items = limit ? packages.slice(0, limit) : packages;

  return (
    <section className="bg-muted/50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-end justify-between">
          <div>
            <SectionEyebrow>Paket Wisata</SectionEyebrow>
            <SectionTitle>
              Pilihan Paket Terbaik
            </SectionTitle>
          </div>
          {limit && (
            <Link
              to="/paket"
              className="hidden items-center gap-1 text-sm text-navy sm:inline-flex"
            >
              Lihat Semua <ChevronRight className="h-4 w-4" />
            </Link>
          )}
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p: Package, i: number) => (
            <Link
              key={p.slug}
              to="/paket/$slug"
              params={{ slug: p.slug }}
              className={`group relative overflow-hidden rounded-2xl ${
                i === 0 ? "sm:col-span-2 sm:row-span-2 h-96 sm:h-[472px]" : "h-72"
              }`}
            >
              <img
                src={p.image}
                alt={p.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                {p.bestSeller && (
                  <span className="mb-2 inline-block rounded-md bg-gold px-2 py-0.5 text-[10px] font-semibold text-navy">
                    Best Seller
                  </span>
                )}
                <h3 className={`font-display text-cream ${i === 0 ? "text-3xl" : "text-xl"}`}>
                  {p.title}
                </h3>
                <p className="mt-1 text-xs text-cream/70">{p.duration}</p>
                {i === 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {p.highlights.slice(0, 3).map((h) => (
                      <span key={h} className="rounded-md bg-cream/20 px-2 py-0.5 text-[10px] text-cream">
                        {h}
                      </span>
                    ))}
                  </div>
                )}
                <p className={`mt-2 font-display text-cream ${i === 0 ? "text-2xl" : "text-xl"}`}>
                  {p.price}
                  <span className="text-xs italic text-cream/60">/pax</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
        {limit && (
          <div className="mt-8 text-center sm:hidden">
            <Link
              to="/paket"
              className="inline-flex items-center gap-1 text-sm text-navy"
            >
              Lihat Semua Paket <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
