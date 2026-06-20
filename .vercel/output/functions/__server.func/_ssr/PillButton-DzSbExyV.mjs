import { F as require_jsx_runtime, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PillButton-DzSbExyV.js
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function PillButton({ to, children, variant = "navy", className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to,
		className: cn("inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm transition-all duration-300", {
			navy: "bg-navy text-cream hover:bg-navy/90",
			gold: "bg-gold text-navy hover:bg-gold/90",
			outline: "border border-navy/20 text-navy hover:bg-navy/5"
		}[variant], className),
		children
	});
}
//#endregion
export { PillButton as t };
