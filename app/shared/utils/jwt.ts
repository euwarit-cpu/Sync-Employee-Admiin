export function shouldRefreshJwt(token: string, thresholdInSeconds = 180): boolean {
	try {
		const [, payload] = token.split(".")
		if (!payload) return true

		// Decode Base64URL safely
		const decoded = atob(payload.replace(/-/g, "+").replace(/_/g, "/"))
		const json = decodeURIComponent(
			decoded
				.split("")
				.map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
				.join("")
		)

		const data = JSON.parse(json)
		const exp = data.exp
		if (!exp) return true

		const now = Math.floor(Date.now() / 1000)
		const timeLeft = exp - now

		// If token already expired or will expire within threshold
		return timeLeft <= thresholdInSeconds
	} catch {
		return true // Invalid or malformed token → force refresh
	}
}

export function isJwtExpired(token: string): boolean {
	try {
		const [, payload] = token.split(".")
		if (!payload) return true

		const decoded = atob(payload.replace(/-/g, "+").replace(/_/g, "/"))
		const json = JSON.parse(
			decodeURIComponent(
				decoded
					.split("")
					.map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
					.join("")
			)
		)

		const exp = json.exp
		if (!exp) return true // if token has no exp, treat as expired

		const now = Math.floor(Date.now() / 1000)
		return exp < now
	} catch {
		return true // if any error, treat token as invalid/expired
	}
}

export function decodeJwt<T = Record<string, any>>(token: string): T | null {
	try {
		const [, payload] = token.split(".")
		if (!payload) return null

		const decoded = atob(payload.replace(/-/g, "+").replace(/_/g, "/"))
		const json = decodeURIComponent(
			decoded
				.split("")
				.map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
				.join("")
		)

		return JSON.parse(json)
	} catch {
		return null
	}
}
