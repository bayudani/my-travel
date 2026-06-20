import { F as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SectionTitle, t as SectionEyebrow } from "./SectionEyebrow-Bjj6V_9Y.mjs";
import { n as testimonials, t as TestimonialCard } from "./testimonials-IbBSFlyp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/testimoni-CCQzuGJv.js
var import_jsx_runtime = require_jsx_runtime();
function TestimoniPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pt-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-6 py-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionEyebrow, { children: "Testimoni" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { children: "Apa Kata Mereka" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xl text-sm text-muted-foreground",
					children: "Kepuasan pelanggan adalah kebanggaan terbesar kami. Berikut pengalaman mereka bersama MyTravel."
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto max-w-6xl px-6 pb-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-5 sm:grid-cols-2",
				children: testimonials.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TestimonialCard, {
					t,
					featured: i === 0
				}, t.name))
			})
		})]
	});
}
//#endregion
export { TestimoniPage as component };
