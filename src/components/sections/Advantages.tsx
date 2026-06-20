import { Shield, Headphones, BadgePercent, Map } from "lucide-react";
import { SectionEyebrow, SectionTitle } from "@/components/shared/SectionEyebrow";
import { advantages } from "@/data/advantages";
import type { Advantage } from "@/data/advantages";
import agentImg from "@/assets/agent.jpg";
import aboutImg from "@/assets/about.jpg";
import mountainsImg from "@/assets/mountains.jpg";
import cappadociaImg from "@/assets/cappadocia.jpg";

const iconMap: Record<string, React.ReactNode> = {
  Shield: <Shield className="h-6 w-6 text-cream" />,
  Headphones: <Headphones className="h-6 w-6 text-cream" />,
  BadgePercent: <BadgePercent className="h-6 w-6 text-cream" />,
  Map: <Map className="h-6 w-6 text-cream" />,
};

const localImages: Record<string, string> = {
  "Terpercaya & Berlisensi": agentImg,
  "24/7 Customer Service": aboutImg,
  "Harga Bersaing": mountainsImg,
  "Itinerary Lengkap": cappadociaImg,
};

export function Advantages() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="text-center">
        <SectionEyebrow>Mengapa MyTravel?</SectionEyebrow>
        <div className="flex justify-center">
          <SectionTitle>Keunggulan Kami</SectionTitle>
        </div>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-6">
        {advantages.map((a: Advantage, i: number) => (
          <div
            key={a.title}
            className={`group relative overflow-hidden rounded-2xl ${
              i === 0 ? "md:col-span-4 md:row-span-2 h-96" : "md:col-span-2 h-48"
            }`}
          >
            <img
              src={localImages[a.title]}
              alt={a.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/60 via-50% to-navy/10" />
            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute bottom-0 left-0 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cream/20 backdrop-blur-sm">
                  {iconMap[a.icon]}
                </div>
                <div>
                  <h3 className="font-display text-lg text-cream drop-shadow-sm">{a.title}</h3>
                  <p className={`mt-1 text-xs text-cream/80 ${i === 0 ? "max-w-md" : ""}`}>
                    {a.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
