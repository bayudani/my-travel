import { HeadContent, Outlet, Scripts, createRootRoute, useRouter } from "@tanstack/react-router";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CtaBanner } from "@/components/layout/CtaBanner";
import appCss from "@/styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "MyTravel — Agen Perjalanan Terpercaya" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Pinyon+Script&display=swap",
      },
    ],
  }),
  component: RootLayout,
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
  errorComponent: ErrorPage,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <CtaBanner />
      <Footer />
    </>
  );
}

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="font-display text-6xl text-navy">404</h1>
      <p className="mt-4 text-muted-foreground">Halaman yang Anda cari tidak ditemukan.</p>
      <a
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm text-cream"
      >
        Kembali ke Beranda
      </a>
    </div>
  );
}

function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="font-display text-4xl text-navy">Terjadi Kesalahan</h1>
      <p className="mt-4 text-muted-foreground">{error.message}</p>
      <button
        onClick={() => {
          reset();
          router.invalidate();
        }}
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm text-cream"
      >
        Coba Lagi
      </button>
    </div>
  );
}
