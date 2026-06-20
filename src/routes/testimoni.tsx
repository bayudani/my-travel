import { createFileRoute } from "@tanstack/react-router";
import { SectionEyebrow, SectionTitle } from "@/components/shared/SectionEyebrow";
import { TestimonialCard } from "@/components/sections/TestimonialCard";
import { testimonials } from "@/data/testimonials";

export const Route = createFileRoute("/testimoni")({
  head: () => ({
    meta: [
      { title: "Testimoni — MyTravel" },
      { name: "description", content: "Lihat apa kata pelanggan kami tentang pengalaman perjalanan bersama MyTravel." },
      { property: "og:title", content: "Testimoni — MyTravel" },
      { property: "og:description", content: "Lihat apa kata pelanggan kami tentang pengalaman perjalanan bersama MyTravel." },
    ],
  }),
  component: TestimoniPage,
});

function TestimoniPage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-6xl px-6 py-8">
        <SectionEyebrow>Testimoni</SectionEyebrow>
        <SectionTitle>Apa Kata Mereka</SectionTitle>
        <p className="mt-4 max-w-xl text-sm text-muted-foreground">
          Kepuasan pelanggan adalah kebanggaan terbesar kami. Berikut pengalaman mereka bersama MyTravel.
        </p>
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-5 sm:grid-cols-2">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} t={t} featured={i === 0} />
          ))}
        </div>
      </section>
    </div>
  );
}
