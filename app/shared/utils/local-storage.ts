import { LocalStorageKey } from "@/types/enums/local-storage.enum"

export function getValue(key: string): string | null {
	return localStorage.getItem(key)
}

export function setValue(key: string, value: string | null) {
	if (value) {
		localStorage.setItem(key, value)
	} else {
		localStorage.removeItem(key)
	}
}

export function isAuthenticated(): boolean {
	return !!getValue(LocalStorageKey.ACCESS_TOKEN)
}
