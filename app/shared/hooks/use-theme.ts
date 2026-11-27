import { useCallback, useEffect, useState } from "react"
import { LocalStorageKey } from "@/types/enums/local-storage.enum"

export type Theme = "light" | "dark"

/** Light/dark preference persisted in localStorage; starts as "light" so SSR and first client render match. */
export function useTheme() {
	const [theme, setTheme] = useState<Theme>("light")

	useEffect(() => {
		try {
			if (localStorage.getItem(LocalStorageKey.THEME) === "dark") setTheme("dark")
		} catch {
			/* storage unavailable */
		}
	}, [])

	const toggleTheme = useCallback(() => {
		setTheme((prev) => {
			const next = prev === "dark" ? "light" : "dark"
			try {
				localStorage.setItem(LocalStorageKey.THEME, next)
			} catch {
				/* storage unavailable */
			}
			return next
		})
	}, [])

	return { theme, toggleTheme }
}
