import { F as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SectionTitle, t as SectionEyebrow } from "./SectionEyebrow-Bjj6V_9Y.mjs";
import { t as GalleryGrid } from "./GalleryGrid-BO89sLBe.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/galeri-Dkc3YFlG.js
var import_jsx_runtime = require_jsx_runtime();
function GaleriPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pt-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-6 py-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionEyebrow, { children: "Galeri" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { children: "Momen Perjalanan" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xl text-sm text-muted-foreground",
					children: "Setiap gambar bercerita tentang keindahan dunia yang menunggu untuk Anda jelajahi."
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto max-w-6xl px-6 pb-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GalleryGrid, {})
		})]
	});
}
//#endregion
export { GaleriPage as component };
