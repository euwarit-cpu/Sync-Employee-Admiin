import { useContext, useEffect, useState } from "react"
import { LocalStorageKey } from "@/types/enums"
import type { AuthUser, User } from "@/types/interfaces"
import AuthContext from "../contexts/auth.context"
import { getValue } from "../utils"
import { decodeJwt } from "../utils/jwt"
import { getEmailFromClaims, getRolesFromClaims } from "../utils/roles"

export function AuthProvider({ children }: { children: React.ReactNode }) {
	const [user, setUser] = useState<AuthUser | null>(null)
	useEffect(() => {
		const accessToken = getValue(LocalStorageKey.ACCESS_TOKEN) as string
		const decoded = decodeJwt(accessToken)
		const refreshToken = getValue(LocalStorageKey.REFRESH_TOKEN) as string
		const expiresInSeconds = Number(getValue(LocalStorageKey.EXPIRES_IN) ?? 0)
		const tokenType = (getValue(LocalStorageKey.TOKEN_TYPE) as string) ?? "Bearer"
		setUser(
			decoded
				? {
						userId: decoded?.sub as string,
						accessToken,
						refreshToken,
						expiresInSeconds,
						tokenType,
						email: getEmailFromClaims(decoded),
						roles: getRolesFromClaims(decoded),
					}
				: null
		)
	}, [])

	return <AuthContext.Provider value={{ user, setUser }}>{children}</AuthContext.Provider>
}

// /contexts/auth/useAuth.tsx
export const useAuth = () => {
	const context = useContext(AuthContext)
	if (!context) {
		throw new Error("useAuth must be used within an AuthProvider")
	}
	return context
}

export default useAuth
