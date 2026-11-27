import {
	data,
	isRouteErrorResponse,
	Links,
	Meta,
	Outlet,
	RouterContextProvider,
	Scripts,
	ScrollRestoration,
	useRouteError,
} from "react-router"

import type { Route } from "./+types/root"
import "./app.css"
import "@ant-design/v5-patch-for-react-19"
import React from "react"
import { useTranslation } from "react-i18next"
// import { getEnv } from "./environments/environment"
import { getLocale, i18nextMiddleware, localeCookie } from "./features/middleware/i18next"
import HydrateFallbackSpinner from "./shared/components"
import { myI18n } from "./shared/configs"
// import { authMiddlseware } from "./shared/contexts/user.context"
import { MainProvider, useNonce } from "./shared/providers"

function getLoadContext() {
	const loadContext = {}
	const context = new RouterContextProvider()
	Object.assign(context, loadContext)
	return context
}

export const middleware = [i18nextMiddleware]

// export const clientMiddleware = [authMiddleware]

export async function loader({ context }: Route.LoaderArgs) {
	const locale = getLocale(context)
	return data(
		{ locale, title: "tt", description: "desc" },
		{ headers: { "Set-Cookie": await localeCookie.serialize(locale) } }
	)
}

export const links: Route.LinksFunction = () => [
	{ rel: "preconnect", href: "https://fonts.googleapis.com" },
	{
		rel: "preconnect",
		href: "https://fonts.gstatic.com",
		crossOrigin: "anonymous",
	},
	{
		rel: "stylesheet",
		href: "https://fonts.googleapis.com/css2?family=Lilex:wght@400;500;600;700&display=swap",
	},
]

export function Layout({ children }: { children: React.ReactNode }) {
	const { i18n } = useTranslation()
	const nonce = useNonce()
	// const data = useRouteLoaderData("root")
	// const { ENV } = data
	return (
		<html lang={i18n.language} dir={i18n.dir()}>
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<Meta />
				<Links />
			</head>
			<body>
				{children}
				{/* <script
					nonce={nonce}
					dangerouslySetInnerHTML={{
						__html: `window.ENV = ${JSON.stringify(ENV)}`,
					}}
				/> */}
				<ScrollRestoration nonce={nonce} />
				<Scripts nonce={nonce} />
			</body>
		</html>
	)
}

export default function App({ loaderData }: Route.ComponentProps) {
	const { locale } = loaderData

	React.useEffect(() => {
		myI18n.changeLanguage(locale)
	}, [locale])

	return (
		<MainProvider>
			<Outlet />
		</MainProvider>
	)
}

export function ErrorBoundary() {
	const error = useRouteError()
	let message = "Oops!"
	let details = "An unexpected error occurred."
	let stack: string | undefined

	if (isRouteErrorResponse(error)) {
		message = error.status === 404 ? "404" : "Error"
		details = error.status === 404 ? "The requested page could not be found." : error.statusText || details
	} else if (error && error instanceof Error) {
		details = error.message
		stack = error.stack
	}

	return (
		<main className="pt-16 p-4 container mx-auto">
			<h1>{message}</h1>
			<p>{details}</p>
			{stack && (
				<pre className="w-full p-4 overflow-x-auto">
					<code>{stack}</code>
				</pre>
			)}
		</main>
	)
}

// must be in root folder
export function HydrateFallback() {
	return <HydrateFallbackSpinner />
}
// test
