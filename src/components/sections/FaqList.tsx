import { Plus, Minus } from "lucide-react";
import { useState } from "react";
import type { FAQ } from "@/data/faqs";

export function FaqList({ items }: { items: FAQ[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {items.map((faq, i) => {
        const isOpen = openIdx === i;
        return (
          <div
            key={i}
            className="overflow-hidden rounded-2xl bg-white ring-1 ring-border/50"
          >
            <button
              onClick={() => setOpenIdx(isOpen ? null : i)}
              className="flex w-full items-center justify-between px-6 py-5 text-left"
            >
              <span className="text-sm font-medium text-navy">{faq.question}</span>
              {isOpen ? (
                <Minus className="h-4 w-4 shrink-0 text-gold transition-transform" />
              ) : (
                <Plus className="h-4 w-4 shrink-0 text-gold transition-transform" />
              )}
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                isOpen ? "max-h-96" : "max-h-0"
              }`}
            >
              <p className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
