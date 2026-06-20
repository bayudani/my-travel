import { Link, useRouterState } from "@tanstack/react-router";
import { MessageCircle, Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/shared/Logo";
import { navLinks } from "@/data/nav";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouterState();
  const currentPath = router.location.pathname;

  return (
    <header className="fixed inset-x-0 top-6 z-50 px-6">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full bg-white/95 px-5 py-3 shadow-lg backdrop-blur">
        <Logo />
        <ul className="hidden items-center gap-1 text-sm lg:flex">
          {navLinks.map((l) => {
            const isActive = l.to === "/" ? currentPath === "/" : currentPath.startsWith(l.to);
            return (
              <li key={l.to}>
                <Link
                  to={l.to}
                  activeOptions={{ exact: l.to === "/" }}
                  activeProps={{ className: "text-navy font-medium" }}
                  inactiveProps={{ className: "text-foreground/80 hover:text-navy" }}
                  className="relative px-3 py-2"
                >
                  {l.label}
                  {isActive && (
                    <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-navy" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-3">
          <Link
            to="/kontak"
            className="hidden items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm text-cream transition hover:bg-navy/90 sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            Hubungi Kami
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex items-center justify-center rounded-full p-2 text-navy lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mx-auto mt-3 max-w-6xl rounded-2xl bg-white/95 p-5 shadow-lg backdrop-blur ring-1 ring-border/50 lg:hidden">
          <ul className="space-y-1">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-4 py-3 text-sm text-foreground/80 transition hover:bg-muted hover:text-navy"
                  activeProps={{ className: "text-navy font-medium bg-muted" }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-border pt-4">
            <Link
              to="/kontak"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-sm text-cream"
            >
              <MessageCircle className="h-4 w-4" />
              Hubungi Kami
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
