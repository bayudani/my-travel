import { Send } from "lucide-react";
import { PillButton } from "@/components/shared/PillButton";
import footerImg from "@/assets/footer.jpg";

export function CtaBanner() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid overflow-hidden rounded-2xl bg-navy lg:grid-cols-2">
        <div className="relative px-8 py-16 text-center text-cream lg:text-left">
          <div className="absolute -left-4 -top-4 h-20 w-20 rounded-full bg-cream/5" />
          <h2 className="font-display text-3xl text-cream md:text-4xl">
            Siap Memulai Petualangan?
          </h2>
          <p className="mt-4 max-w-sm text-sm text-cream/80">
            Hubungi kami sekarang dan dapatkan konsultasi gratis untuk liburan impian Anda.
          </p>
          <div className="mt-8">
            <PillButton to="/kontak" variant="gold">
              Hubungi Kami Sekarang
            </PillButton>
          </div>
        </div>
        <div className="relative hidden lg:block">
          <img
            src={footerImg}
            alt="Petualangan"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy to-transparent" />
          <div className="absolute bottom-6 right-6 flex h-16 w-16 items-center justify-center rounded-full bg-cream/10 backdrop-blur">
            <Send className="h-6 w-6 text-cream" />
          </div>
        </div>
      </div>
    </section>
  );
}
