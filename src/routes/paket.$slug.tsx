import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";
import { PillButton } from "@/components/shared/PillButton";
import { packages } from "@/data/packages";
import { Check, X, MapPin, Clock, Sun } from "lucide-react";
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

export const Route = createFileRoute("/paket/$slug")({
  head: ({ params }) => {
    const pkg = packages.find((p) => p.slug === params.slug);
    return {
      meta: [
        { title: pkg ? `${pkg.title} — MyTravel` : "Paket Tidak Ditemukan — MyTravel" },
        { name: "description", content: pkg ? `${pkg.title} - ${pkg.duration} mulai ${pkg.price}` : "" },
        { property: "og:title", content: pkg ? `${pkg.title} — MyTravel` : "" },
        { property: "og:description", content: pkg ? `${pkg.title} - ${pkg.duration} mulai ${pkg.price}` : "" },
      ],
    };
  },
  component: PaketDetailPage,
});

function PaketDetailPage() {
  const { slug } = Route.useParams();
  const pkg = packages.find((p) => p.slug === slug);

  if (!pkg) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <h1 className="font-display text-4xl text-navy">Paket Tidak Ditemukan</h1>
        <Link to="/paket" className="mt-8 rounded-full bg-navy px-6 py-3 text-sm text-cream">
          Kembali ke Paket
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28">
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <img
          src={resolveImage(pkg.slug, pkg.image)}
          alt={pkg.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-8">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs text-cream/60 uppercase tracking-wider">{pkg.destination}</p>
            <h1 className="mt-1 font-display text-5xl text-cream">{pkg.title}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-6">
              <span className="flex items-center gap-2 text-sm text-cream/80">
                <Clock className="h-4 w-4" /> {pkg.duration}
              </span>
              <span className="flex items-center gap-2 text-sm text-cream/80">
                <MapPin className="h-4 w-4" /> {pkg.highlights.join(", ")}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-16 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionEyebrow>Itinerary</SectionEyebrow>
            <h2 className="mt-2 font-display text-3xl text-navy">Rencana Perjalanan</h2>
            <div className="mt-8 space-y-6">
              {pkg.itinerary.map((day) => (
                <div key={day.day} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-sm font-semibold text-navy">
                      {day.day}
                    </div>
                    <div className="mt-1 h-full w-px bg-border" />
                  </div>
                  <div className="flex-1 pb-6">
                    <h3 className="font-display text-lg text-navy">{day.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{day.details}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-6 ring-1 ring-border/50">
                <h3 className="flex items-center gap-2 font-display text-lg text-navy">
                  <Check className="h-4 w-4 text-green-600" /> Include
                </h3>
                <ul className="mt-4 space-y-2">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-3.5 w-3.5 shrink-0 text-green-600" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-white p-6 ring-1 ring-border/50">
                <h3 className="flex items-center gap-2 font-display text-lg text-navy">
                  <X className="h-4 w-4 text-red-500" /> Exclude
                </h3>
                <ul className="mt-4 space-y-2">
                  {pkg.excludes.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <X className="h-3.5 w-3.5 shrink-0 text-red-500" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div>
            <div className="sticky top-28 rounded-2xl bg-white p-6 ring-1 ring-border/50">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Mulai dari</p>
                <p className="font-display text-4xl text-navy">
                  {pkg.price}
                  <span className="text-sm italic text-muted-foreground">/pax</span>
                </p>
              </div>
              <hr className="my-6 border-border" />
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 text-gold" /> {pkg.duration}
                </li>
                <li className="flex items-center gap-3 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-gold" /> {pkg.highlights.slice(0, 2).join(" & ")}
                </li>
                <li className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Sun className="h-4 w-4 text-gold" /> Include & Exclude tersedia
                </li>
              </ul>
              <div className="mt-8 space-y-3">
                <PillButton to="/kontak" variant="gold" className="w-full justify-center">
                  Pesan Sekarang
                </PillButton>
                <PillButton to="/paket" variant="outline" className="w-full justify-center">
                  Lihat Paket Lain
                </PillButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
