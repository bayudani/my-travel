import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SectionEyebrow, SectionTitle } from "@/components/shared/SectionEyebrow";
import { faqs } from "@/data/faqs";
import { Plus, Minus, Search, Mail, MessageCircle, ChevronRight } from "lucide-react";

const categories = [...new Set(faqs.map((f) => f.category))];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — MyTravel" },
      { name: "description", content: "Pertanyaan yang sering diajukan tentang layanan perjalanan MyTravel." },
      { property: "og:title", content: "FAQ — MyTravel" },
      { property: "og:description", content: "Pertanyaan yang sering diajukan tentang layanan perjalanan MyTravel." },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  const [activeCat, setActiveCat] = useState<string>("Semua");
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const filtered = activeCat === "Semua"
    ? faqs
    : faqs.filter((f) => f.category === activeCat);

  return (
    <div className="pt-28">
      <section className="relative overflow-hidden bg-gradient-to-b from-navy/5 to-transparent">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.08)_0%,transparent_60%)]" />
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="mx-auto max-w-2xl text-center">
            <SectionEyebrow>FAQ</SectionEyebrow>
            <SectionTitle>Pertanyaan Umum</SectionTitle>
            <p className="mt-6 text-sm text-muted-foreground leading-relaxed">
              Temukan jawaban cepat untuk pertanyaan yang paling sering diajukan. Tidak menemukan yang Anda cari? Hubungi kami langsung.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-4">
        <div className="flex flex-wrap justify-center gap-3">
          {["Semua", ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => { setActiveCat(cat); setOpenIdx(null); }}
              className={`rounded-full px-5 py-2 text-sm transition-all duration-200 ${
                activeCat === cat
                  ? "bg-navy text-cream shadow-md"
                  : "bg-white text-muted-foreground ring-1 ring-border/50 hover:text-navy hover:ring-gold/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-20">
        <div className="mt-10 space-y-3">
          {filtered.map((faq, i) => {
            const isOpen = openIdx === i;
            return (
              <div
                key={i}
                className={`group overflow-hidden rounded-2xl bg-white ring-1 transition-all duration-200 ${
                  isOpen
                    ? "ring-gold/50 shadow-md"
                    : "ring-border/50 hover:ring-border hover:shadow-sm"
                }`}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <div className="flex items-start gap-4">
                    <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold transition-all ${
                      isOpen ? "bg-gold text-navy" : "bg-accent text-muted-foreground"
                    }`}>
                      {i + 1}
                    </span>
                    <span className={`text-sm font-medium transition-colors ${
                      isOpen ? "text-navy" : "text-navy/80 group-hover:text-navy"
                    }`}>
                      {faq.question}
                    </span>
                  </div>
                  {isOpen ? (
                    <Minus className="h-4 w-4 shrink-0 text-gold transition-transform duration-300" />
                  ) : (
                    <Plus className="h-4 w-4 shrink-0 text-gold transition-transform duration-300 group-hover:rotate-90" />
                  )}
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="border-t border-border/50 px-6 pb-5 pt-4">
                    <div className="flex gap-4">
                      <div className="hidden w-6 shrink-0 sm:block" />
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-2xl bg-white p-12 text-center ring-1 ring-border/50">
            <Search className="mx-auto h-8 w-8 text-muted-foreground" />
            <p className="mt-4 text-sm text-muted-foreground">Tidak ada pertanyaan untuk kategori ini.</p>
          </div>
        )}
      </section>

      <section className="bg-muted/50 py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/20">
            <MessageCircle className="h-7 w-7 text-gold" />
          </div>
          <h2 className="mt-5 font-display text-3xl text-navy">Masih Punya Pertanyaan?</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Tim kami siap membantu Anda. Hubungi kami melalui WhatsApp atau email, kami akan merespon dalam 1x24 jam.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/kontak"
              className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm text-cream transition-all hover:bg-navy/90 hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" /> Hubungi Kami
            </Link>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-navy/20 px-6 py-3 text-sm text-navy transition-all hover:bg-navy/5"
            >
              <MessageCircle className="h-4 w-4 text-green-600" /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
