import { r as __toESM } from "../_runtime.mjs";
import { F as require_jsx_runtime, P as require_react, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SectionTitle, t as SectionEyebrow } from "./SectionEyebrow-Bjj6V_9Y.mjs";
import { t as faqs } from "./faqs-WK7kE0xw.mjs";
import { b as Mail, d as Search, f as Plus, g as MessageCircle, h as Minus } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/faq-CowuCxqv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var categories = [...new Set(faqs.map((f) => f.category))];
function FaqPage() {
	const [activeCat, setActiveCat] = (0, import_react.useState)("Semua");
	const [openIdx, setOpenIdx] = (0, import_react.useState)(null);
	const filtered = activeCat === "Semua" ? faqs : faqs.filter((f) => f.category === activeCat);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pt-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative overflow-hidden bg-gradient-to-b from-navy/5 to-transparent",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.08)_0%,transparent_60%)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto max-w-6xl px-6 py-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-2xl text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionEyebrow, { children: "FAQ" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { children: "Pertanyaan Umum" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 text-sm text-muted-foreground leading-relaxed",
								children: "Temukan jawaban cepat untuk pertanyaan yang paling sering diajukan. Tidak menemukan yang Anda cari? Hubungi kami langsung."
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mx-auto max-w-3xl px-6 pb-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap justify-center gap-3",
					children: ["Semua", ...categories].map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							setActiveCat(cat);
							setOpenIdx(null);
						},
						className: `rounded-full px-5 py-2 text-sm transition-all duration-200 ${activeCat === cat ? "bg-navy text-cream shadow-md" : "bg-white text-muted-foreground ring-1 ring-border/50 hover:text-navy hover:ring-gold/50"}`,
						children: cat
					}, cat))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-3xl px-6 pb-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 space-y-3",
					children: filtered.map((faq, i) => {
						const isOpen = openIdx === i;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `group overflow-hidden rounded-2xl bg-white ring-1 transition-all duration-200 ${isOpen ? "ring-gold/50 shadow-md" : "ring-border/50 hover:ring-border hover:shadow-sm"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setOpenIdx(isOpen ? null : i),
								className: "flex w-full items-center justify-between gap-4 px-6 py-5 text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold transition-all ${isOpen ? "bg-gold text-navy" : "bg-accent text-muted-foreground"}`,
										children: i + 1
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-sm font-medium transition-colors ${isOpen ? "text-navy" : "text-navy/80 group-hover:text-navy"}`,
										children: faq.question
									})]
								}), isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "h-4 w-4 shrink-0 text-gold transition-transform duration-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 shrink-0 text-gold transition-transform duration-300 group-hover:rotate-90" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "border-t border-border/50 px-6 pb-5 pt-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden w-6 shrink-0 sm:block" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground leading-relaxed",
											children: faq.answer
										})]
									})
								})
							})]
						}, i);
					})
				}), filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 rounded-2xl bg-white p-12 text-center ring-1 ring-border/50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "mx-auto h-8 w-8 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-muted-foreground",
						children: "Tidak ada pertanyaan untuk kategori ini."
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-muted/50 py-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-3xl px-6 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/20",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-7 w-7 text-gold" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-5 font-display text-3xl text-navy",
							children: "Masih Punya Pertanyaan?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted-foreground",
							children: "Tim kami siap membantu Anda. Hubungi kami melalui WhatsApp atau email, kami akan merespon dalam 1x24 jam."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap justify-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/kontak",
								className: "inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm text-cream transition-all hover:bg-navy/90 hover:-translate-y-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-4 w-4" }), " Hubungi Kami"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "https://wa.me/6281234567890",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex items-center gap-2 rounded-full border border-navy/20 px-6 py-3 text-sm text-navy transition-all hover:bg-navy/5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 text-green-600" }), " WhatsApp"]
							})]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { FaqPage as component };
