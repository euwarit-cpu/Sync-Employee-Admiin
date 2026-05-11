import { cacheHeader } from "pretty-cache-header"
import { data } from "react-router"
import { z } from "zod"
import resources from "@/features/locale/config"
import type { Route } from "./+types/locales"

export async function loader({ params }: Route.LoaderArgs) {
	const lng = z
		.string()
		.refine((lang): lang is keyof typeof resources => Object.keys(resources).includes(lang))
		.safeParse(params.lng)

	if (lng.error) return data({ error: lng.error }, { status: 400 })

	const lngKey = lng.data as keyof typeof resources
	const namespaces = resources[lngKey]

	const nameSpace = z
		.string()
		.refine((ns): ns is keyof typeof namespaces => Object.keys(namespaces).includes(ns))
		.safeParse(params.ns)

	if (nameSpace.error) return data({ error: nameSpace.error }, { status: 400 })

	const nsKey = nameSpace.data as keyof typeof namespaces

	const headers = new Headers()

	// On production, we want to add cache headers to the response
	if (process.env.NODE_ENV === "production") {
		headers.set(
			"Cache-Control",
			cacheHeader({
				maxAge: "5m", // Cache in the browser for 5 minutes
				sMaxage: "1d", // Cache in the CDN for 1 day
				// Serve stale content while revalidating for 7 days
				staleWhileRevalidate: "7d",
				// Serve stale content if there's an error for 7 days
				staleIfError: "7d",
			})
		)
	}

	return data(namespaces[nsKey], { headers })
}
