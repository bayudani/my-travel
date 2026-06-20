import { F as require_jsx_runtime, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SectionTitle, t as SectionEyebrow } from "./SectionEyebrow-Bjj6V_9Y.mjs";
import { E as Compass, P as ArrowRight, S as Hotel, c as Ship, j as Car, p as Plane } from "../_libs/lucide-react.mjs";
import { t as services } from "./services-B-zTwKSA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/layanan-C9xl4vTA.js
var import_jsx_runtime = require_jsx_runtime();
var iconMap = {
	Plane: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plane, { className: "h-7 w-7" }),
	Hotel: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hotel, { className: "h-7 w-7" }),
	Ship: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ship, { className: "h-7 w-7" }),
	Car: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Car, { className: "h-7 w-7" }),
	Compass: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "h-7 w-7" })
};
var detailMap = {
	Plane: {
		desc: "Kami bermitra dengan maskapai terkemuka domestik dan internasional untuk memberikan harga tiket terbaik.",
		features: [
			"Harga kompetitif",
			"Reschedule & refund",
			"e-ticket instan",
			"Garansi refund"
		]
	},
	Hotel: {
		desc: "Ribuan pilihan hotel, resort, dan villa dari berbagai kelas. Akomodasi terbaik sesuai kebutuhan dan budget.",
		features: [
			"Diskon member",
			"Early check-in",
			"Free upgrade",
			"Best rate guarantee"
		]
	},
	Ship: {
		desc: "Nikmati kemewahan kapal pesiar dengan rute eksotis Nusantara dan Asia. Paket all-inclusive premium.",
		features: [
			"All-inclusive",
			"Rute eksotis",
			"Hiburan onboard",
			"Fine dining"
		]
	},
	Car: {
		desc: "Layanan sewa kendaraan dengan driver profesional untuk perjalanan yang nyaman dan aman.",
		features: [
			"Driver profesional",
			"Free wifi",
			"Asuransi",
			"Antar-jemput"
		]
	},
	Compass: {
		desc: "Rancang perjalanan impian Anda! Tim ahli akan menyusun itinerary sempurna sesuai preferensi Anda.",
		features: [
			"Konsultasi gratis",
			"Itinerary custom",
			"Private tour",
			"24/7 support"
		]
	}
};
function LayananPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pt-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-6 py-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-2xl text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionEyebrow, { children: "Layanan" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { children: "Solusi Lengkap Perjalanan Anda" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 text-sm text-muted-foreground leading-relaxed",
							children: "Dari tiket pesawat hingga tour pribadi, kami menyediakan semua kebutuhan perjalanan Anda dalam satu atap dengan layanan profesional dan harga terbaik."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3",
					children: services.slice(0, 3).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceCard, {
						service: s,
						detail: detailMap[s.icon]
					}, s.title))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 grid gap-6 md:grid-cols-2 lg:mx-auto lg:max-w-[calc(66.666%+12px)] lg:grid-cols-2",
					children: services.slice(3).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceCard, {
						service: s,
						detail: detailMap[s.icon]
					}, s.title))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-16 text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/kontak",
						className: "inline-flex items-center gap-2 rounded-full bg-navy px-8 py-3.5 text-sm text-cream transition-all hover:bg-navy/90 hover:-translate-y-0.5",
						children: ["Konsultasi Gratis ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					})
				})
			]
		})
	});
}
function ServiceCard({ service, detail }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "group relative rounded-2xl bg-white p-8 ring-1 ring-border/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-y-6 left-0 w-0.5 rounded-full bg-gradient-to-b from-gold/80 to-gold/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-gold transition-all duration-300 group-hover:bg-gold/20 group-hover:scale-105",
				children: iconMap[service.icon]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-6 font-display text-xl text-navy",
				children: service.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted-foreground leading-relaxed",
				children: detail.desc
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 flex flex-wrap gap-2",
				children: detail.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-full bg-accent px-3 py-1 text-[11px] text-muted-foreground transition-all group-hover:bg-gold/10 group-hover:text-gold",
					children: f
				}, f))
			})
		]
	});
}
//#endregion
export { LayananPage as component };
