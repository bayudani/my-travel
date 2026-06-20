import { F as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as Star } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/testimonials-IbBSFlyp.js
var import_jsx_runtime = require_jsx_runtime();
function TestimonialCard({ t, featured }) {
	if (featured) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "rounded-2xl bg-navy p-8 text-cream ring-1 ring-navy/50 sm:col-span-2",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-6 sm:flex-row sm:items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: t.avatar,
				alt: t.name,
				className: "h-16 w-16 rounded-full object-cover ring-2 ring-gold/50",
				loading: "lazy"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-4xl font-serif text-gold/60 leading-none",
						children: "“"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-cream/90 leading-relaxed",
						children: t.text
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium text-cream",
							children: t.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-cream/60",
							children: t.location
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-0.5",
							children: Array.from({ length: t.rating }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3.5 w-3.5 fill-gold text-gold" }, i))
						})]
					})
				]
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl bg-white p-6 ring-1 ring-border/50 transition-all hover:-translate-y-0.5 hover:shadow-md",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-4xl font-serif text-gold leading-none",
				children: "“"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted-foreground leading-relaxed",
				children: t.text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: t.avatar,
					alt: t.name,
					className: "h-10 w-10 rounded-full object-cover",
					loading: "lazy"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-navy",
					children: t.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: t.location
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex gap-0.5",
				children: Array.from({ length: t.rating }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3.5 w-3.5 fill-gold text-gold" }, i))
			})
		]
	});
}
var testimonials = [
	{
		name: "Sarah Wijaya",
		avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
		location: "Jakarta",
		rating: 5,
		text: "Pengalaman luar biasa! MyTravel mengatur perjalanan Bali kami dengan sempurna. Semua detail diperhatikan, dari hotel hingga tur. Highly recommended!"
	},
	{
		name: "Budi Santoso",
		avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
		location: "Surabaya",
		rating: 5,
		text: "Paket Tokyo Explorer-nya amazing! Tour guide sangat knowledgeable, itinerary padat tapi tidak terburu-buru. Pasti booking lagi untuk trip berikutnya."
	},
	{
		name: "Dewi Lestari",
		avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
		location: "Bandung",
		rating: 4,
		text: "Labuan Bajo Explorer adalah trip terbaik yang pernah saya lakukan! Sunrise di Pulau Padar tidak terlupakan. Tim MyTravel sangat profesional."
	},
	{
		name: "Alex Kurniawan",
		avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
		location: "Medan",
		rating: 5,
		text: "Singapore Escape pas untuk liburan singkat. Semua transportasi dan tiket sudah diurus, tinggal datang dan happy! Thanks MyTravel."
	}
];
//#endregion
export { testimonials as n, TestimonialCard as t };
