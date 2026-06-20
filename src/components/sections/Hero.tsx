import heroImg from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[600px] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImg})`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-cream/70 via-cream/20 to-transparent" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:64px_64px]" />
      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-2">
          <div className="flex flex-col justify-center">
            <p className="font-script text-3xl text-gold">Explore the Beauty of</p>
            <h1 className="mt-2 font-display text-6xl font-medium leading-tight text-navy md:text-7xl">
              Dunia dalam
              <br />
              Genggaman Anda
            </h1>
            <p className="mt-6 max-w-lg text-base text-foreground/70">
              Nikmati pengalaman perjalanan tak terlupakan bersama MyTravel. Destinasi eksotis, layanan premium, dan harga terbaik.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/paket"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm text-cream transition hover:bg-navy/90"
              >
                Lihat Paket
              </a>
              <a
                href="/tentang"
                className="inline-flex items-center gap-2 rounded-full border border-navy/20 px-6 py-3 text-sm text-navy transition hover:bg-navy/5"
              >
                Tentang Kami
              </a>
            </div>
          </div>
          <div className="hidden items-center justify-center lg:flex">
            <div className="relative h-80 w-80">
              <div className="absolute inset-0 rounded-full bg-gold/10 blur-3xl" />
              <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-gold/30" />
              <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/20" />
              <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10" />
              <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
            </div>
          </div>
        </div>
      </div>
      <svg
        className="absolute bottom-0 left-0 w-full"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
      >
        <path
          d="M0,60 C360,0 1080,0 1440,60 L1440,60 L0,60 Z"
          fill="oklch(0.98 0.012 85)"
        />
      </svg>
    </section>
  );
}
