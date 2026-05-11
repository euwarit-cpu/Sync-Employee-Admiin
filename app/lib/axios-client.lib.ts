// @vite-ignore
/**
 * Simple Axios-like HTTP client (TypeScript Functional approach)
 * Supports GET, POST, PUT, PATCH, DELETE methods
 */
import axios from "axios"
import { getValue } from "@/shared/utils"
import { LocalStorageKey } from "@/types/enums"
import { getPublicEnv } from "./arktype-env.lib"

const PUBLIC_API_URI = ["/login", "/posts"]

const apiUrl = getPublicEnv(import.meta.env).apiUrl

const axiosClient = axios.create({
	baseURL: apiUrl,
})

axiosClient.interceptors.request.use(async (config) => {
	if (config.url) {
		if (PUBLIC_API_URI.includes(config.url as string)) return config
	}

	const token = getValue(LocalStorageKey.ACCESS_TOKEN)

	if (token) {
		config.headers["Authorization"] = `Bearer ${token}`
	}

	return config
})

export { axiosClient }
