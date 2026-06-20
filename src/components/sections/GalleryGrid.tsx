import { gallery } from "@/data/gallery";
import type { GalleryItem } from "@/data/gallery";

export function GalleryGrid({ limit }: { limit?: number }) {
  const items = limit ? gallery.slice(0, limit) : gallery;

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {items.map((g: GalleryItem, i: number) => {
        const isWide = i % 5 === 0;
        const isTall = i % 5 === 2 && i !== 0;
        return (
          <div
            key={g.src}
            className={`group relative overflow-hidden rounded-2xl ${
              isWide ? "col-span-2 row-span-2 h-[536px]" : ""
            } ${isTall ? "row-span-2 h-[536px]" : ""}
            ${!isWide && !isTall ? "h-64" : ""}`}
          >
            <img
              src={g.src}
              alt={g.alt}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="absolute bottom-0 left-0 p-4 opacity-0 transition-opacity group-hover:opacity-100">
              <p className="text-sm text-cream">{g.alt}</p>
              <span className="mt-1 inline-block rounded-md bg-gold/90 px-2 py-0.5 text-[10px] text-navy">
                {g.category}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
