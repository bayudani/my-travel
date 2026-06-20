import { F as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as footer_default } from "./footer-CVgYnep1.mjs";
import { i as tokyo_default, n as labuan_default, r as singapore_default, t as bali_default } from "./singapore--NQkOl47.mjs";
import { t as cappadocia_default } from "./cappadocia-B_Bt_v1B.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mountains-ClxLsR0V.js
var mountains_default = "/assets/mountains-erthRc4L.jpg";
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/GalleryGrid-BO89sLBe.js
var import_jsx_runtime = require_jsx_runtime();
var gallery = [
	{
		src: "/assets/g1-GpCLY20M.jpg",
		alt: "Pantai tropis dengan pasir putih",
		category: "Pantai"
	},
	{
		src: "/assets/g2-qMo1UXOU.jpg",
		alt: "Pegunungan di pagi hari",
		category: "Alam"
	},
	{
		src: "/assets/g3-DrBe23g6.jpg",
		alt: "Pasar tradisional yang ramai",
		category: "Budaya"
	},
	{
		src: "/assets/g4-Be_4Kp4q.jpg",
		alt: "Pura dengan latar sunset",
		category: "Budaya"
	},
	{
		src: bali_default,
		alt: "Resort tepi pantai mewah",
		category: "Pantai"
	},
	{
		src: labuan_default,
		alt: "Pulau eksotis dengan pasir pink",
		category: "Petualangan"
	},
	{
		src: tokyo_default,
		alt: "Kota metropolitan modern",
		category: "Kota"
	},
	{
		src: singapore_default,
		alt: "City skyline modern di malam hari",
		category: "Kota"
	},
	{
		src: cappadocia_default,
		alt: "Balloon di atas Cappadocia",
		category: "Petualangan"
	},
	{
		src: mountains_default,
		alt: "Lembah hijau dengan danau",
		category: "Alam"
	},
	{
		src: "/assets/testi-DXtCgW0J.jpg",
		alt: "Wisatawan menikmati perjalanan",
		category: "Petualangan"
	},
	{
		src: footer_default,
		alt: "Matahari terbenam di laut",
		category: "Pantai"
	}
];
function GalleryGrid({ limit }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4",
		children: (limit ? gallery.slice(0, limit) : gallery).map((g, i) => {
			const isWide = i % 5 === 0;
			const isTall = i % 5 === 2 && i !== 0;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `group relative overflow-hidden rounded-2xl ${isWide ? "col-span-2 row-span-2 h-[536px]" : ""} ${isTall ? "row-span-2 h-[536px]" : ""}
            ${!isWide && !isTall ? "h-64" : ""}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: g.src,
						alt: g.alt,
						className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105",
						loading: "lazy"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute bottom-0 left-0 p-4 opacity-0 transition-opacity group-hover:opacity-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-cream",
							children: g.alt
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 inline-block rounded-md bg-gold/90 px-2 py-0.5 text-[10px] text-navy",
							children: g.category
						})]
					})
				]
			}, g.src);
		})
	});
}
//#endregion
export { mountains_default as n, GalleryGrid as t };
