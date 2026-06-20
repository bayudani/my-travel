import { createFileRoute, Link } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Advantages } from "@/components/sections/Advantages";
import { PackagesCarousel } from "@/components/sections/PackagesCarousel";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { FaqList } from "@/components/sections/FaqList";
import { SectionEyebrow, SectionTitle } from "@/components/shared/SectionEyebrow";
import { TestimonialCard } from "@/components/sections/TestimonialCard";
import { ChevronRight } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { faqs } from "@/data/faqs";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MyTravel — Agen Perjalanan Terpercaya" },
      { name: "description", content: "Nikmati pengalaman perjalanan tak terlupakan bersama MyTravel. Destinasi eksotis, layanan premium, dan harga terbaik." },
      { property: "og:title", content: "MyTravel — Agen Perjalanan Terpercaya" },
      { property: "og:description", content: "Nikmati pengalaman perjalanan tak terlupakan bersama MyTravel." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicesGrid />
      <Advantages />
      <PackagesCarousel limit={4} />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex items-end justify-between">
          <div>
            <SectionEyebrow>Testimoni</SectionEyebrow>
            <SectionTitle>Apa Kata Mereka</SectionTitle>
          </div>
          <Link to="/testimoni" className="hidden items-center gap-1 text-sm text-navy sm:inline-flex">
            Lihat Semua <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {testimonials.slice(0, 1).map((t) => (
            <TestimonialCard key={t.name} t={t} featured />
          ))}
          {testimonials.slice(1, 3).map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </div>
      </section>

      <section className="bg-muted/50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between">
            <div>
            <SectionEyebrow>Galeri</SectionEyebrow>
            <SectionTitle>Momen Perjalanan</SectionTitle>
            </div>
            <Link to="/galeri" className="hidden items-center gap-1 text-sm text-navy sm:inline-flex">
              Lihat Semua <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12">
            <GalleryGrid limit={4} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid items-start gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <SectionEyebrow>FAQ</SectionEyebrow>
            <SectionTitle>Pertanyaan Umum</SectionTitle>
            <p className="mt-4 text-sm text-muted-foreground">
              Temukan jawaban cepat untuk pertanyaan yang paling sering diajukan.
            </p>
            <Link
              to="/faq"
              className="mt-6 inline-flex items-center gap-1 text-sm text-navy font-medium"
            >
              Lihat Semua FAQ <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-3">
            <FaqList items={faqs.slice(0, 4)} />
          </div>
        </div>
      </section>
    </>
  );
}
