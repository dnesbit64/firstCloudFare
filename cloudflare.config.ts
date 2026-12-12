import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "r2-worker",
		compatibilityDate: "2026-12-08",
		entrypoint,
		env: {
			WORLD: bindings.text("World"),
			MY_BUCKET: bindings.r2({ name: "storage1" }),
		},
	},
});
