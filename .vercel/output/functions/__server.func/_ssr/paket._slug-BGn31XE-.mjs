import { m as createFileRoute, p as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as packages } from "./packages-CauVv05i.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/paket._slug-BGn31XE-.js
var $$splitComponentImporter = () => import("./paket._slug-DmZZCLFM.mjs");
var Route = createFileRoute("/paket/$slug")({
	head: ({ params }) => {
		const pkg = packages.find((p) => p.slug === params.slug);
		return { meta: [
			{ title: pkg ? `${pkg.title} — MyTravel` : "Paket Tidak Ditemukan — MyTravel" },
			{
				name: "description",
				content: pkg ? `${pkg.title} - ${pkg.duration} mulai ${pkg.price}` : ""
			},
			{
				property: "og:title",
				content: pkg ? `${pkg.title} — MyTravel` : ""
			},
			{
				property: "og:description",
				content: pkg ? `${pkg.title} - ${pkg.duration} mulai ${pkg.price}` : ""
			}
		] };
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
