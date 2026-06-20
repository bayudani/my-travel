import { createFileRoute } from "@tanstack/react-router";
import { SectionEyebrow, SectionTitle } from "@/components/shared/SectionEyebrow";
import { GalleryGrid } from "@/components/sections/GalleryGrid";

export const Route = createFileRoute("/galeri")({
  head: () => ({
    meta: [
      { title: "Galeri — MyTravel" },
      { name: "description", content: "Jelajahi momen-momen indah perjalanan dari para wisatawan MyTravel." },
      { property: "og:title", content: "Galeri — MyTravel" },
      { property: "og:description", content: "Jelajahi momen-momen indah perjalanan dari para wisatawan MyTravel." },
    ],
  }),
  component: GaleriPage,
});

function GaleriPage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-6xl px-6 py-8">
        <SectionEyebrow>Galeri</SectionEyebrow>
        <SectionTitle>Momen Perjalanan</SectionTitle>
        <p className="mt-4 max-w-xl text-sm text-muted-foreground">
          Setiap gambar bercerita tentang keindahan dunia yang menunggu untuk Anda jelajahi.
        </p>
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <GalleryGrid />
      </section>
    </div>
  );
}
