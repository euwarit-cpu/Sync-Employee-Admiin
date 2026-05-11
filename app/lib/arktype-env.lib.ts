import { type } from "arktype"
import type { CamelKeys, ReplaceKeys } from "string-ts"
import { camelKeys, replaceKeys } from "string-ts"

// Function to create a typed environment with caching.
function makeTypedEnvironment<T>(schema: (v: unknown) => T) {
	// Instantiate a cache to store parsed environment variables.
	let cache: CamelKeys<ReplaceKeys<T, "VITE_", "">>

	return (args: Record<string, unknown>) => {
		// If the environment variables are already cached, return the cached value.
		if (cache) return cache

		// Otherwise, parse the environment variables and transform the keys
		const withoutPrefix = replaceKeys(schema({ ...args }), "VITE_", "")
		const camelCased = camelKeys(withoutPrefix)
		cache = camelCased
		return cache
	}
}

// Define the public environment schema.
const publicEnvSchema = type({
	VITE_API_URL: "string",
	VITE_APP_NAME: "string",
	VITE_CLIENT_ID: "string",
})
// Extend the public schema to create the full environment schema.
const envSchema = type(publicEnvSchema, "&", {
	MODE: ["'development'|'production'|'test'", "=", "development"],
})
// Create the environment parsers for public and full schemas.
const getPublicEnv = makeTypedEnvironment((d) => publicEnvSchema.onUndeclaredKey("delete").assert(d))
const getEnv = makeTypedEnvironment((d) => envSchema.assert(d))

export { getEnv, getPublicEnv }
