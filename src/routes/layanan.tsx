import { createFileRoute } from "@tanstack/react-router";
import { SectionEyebrow, SectionTitle } from "@/components/shared/SectionEyebrow";
import { services } from "@/data/services";
import { Plane, Hotel, Ship, Car, Compass, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { Service } from "@/data/services";

const iconMap: Record<string, React.ReactNode> = {
  Plane: <Plane className="h-7 w-7" />,
  Hotel: <Hotel className="h-7 w-7" />,
  Ship: <Ship className="h-7 w-7" />,
  Car: <Car className="h-7 w-7" />,
  Compass: <Compass className="h-7 w-7" />,
};

const detailMap: Record<string, { desc: string; features: string[] }> = {
  Plane: {
    desc: "Kami bermitra dengan maskapai terkemuka domestik dan internasional untuk memberikan harga tiket terbaik.",
    features: ["Harga kompetitif", "Reschedule & refund", "e-ticket instan", "Garansi refund"],
  },
  Hotel: {
    desc: "Ribuan pilihan hotel, resort, dan villa dari berbagai kelas. Akomodasi terbaik sesuai kebutuhan dan budget.",
    features: ["Diskon member", "Early check-in", "Free upgrade", "Best rate guarantee"],
  },
  Ship: {
    desc: "Nikmati kemewahan kapal pesiar dengan rute eksotis Nusantara dan Asia. Paket all-inclusive premium.",
    features: ["All-inclusive", "Rute eksotis", "Hiburan onboard", "Fine dining"],
  },
  Car: {
    desc: "Layanan sewa kendaraan dengan driver profesional untuk perjalanan yang nyaman dan aman.",
    features: ["Driver profesional", "Free wifi", "Asuransi", "Antar-jemput"],
  },
  Compass: {
    desc: "Rancang perjalanan impian Anda! Tim ahli akan menyusun itinerary sempurna sesuai preferensi Anda.",
    features: ["Konsultasi gratis", "Itinerary custom", "Private tour", "24/7 support"],
  },
};

export const Route = createFileRoute("/layanan")({
  head: () => ({
    meta: [
      { title: "Layanan — MyTravel" },
      { name: "description", content: "Layanan lengkap perjalanan: tiket pesawat, hotel, kapal pesiar, transportasi, dan tour custom." },
      { property: "og:title", content: "Layanan — MyTravel" },
      { property: "og:description", content: "Layanan lengkap perjalanan dari MyTravel." },
    ],
  }),
  component: LayananPage,
});

function LayananPage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow>Layanan</SectionEyebrow>
          <SectionTitle>Solusi Lengkap Perjalanan Anda</SectionTitle>
          <p className="mt-6 text-sm text-muted-foreground leading-relaxed">
            Dari tiket pesawat hingga tour pribadi, kami menyediakan semua kebutuhan perjalanan
            Anda dalam satu atap dengan layanan profesional dan harga terbaik.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 3).map((s: Service) => (
            <ServiceCard key={s.title} service={s} detail={detailMap[s.icon]} />
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:mx-auto lg:max-w-[calc(66.666%+12px)] lg:grid-cols-2">
          {services.slice(3).map((s: Service) => (
            <ServiceCard key={s.title} service={s} detail={detailMap[s.icon]} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/kontak"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-8 py-3.5 text-sm text-cream transition-all hover:bg-navy/90 hover:-translate-y-0.5"
          >
            Konsultasi Gratis <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({
  service, detail,
}: {
  service: Service;
  detail: { desc: string; features: string[] };
}) {
  return (
    <div className="group relative rounded-2xl bg-white p-8 ring-1 ring-border/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="absolute inset-y-6 left-0 w-0.5 rounded-full bg-gradient-to-b from-gold/80 to-gold/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-gold transition-all duration-300 group-hover:bg-gold/20 group-hover:scale-105">
        {iconMap[service.icon]}
      </div>

      <h2 className="mt-6 font-display text-xl text-navy">{service.title}</h2>

      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
        {detail.desc}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {detail.features.map((f) => (
          <span
            key={f}
            className="rounded-full bg-accent px-3 py-1 text-[11px] text-muted-foreground transition-all group-hover:bg-gold/10 group-hover:text-gold"
          >
            {f}
          </span>
        ))}
      </div>
    </div>
  );
}
