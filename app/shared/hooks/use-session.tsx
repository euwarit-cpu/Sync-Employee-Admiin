import { useCallback, useEffect, useState } from "react"
import { LocalStorageKey } from "@/types/enums/local-storage.enum"

export function useSession() {
	const [token, setTokenState] = useState<string | null>(null)

	// Load token on mount
	useEffect(() => {
		const stored = localStorage.getItem(LocalStorageKey.ACCESS_TOKEN)
		if (stored) setTokenState(stored)
	}, [])

	// Set and persist token
	const setToken = useCallback((newToken: string | null) => {
		if (newToken) {
			localStorage.setItem(LocalStorageKey.ACCESS_TOKEN, newToken)
			setTokenState(newToken)
		} else {
			localStorage.removeItem(LocalStorageKey.ACCESS_TOKEN)
			setTokenState(null)
		}
	}, [])

	// Helper to check if user is authenticated
	const isAuthenticated = !!token

	return { token, setToken, isAuthenticated }
}
