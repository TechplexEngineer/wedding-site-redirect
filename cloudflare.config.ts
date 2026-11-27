import { defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "wedding-site-redirect",
		compatibilityDate: "2026-11-27",
		entrypoint,
		observability: {
			enabled: true,
			traces: { enabled: true },
		},
	},
});
