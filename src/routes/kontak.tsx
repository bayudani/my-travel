import { createFileRoute } from "@tanstack/react-router";
import { SectionEyebrow, SectionTitle } from "@/components/shared/SectionEyebrow";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export const Route = createFileRoute("/kontak")({
  head: () => ({
    meta: [
      { title: "Kontak — MyTravel" },
      { name: "description", content: "Hubungi MyTravel untuk konsultasi perjalanan gratis. Kami siap membantu Anda 24/7." },
      { property: "og:title", content: "Kontak — MyTravel" },
      { property: "og:description", content: "Hubungi MyTravel untuk konsultasi perjalanan gratis." },
    ],
  }),
  component: KontakPage,
});

function KontakPage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-6xl px-6 py-8">
        <SectionEyebrow>Kontak</SectionEyebrow>
        <SectionTitle>Hubungi Kami</SectionTitle>
        <p className="mt-4 max-w-xl text-sm text-muted-foreground">
          Punya pertanyaan atau ingin konsultasi? Tim kami siap membantu Anda kapan pun.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-8 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white p-5 text-center ring-1 ring-border/50 transition-all hover:-translate-y-0.5 hover:shadow-md">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent">
                  <MapPin className="h-5 w-5 text-gold" />
                </div>
                <h3 className="mt-3 font-display text-base text-navy">Alamat</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Jl. Merdeka No.123<br />Jakarta Pusat
                </p>
              </div>
              <div className="rounded-2xl bg-white p-5 text-center ring-1 ring-border/50 transition-all hover:-translate-y-0.5 hover:shadow-md">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent">
                  <Phone className="h-5 w-5 text-gold" />
                </div>
                <h3 className="mt-3 font-display text-base text-navy">Telepon</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  +62 812 3456 7890<br />+62 21 1234 5678
                </p>
              </div>
              <div className="rounded-2xl bg-white p-5 text-center ring-1 ring-border/50 transition-all hover:-translate-y-0.5 hover:shadow-md">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent">
                  <Mail className="h-5 w-5 text-gold" />
                </div>
                <h3 className="mt-3 font-display text-base text-navy">Email</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  info@mytravel.com<br />cs@mytravel.com
                </p>
              </div>
              <div className="rounded-2xl bg-white p-5 text-center ring-1 ring-border/50 transition-all hover:-translate-y-0.5 hover:shadow-md">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent">
                  <Clock className="h-5 w-5 text-gold" />
                </div>
                <h3 className="mt-3 font-display text-base text-navy">Jam</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Sen-Jum 08-20<br />Sab 09-17
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl ring-1 ring-border/50 h-56">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.294877056477!2d106.827153!3d-6.2087634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e1a0b9b8f7%3A0x8a0f5b5a5b5a5b5a!2sMerdeka%20Square!5e0!3m2!1sen!2sid!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi MyTravel"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-white p-8 ring-1 ring-border/50 lg:col-span-3">
            <h2 className="font-display text-2xl text-navy">Kirim Pesan</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Isi form di bawah dan tim kami akan menghubungi Anda dalam 1x24 jam.
            </p>
            <form className="mt-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-navy mb-1.5">Nama Lengkap</label>
                  <input
                    type="text"
                    placeholder="Nama Anda"
                    className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold/30"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-navy mb-1.5">Email</label>
                  <input
                    type="email"
                    placeholder="email@anda.com"
                    className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold/30"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1.5">Telepon</label>
                <input
                  type="tel"
                  placeholder="+62 812 3456 7890"
                  className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold/30"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-navy mb-1.5">Pesan</label>
                <textarea
                  rows={4}
                  placeholder="Tulis pesan Anda..."
                  className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold/30 resize-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-sm text-cream transition-all hover:bg-navy/90 hover:-translate-y-0.5"
              >
                <Send className="h-4 w-4" />
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
