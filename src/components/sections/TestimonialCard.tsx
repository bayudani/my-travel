import { Star } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";

export function TestimonialCard({ t, featured }: { t: Testimonial; featured?: boolean }) {
  if (featured) {
    return (
      <div className="rounded-2xl bg-navy p-8 text-cream ring-1 ring-navy/50 sm:col-span-2">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <img
            src={t.avatar}
            alt={t.name}
            className="h-16 w-16 rounded-full object-cover ring-2 ring-gold/50"
            loading="lazy"
          />
          <div className="flex-1">
            <p className="text-4xl font-serif text-gold/60 leading-none">&ldquo;</p>
            <p className="mt-2 text-sm text-cream/90 leading-relaxed">{t.text}</p>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-cream">{t.name}</p>
                <p className="text-xs text-cream/60">{t.location}</p>
              </div>
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white p-6 ring-1 ring-border/50 transition-all hover:-translate-y-0.5 hover:shadow-md">
      <p className="text-4xl font-serif text-gold leading-none">&ldquo;</p>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
        {t.text}
      </p>
      <div className="mt-4 flex items-center gap-3">
        <img
          src={t.avatar}
          alt={t.name}
          className="h-10 w-10 rounded-full object-cover"
          loading="lazy"
        />
        <div>
          <p className="text-sm font-medium text-navy">{t.name}</p>
          <p className="text-xs text-muted-foreground">{t.location}</p>
        </div>
      </div>
      <div className="mt-3 flex gap-0.5">
        {Array.from({ length: t.rating }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
        ))}
      </div>
    </div>
  );
}
