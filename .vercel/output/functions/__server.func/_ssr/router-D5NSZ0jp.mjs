import { r as __toESM } from "../_runtime.mjs";
import { F as require_jsx_runtime, P as require_react, _ as useRouter, c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRoute, l as useRouterState, m as createFileRoute, p as lazyRouteComponent, s as Scripts } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as Facebook, _ as Menu, g as MessageCircle, i as Twitter, n as X, t as Youtube, u as Send, x as Instagram } from "../_libs/lucide-react.mjs";
import { t as footer_default } from "./footer-CVgYnep1.mjs";
import { t as PillButton } from "./PillButton-DzSbExyV.mjs";
import { t as Route$9 } from "./paket._slug-BGn31XE-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-D5NSZ0jp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Logo({ className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/",
		className: `flex items-center gap-2 ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			width: "28",
			height: "28",
			viewBox: "0 0 28 28",
			fill: "none",
			xmlns: "http://www.w3.org/2000/svg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "14",
					cy: "14",
					r: "14",
					className: "fill-navy"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M8 20L14 7L20 20H8Z",
					className: "file-navy"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M14 9L19 19H9L14 9Z",
					className: "fill-cream"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-display text-xl font-semibold text-navy",
			children: "MyTravel"
		})]
	});
}
var navLinks = [
	{
		label: "Beranda",
		to: "/"
	},
	{
		label: "Tentang Kami",
		to: "/tentang"
	},
	{
		label: "Paket",
		to: "/paket"
	},
	{
		label: "Layanan",
		to: "/layanan"
	},
	{
		label: "Galeri",
		to: "/galeri"
	},
	{
		label: "Testimoni",
		to: "/testimoni"
	},
	{
		label: "FAQ",
		to: "/faq"
	},
	{
		label: "Kontak",
		to: "/kontak"
	}
];
function Navbar() {
	const [mobileOpen, setMobileOpen] = (0, import_react.useState)(false);
	const currentPath = useRouterState().location.pathname;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "fixed inset-x-0 top-6 z-50 px-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			className: "mx-auto flex max-w-6xl items-center justify-between rounded-full bg-white/95 px-5 py-3 shadow-lg backdrop-blur",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "hidden items-center gap-1 text-sm lg:flex",
					children: navLinks.map((l) => {
						const isActive = l.to === "/" ? currentPath === "/" : currentPath.startsWith(l.to);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: l.to,
							activeOptions: { exact: l.to === "/" },
							activeProps: { className: "text-navy font-medium" },
							inactiveProps: { className: "text-foreground/80 hover:text-navy" },
							className: "relative px-3 py-2",
							children: [l.label, isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-navy" })]
						}) }, l.to);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/kontak",
						className: "hidden items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm text-cream transition hover:bg-navy/90 sm:inline-flex",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), "Hubungi Kami"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setMobileOpen(!mobileOpen),
						className: "flex items-center justify-center rounded-full p-2 text-navy lg:hidden",
						"aria-label": "Toggle menu",
						children: mobileOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-5 w-5" })
					})]
				})
			]
		}), mobileOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto mt-3 max-w-6xl rounded-2xl bg-white/95 p-5 shadow-lg backdrop-blur ring-1 ring-border/50 lg:hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-1",
				children: navLinks.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: l.to,
					onClick: () => setMobileOpen(false),
					className: "block rounded-lg px-4 py-3 text-sm text-foreground/80 transition hover:bg-muted hover:text-navy",
					activeProps: { className: "text-navy font-medium bg-muted" },
					children: l.label
				}) }, l.to))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 border-t border-border pt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/kontak",
					onClick: () => setMobileOpen(false),
					className: "flex items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-sm text-cream",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), "Hubungi Kami"]
				})
			})]
		})]
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "bg-cream",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-6 py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-10 sm:grid-cols-2 lg:grid-cols-12",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-sm text-muted-foreground leading-relaxed max-w-sm",
								children: "MyTravel adalah agen perjalanan terpercaya yang siap mewujudkan liburan impian Anda. Dengan pengalaman bertahun-tahun, kami hadirkan pengalaman travel tak terlupakan."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 flex items-center gap-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#",
										className: "flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-navy hover:text-cream",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "h-4 w-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#",
										className: "flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-navy hover:text-cream",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Facebook, { className: "h-4 w-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#",
										className: "flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-navy hover:text-cream",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Twitter, { className: "h-4 w-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#",
										className: "flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-navy hover:text-cream",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Youtube, { className: "h-4 w-4" })
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-2 lg:col-start-7",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "mb-4 text-sm font-semibold text-navy uppercase tracking-wider",
							children: "Menu"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-3",
							children: [
								{
									label: "Beranda",
									to: "/"
								},
								{
									label: "Tentang Kami",
									to: "/tentang"
								},
								{
									label: "Paket",
									to: "/paket"
								},
								{
									label: "Layanan",
									to: "/layanan"
								}
							].map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: l.to,
								className: "text-sm text-muted-foreground transition-colors hover:text-navy",
								children: l.label
							}) }, l.to))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "mb-4 text-sm font-semibold text-navy uppercase tracking-wider",
							children: "Lainnya"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-3",
							children: [
								{
									label: "Galeri",
									to: "/galeri"
								},
								{
									label: "Testimoni",
									to: "/testimoni"
								},
								{
									label: "FAQ",
									to: "/faq"
								},
								{
									label: "Kontak",
									to: "/kontak"
								}
							].map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: l.to,
								className: "text-sm text-muted-foreground transition-colors hover:text-navy",
								children: l.label
							}) }, l.to))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "mb-4 text-sm font-semibold text-navy uppercase tracking-wider",
							children: "Kontak"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-3 text-sm text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" }), "Jl. Merdeka No. 123"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" }), "Jakarta Pusat"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" }), "+62 812 3456 7890"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" }), "info@mytravel.com"]
								})
							]
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-12 border-t border-border pt-8 text-center text-xs text-muted-foreground",
				children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" MyTravel. All rights reserved. Created by",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "https://byvictech.site",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "hover:text-gold transition-colors",
						children: "byvictech.site"
					})
				]
			})]
		})
	});
}
function CtaBanner() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mx-auto max-w-6xl px-6 py-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid overflow-hidden rounded-2xl bg-navy lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative px-8 py-16 text-center text-cream lg:text-left",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -left-4 -top-4 h-20 w-20 rounded-full bg-cream/5" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl text-cream md:text-4xl",
						children: "Siap Memulai Petualangan?"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-sm text-sm text-cream/80",
						children: "Hubungi kami sekarang dan dapatkan konsultasi gratis untuk liburan impian Anda."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PillButton, {
							to: "/kontak",
							variant: "gold",
							children: "Hubungi Kami Sekarang"
						})
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative hidden lg:block",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: footer_default,
						alt: "Petualangan",
						className: "h-full w-full object-cover",
						loading: "lazy"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-navy to-transparent" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute bottom-6 right-6 flex h-16 w-16 items-center justify-center rounded-full bg-cream/10 backdrop-blur",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-6 w-6 text-cream" })
					})
				]
			})]
		})
	});
}
var styles_default = "/assets/styles-GKYSdynz.css";
var Route$8 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "MyTravel — Agen Perjalanan Terpercaya" }
		],
		links: [{
			rel: "stylesheet",
			href: styles_default
		}, {
			rel: "stylesheet",
			href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Pinyon+Script&display=swap"
		}]
	}),
	component: RootLayout,
	shellComponent: RootDocument,
	notFoundComponent: NotFound,
	errorComponent: ErrorPage
});
function RootDocument({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "id",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootLayout() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtaBanner, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
	] });
}
function NotFound() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col items-center justify-center px-6 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-6xl text-navy",
				children: "404"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-muted-foreground",
				children: "Halaman yang Anda cari tidak ditemukan."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "/",
				className: "mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm text-cream",
				children: "Kembali ke Beranda"
			})
		]
	});
}
function ErrorPage({ error, reset }) {
	const router = useRouter();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col items-center justify-center px-6 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl text-navy",
				children: "Terjadi Kesalahan"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-muted-foreground",
				children: error.message
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => {
					reset();
					router.invalidate();
				},
				className: "mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm text-cream",
				children: "Coba Lagi"
			})
		]
	});
}
var $$splitComponentImporter$7 = () => import("./testimoni-CCQzuGJv.mjs");
var Route$7 = createFileRoute("/testimoni")({
	head: () => ({ meta: [
		{ title: "Testimoni — MyTravel" },
		{
			name: "description",
			content: "Lihat apa kata pelanggan kami tentang pengalaman perjalanan bersama MyTravel."
		},
		{
			property: "og:title",
			content: "Testimoni — MyTravel"
		},
		{
			property: "og:description",
			content: "Lihat apa kata pelanggan kami tentang pengalaman perjalanan bersama MyTravel."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./tentang-WK8M7_V_.mjs");
var Route$6 = createFileRoute("/tentang")({
	head: () => ({ meta: [
		{ title: "Tentang Kami — MyTravel" },
		{
			name: "description",
			content: "Kenali lebih dekat MyTravel, agen perjalanan terpercaya dengan pengalaman 10+ tahun."
		},
		{
			property: "og:title",
			content: "Tentang Kami — MyTravel"
		},
		{
			property: "og:description",
			content: "Kenali lebih dekat MyTravel, agen perjalanan terpercaya."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./paket-DOJDTZJ6.mjs");
var Route$5 = createFileRoute("/paket")({
	head: () => ({ meta: [
		{ title: "Paket Wisata — MyTravel" },
		{
			name: "description",
			content: "Pilih paket wisata domestik & internasional terbaik dari MyTravel."
		},
		{
			property: "og:title",
			content: "Paket Wisata — MyTravel"
		},
		{
			property: "og:description",
			content: "Pilih paket wisata domestik & internasional terbaik."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./layanan-C9xl4vTA.mjs");
var Route$4 = createFileRoute("/layanan")({
	head: () => ({ meta: [
		{ title: "Layanan — MyTravel" },
		{
			name: "description",
			content: "Layanan lengkap perjalanan: tiket pesawat, hotel, kapal pesiar, transportasi, dan tour custom."
		},
		{
			property: "og:title",
			content: "Layanan — MyTravel"
		},
		{
			property: "og:description",
			content: "Layanan lengkap perjalanan dari MyTravel."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./kontak-CvUlG_Tp.mjs");
var Route$3 = createFileRoute("/kontak")({
	head: () => ({ meta: [
		{ title: "Kontak — MyTravel" },
		{
			name: "description",
			content: "Hubungi MyTravel untuk konsultasi perjalanan gratis. Kami siap membantu Anda 24/7."
		},
		{
			property: "og:title",
			content: "Kontak — MyTravel"
		},
		{
			property: "og:description",
			content: "Hubungi MyTravel untuk konsultasi perjalanan gratis."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./galeri-Dkc3YFlG.mjs");
var Route$2 = createFileRoute("/galeri")({
	head: () => ({ meta: [
		{ title: "Galeri — MyTravel" },
		{
			name: "description",
			content: "Jelajahi momen-momen indah perjalanan dari para wisatawan MyTravel."
		},
		{
			property: "og:title",
			content: "Galeri — MyTravel"
		},
		{
			property: "og:description",
			content: "Jelajahi momen-momen indah perjalanan dari para wisatawan MyTravel."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./faq-CowuCxqv.mjs");
var Route$1 = createFileRoute("/faq")({
	head: () => ({ meta: [
		{ title: "FAQ — MyTravel" },
		{
			name: "description",
			content: "Pertanyaan yang sering diajukan tentang layanan perjalanan MyTravel."
		},
		{
			property: "og:title",
			content: "FAQ — MyTravel"
		},
		{
			property: "og:description",
			content: "Pertanyaan yang sering diajukan tentang layanan perjalanan MyTravel."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./routes-CY3zafll.mjs");
var Route = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "MyTravel — Agen Perjalanan Terpercaya" },
		{
			name: "description",
			content: "Nikmati pengalaman perjalanan tak terlupakan bersama MyTravel. Destinasi eksotis, layanan premium, dan harga terbaik."
		},
		{
			property: "og:title",
			content: "MyTravel — Agen Perjalanan Terpercaya"
		},
		{
			property: "og:description",
			content: "Nikmati pengalaman perjalanan tak terlupakan bersama MyTravel."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var TestimoniRoute = Route$7.update({
	id: "/testimoni",
	path: "/testimoni",
	getParentRoute: () => Route$8
});
var TentangRoute = Route$6.update({
	id: "/tentang",
	path: "/tentang",
	getParentRoute: () => Route$8
});
var PaketRoute = Route$5.update({
	id: "/paket",
	path: "/paket",
	getParentRoute: () => Route$8
});
var LayananRoute = Route$4.update({
	id: "/layanan",
	path: "/layanan",
	getParentRoute: () => Route$8
});
var KontakRoute = Route$3.update({
	id: "/kontak",
	path: "/kontak",
	getParentRoute: () => Route$8
});
var GaleriRoute = Route$2.update({
	id: "/galeri",
	path: "/galeri",
	getParentRoute: () => Route$8
});
var FaqRoute = Route$1.update({
	id: "/faq",
	path: "/faq",
	getParentRoute: () => Route$8
});
var IndexRoute = Route.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$8
});
var PaketRouteChildren = { PaketSlugRoute: Route$9.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => PaketRoute
}) };
var rootRouteChildren = {
	IndexRoute,
	FaqRoute,
	GaleriRoute,
	KontakRoute,
	LayananRoute,
	PaketRoute: PaketRoute._addFileChildren(PaketRouteChildren),
	TentangRoute,
	TestimoniRoute
};
var routeTree = Route$8._addFileChildren(rootRouteChildren)._addFileTypes();
function getRouter() {
	return createRouter({
		routeTree,
		scrollRestoration: true,
		defaultPreload: "intent",
		defaultPreloadStaleTime: 0
	});
}
//#endregion
export { getRouter };
