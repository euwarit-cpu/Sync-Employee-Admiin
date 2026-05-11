import "react-router"
import type { RouterContext } from "react-router"

declare module "react-router" {
	interface RouterContextProvider {
		locale: string
	}

	interface AppLoadContext {
		get: (ctx: RouterContext) => RouterContext
	}
}
