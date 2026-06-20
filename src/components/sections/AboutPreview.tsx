import { Link } from "@tanstack/react-router";
import { SectionEyebrow, SectionTitle } from "@/components/shared/SectionEyebrow";
import { PillButton } from "@/components/shared/PillButton";
import aboutImg from "@/assets/about.jpg";

export function AboutPreview() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid items-center gap-8 lg:grid-cols-7">
        <div className="relative lg:col-span-4">
          <div className="relative z-10 overflow-hidden rounded-2xl">
            <img
              src={aboutImg}
              alt="Destinasi Santorini"
              className="h-[420px] w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 z-20 hidden rounded-2xl bg-white p-5 shadow-lg ring-1 ring-border/50 lg:block">
            <p className="font-display text-3xl text-navy">10+</p>
            <p className="text-xs text-muted-foreground">Tahun Pengalaman</p>
          </div>
          <div className="absolute -left-4 -top-4 h-24 w-24 rounded-full border-2 border-dashed border-gold/30 lg:block hidden" />
        </div>
        <div className="lg:col-span-3 lg:pl-6">
          <SectionEyebrow>Tentang MyTravel</SectionEyebrow>
          <SectionTitle>
            Mitra Perjalanan
            <br />
            Terpercaya Anda
          </SectionTitle>
          <p className="mt-6 text-sm text-muted-foreground leading-relaxed">
            MyTravel hadir untuk mewujudkan liburan impian Anda. Dengan pengalaman lebih dari 10 tahun di industri perjalanan, kami telah membantu ribuan wisatawan menjelajahi keindahan Nusantara dan dunia.
          </p>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
            Tim profesional kami berkomitmen memberikan pelayanan terbaik, dari perencanaan hingga perjalanan selesai. Kepuasan Anda adalah prioritas utama kami.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <PillButton to="/tentang" variant="navy">
              Selengkapnya
            </PillButton>
            <PillButton to="/testimoni" variant="outline">
              Testimoni
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
