import { F as require_jsx_runtime, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as SectionEyebrow } from "./SectionEyebrow-Bjj6V_9Y.mjs";
import { A as Check, D as Clock, n as X, o as Sun, y as MapPin } from "../_libs/lucide-react.mjs";
import { i as tokyo_default, n as labuan_default, r as singapore_default, t as bali_default } from "./singapore--NQkOl47.mjs";
import { t as packages } from "./packages-CauVv05i.mjs";
import { t as PillButton } from "./PillButton-DzSbExyV.mjs";
import { t as Route } from "./paket._slug-BGn31XE-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/paket._slug-DmZZCLFM.js
var import_jsx_runtime = require_jsx_runtime();
var localImages = {
	"bali-paradise": bali_default,
	"labuan-bajo": labuan_default,
	"tokyo-explorer": tokyo_default,
	"singapore-escape": singapore_default
};
var resolveImage = (slug, original) => localImages[slug] || original;
function PaketDetailPage() {
	const { slug } = Route.useParams();
	const pkg = packages.find((p) => p.slug === slug);
	if (!pkg) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col items-center justify-center px-6 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl text-navy",
			children: "Paket Tidak Ditemukan"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/paket",
			className: "mt-8 rounded-full bg-navy px-6 py-3 text-sm text-cream",
			children: "Kembali ke Paket"
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pt-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative h-[50vh] min-h-[400px] overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: resolveImage(pkg.slug, pkg.image),
					alt: pkg.title,
					className: "h-full w-full object-cover"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute bottom-0 left-0 w-full p-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-6xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-cream/60 uppercase tracking-wider",
								children: pkg.destination
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-1 font-display text-5xl text-cream",
								children: pkg.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex flex-wrap items-center gap-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2 text-sm text-cream/80",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4" }),
										" ",
										pkg.duration
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2 text-sm text-cream/80",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" }),
										" ",
										pkg.highlights.join(", ")
									]
								})]
							})
						]
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto max-w-6xl px-6 py-16",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-16 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionEyebrow, { children: "Itinerary" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-display text-3xl text-navy",
							children: "Rencana Perjalanan"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8 space-y-6",
							children: pkg.itinerary.map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col items-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-10 w-10 items-center justify-center rounded-full bg-gold text-sm font-semibold text-navy",
										children: day.day
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-1 h-full w-px bg-border" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 pb-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-lg text-navy",
										children: day.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-muted-foreground leading-relaxed",
										children: day.details
									})]
								})]
							}, day.day))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-12 grid gap-8 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-white p-6 ring-1 ring-border/50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "flex items-center gap-2 font-display text-lg text-navy",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-green-600" }), " Include"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-4 space-y-2",
									children: pkg.includes.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-center gap-2 text-sm text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 shrink-0 text-green-600" }),
											" ",
											item
										]
									}, item))
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-white p-6 ring-1 ring-border/50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "flex items-center gap-2 font-display text-lg text-navy",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4 text-red-500" }), " Exclude"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-4 space-y-2",
									children: pkg.excludes.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-center gap-2 text-sm text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5 shrink-0 text-red-500" }),
											" ",
											item
										]
									}, item))
								})]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sticky top-28 rounded-2xl bg-white p-6 ring-1 ring-border/50",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Mulai dari"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-display text-4xl text-navy",
								children: [pkg.price, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm italic text-muted-foreground",
									children: "/pax"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "my-6 border-border" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-3 text-sm text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4 text-gold" }),
										" ",
										pkg.duration
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-3 text-sm text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 text-gold" }),
										" ",
										pkg.highlights.slice(0, 2).join(" & ")
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-3 text-sm text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-4 w-4 text-gold" }), " Include & Exclude tersedia"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PillButton, {
								to: "/kontak",
								variant: "gold",
								className: "w-full justify-center",
								children: "Pesan Sekarang"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PillButton, {
								to: "/paket",
								variant: "outline",
								className: "w-full justify-center",
								children: "Lihat Paket Lain"
							})]
						})
					]
				}) })]
			})
		})]
	});
}
//#endregion
export { PaketDetailPage as component };
