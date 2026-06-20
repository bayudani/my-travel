import { Plane, Hotel, Ship, Car, Compass } from "lucide-react";
import { SectionEyebrow, SectionTitle } from "@/components/shared/SectionEyebrow";
import { services } from "@/data/services";
import type { Service } from "@/data/services";

const iconMap: Record<string, React.ReactNode> = {
  Plane: <Plane className="h-5 w-5 text-navy" />,
  Hotel: <Hotel className="h-5 w-5 text-navy" />,
  Ship: <Ship className="h-5 w-5 text-navy" />,
  Car: <Car className="h-5 w-5 text-navy" />,
  Compass: <Compass className="h-5 w-5 text-navy" />,
};

export function ServicesGrid() {
  return (
    <section className="bg-muted/50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-end gap-12 lg:grid-cols-2">
          <div>
            <SectionEyebrow>Layanan Kami</SectionEyebrow>
            <SectionTitle>
              Solusi Lengkap
              <br />
              Perjalanan
            </SectionTitle>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed lg:text-right">
            Dari tiket pesawat hingga tour custom, kami siap membantu setiap kebutuhan perjalanan Anda dengan layanan profesional dan harga terbaik.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {services.slice(0, 3).map((s: Service) => (
            <div
              key={s.title}
              className="rounded-2xl bg-white p-6 text-center ring-1 ring-border/50 transition-all hover:-translate-y-1 hover:shadow-md lg:col-span-2"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent">
                {iconMap[s.icon]}
              </div>
              <h3 className="mt-4 font-display text-lg text-navy">{s.title}</h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
          <div className="sm:col-span-2 lg:col-span-6">
            <div className="grid grid-cols-2 gap-5">
              {services.slice(3).map((s: Service) => (
                <div
                  key={s.title}
                  className="rounded-2xl bg-white p-5 ring-1 ring-border/50 transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent">
                      {iconMap[s.icon]}
                    </div>
                    <div>
                      <h3 className="font-display text-base text-navy">{s.title}</h3>
                      <p className="mt-1 text-xs text-muted-foreground">{s.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
