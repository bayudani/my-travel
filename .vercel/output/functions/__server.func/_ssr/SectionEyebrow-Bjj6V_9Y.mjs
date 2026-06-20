import { F as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SectionEyebrow-Bjj6V_9Y.js
var import_jsx_runtime = require_jsx_runtime();
function SectionEyebrow({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-gradient-to-r from-transparent via-gold/50 to-gold/30 hidden sm:block" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold tracking-[0.25em] text-gold uppercase",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-gradient-to-r from-gold/30 via-gold/50 to-transparent hidden sm:block" })
		]
	});
}
function SectionTitle({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "mt-3 font-display text-4xl leading-tight text-navy md:text-5xl",
		children
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 h-0.5 w-20 rounded-full bg-gradient-to-r from-gold to-gold/30" })] });
}
//#endregion
export { SectionTitle as n, SectionEyebrow as t };
