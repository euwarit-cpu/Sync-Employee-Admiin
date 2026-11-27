/// <reference types="vitest/config" />
/// <reference types="vitest" />

import path from "node:path"
import { fileURLToPath } from "node:url"
import { reactRouter } from "@react-router/dev/vite"
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin"
import tailwindcss from "@tailwindcss/vite"
import { playwright } from "@vitest/browser-playwright"
import { reactRouterDevTools } from "react-router-devtools"
import babel from "vite-plugin-babel"
import tsconfigPaths from "vite-tsconfig-paths"
import { defineConfig } from "vitest/config"

const dirname = typeof __dirname !== "undefined" ? __dirname : path.dirname(fileURLToPath(import.meta.url))

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
	plugins: [
		tsconfigPaths(),
		{
			...babel({
				filter: /\.(ts|tsx)$/,
				babelConfig: {
					presets: ["@babel/preset-typescript"],
					plugins: ["babel-plugin-react-compiler"],
				},
			}),
			apply: "build",
		},
		reactRouterDevTools(),
		!process.env.VITEST && !process.env.STORYBOOK && reactRouter(),
		tailwindcss(),
	],
	test: {
		globals: true,
		environment: "jsdom",
		setupFiles: "./vitest.setup.ts",
		css: true,
		coverage: {
			exclude: [
				"**/node_modules/**",
				"**/.react-router/**",
				"**/__mocks__/**",
				"**/dist/**",
				"**/build/**",
				"**/root.tsx",
				"**/routes.ts",
				"**/vitest.setup.ts",
				"**/**.client.tsx",
				"**/**.server.tsx",
				"**/**.config.ts",
				"**/**.d.ts",
				"**/**.constant.ts",
				"**/**.interface.ts",
				"**/**.schema.ts",
			],
		},
		projects: [
			{
				extends: true,
				plugins: [
					// The plugin will run tests for the stories defined in your Storybook config
					// See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
					storybookTest({
						configDir: path.join(dirname, ".storybook"),
					}),
				],
				test: {
					name: "storybook",
					browser: {
						enabled: true,
						headless: true,
						provider: playwright({}),
						instances: [
							{
								browser: "chromium",
							},
						],
					},
					setupFiles: [".storybook/vitest.setup.ts"],
				},
			},
		],
	},
	server: {
		proxy: {
			"/api": { target: "http://localhost:5035", changeOrigin: true },
			"/SystemConfig": { target: "http://localhost:5035", changeOrigin: true },
			"/SyncEmployeeData": { target: "http://localhost:5035", changeOrigin: true },
			"/ConfigDataSourceSystemMappingField": { target: "http://localhost:5035", changeOrigin: true },
			"/SyncLog": { target: "http://localhost:5035", changeOrigin: true },
			"/AuditLog": { target: "http://localhost:5035", changeOrigin: true },
			"/ConfigOption": { target: "http://localhost:5035", changeOrigin: true },
		},
	},
	resolve: {
		alias: {
			"@": fileURLToPath(new URL("./app", import.meta.url)),
		},
	},
})
