import { decodeJwt } from "./jwt"

/** Role names issued by the backend (Infrastructure/Auth/AuthRoles.cs). */
export const AppRole = {
	ADMIN: "admin",
	VIEWER: "viewer",
	USER: "user",
} as const

export type AppRoleName = (typeof AppRole)[keyof typeof AppRole]

/**
 * .NET writes ClaimTypes.Role either as the short "role" claim or as the full schema URI,
 * depending on the token handler's outbound claim map, so both are read.
 */
const ROLE_CLAIMS = ["role", "roles", "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"]
const EMAIL_CLAIMS = ["email", "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"]

const toList = (value: unknown): string[] => {
	if (Array.isArray(value)) return value.filter((v): v is string => typeof v === "string")
	if (typeof value === "string") return value.split(",")
	return []
}

/** Roles in a decoded JWT payload: trimmed, lowercased, de-duplicated. */
export function getRolesFromClaims(claims: Record<string, unknown> | null | undefined): string[] {
	if (!claims) return []
	const roles = ROLE_CLAIMS.flatMap((key) => toList(claims[key]))
		.map((r) => r.trim().toLowerCase())
		.filter(Boolean)
	return [...new Set(roles)]
}

export function getEmailFromClaims(claims: Record<string, unknown> | null | undefined): string | undefined {
	if (!claims) return undefined
	for (const key of EMAIL_CLAIMS) {
		const value = claims[key]
		if (typeof value === "string" && value) return value
	}
	return undefined
}

export function getRolesFromToken(token: string | null | undefined): string[] {
	return token ? getRolesFromClaims(decodeJwt(token)) : []
}
