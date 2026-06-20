import { r as __toESM } from "../_runtime.mjs";
import { F as require_jsx_runtime, P as require_react, f as Outlet, g as Link, l as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SectionTitle, t as SectionEyebrow } from "./SectionEyebrow-Bjj6V_9Y.mjs";
import { i as tokyo_default, n as labuan_default, r as singapore_default, t as bali_default } from "./singapore--NQkOl47.mjs";
import { t as packages } from "./packages-CauVv05i.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/paket-DOJDTZJ6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var localImages = {
	"bali-paradise": bali_default,
	"labuan-bajo": labuan_default,
	"tokyo-explorer": tokyo_default,
	"singapore-escape": singapore_default
};
var resolveImage = (slug, original) => localImages[slug] || original;
var filters = [
	"Semua",
	"Domestik",
	"Internasional"
];
function PaketPage() {
	const [activeFilter, setActiveFilter] = (0, import_react.useState)("Semua");
	if (useRouterState({ select: (s) => s.location.pathname }) !== "/paket") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {});
	const filtered = activeFilter === "Semua" ? packages : packages.filter((p) => p.destination === activeFilter);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pt-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-6xl px-6 py-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionEyebrow, { children: "Paket Wisata" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { children: "Pilih Petualangan Anda" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-xl text-sm text-muted-foreground",
						children: "Dari keindahan Nusantara hingga pesona dunia, temukan paket perjalanan yang sesuai dengan impian Anda."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mx-auto max-w-6xl px-6 pb-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-3",
					children: filters.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setActiveFilter(f),
						className: `rounded-full px-5 py-2 text-sm transition-all ${activeFilter === f ? "bg-navy text-cream" : "bg-white text-muted-foreground ring-1 ring-border/50 hover:text-navy"}`,
						children: f
					}, f))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mx-auto max-w-6xl px-6 pb-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
					children: filtered.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/paket/$slug",
						params: { slug: p.slug },
						className: `group relative overflow-hidden rounded-2xl ${i === 0 ? "lg:col-span-2 lg:row-span-2 h-80 lg:h-[520px]" : "h-80"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: resolveImage(p.slug, p.image),
								alt: p.title,
								className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105",
								loading: "lazy"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute inset-x-0 bottom-0 p-6",
								children: [
									p.bestSeller && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mb-2 inline-block rounded-md bg-gold px-2 py-0.5 text-[10px] font-semibold text-navy",
										children: "Best Seller"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-cream/60 uppercase tracking-wider",
										children: p.destination
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: `mt-1 font-display text-cream ${i === 0 ? "text-3xl" : "text-2xl"}`,
										children: p.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-cream/70",
										children: p.duration
									}),
									i === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-3 flex flex-wrap gap-2",
										children: p.highlights.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-md bg-cream/20 px-2 py-0.5 text-[10px] text-cream",
											children: h
										}, h))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: `mt-3 font-display text-cream ${i === 0 ? "text-3xl" : "text-2xl"}`,
										children: [p.price, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs italic text-cream/60",
											children: "/pax"
										})]
									})
								]
							})
						]
					}, p.slug))
				})
			})
		]
	});
}
//#endregion
export { PaketPage as component };
