import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Twitter, Youtube } from "lucide-react";
import { Logo } from "@/components/shared/Logo";

export function Footer() {
  return (
    <footer className="bg-cream">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-sm">
              MyTravel adalah agen perjalanan terpercaya yang siap mewujudkan liburan impian Anda. Dengan pengalaman bertahun-tahun, kami hadirkan pengalaman travel tak terlupakan.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a href="#" className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-navy hover:text-cream">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-navy hover:text-cream">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-navy hover:text-cream">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-navy hover:text-cream">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div className="lg:col-span-2 lg:col-start-7">
            <h4 className="mb-4 text-sm font-semibold text-navy uppercase tracking-wider">Menu</h4>
            <ul className="space-y-3">
              {[{ label: "Beranda", to: "/" }, { label: "Tentang Kami", to: "/tentang" }, { label: "Paket", to: "/paket" }, { label: "Layanan", to: "/layanan" }].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-muted-foreground transition-colors hover:text-navy">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h4 className="mb-4 text-sm font-semibold text-navy uppercase tracking-wider">Lainnya</h4>
            <ul className="space-y-3">
              {[{ label: "Galeri", to: "/galeri" }, { label: "Testimoni", to: "/testimoni" }, { label: "FAQ", to: "/faq" }, { label: "Kontak", to: "/kontak" }].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-muted-foreground transition-colors hover:text-navy">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h4 className="mb-4 text-sm font-semibold text-navy uppercase tracking-wider">Kontak</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                Jl. Merdeka No. 123
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                Jakarta Pusat
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                +62 812 3456 7890
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                info@mytravel.com
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} MyTravel. All rights reserved. Created by{" "}
          <a
            href="https://byvictech.site"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold transition-colors"
          >
            byvictech.site
          </a>
        </div>
      </div>
    </footer>
  );
}
