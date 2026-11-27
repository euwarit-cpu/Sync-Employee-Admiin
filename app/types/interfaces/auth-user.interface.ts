export interface AuthUser {
	userId: string
	accessToken: string
	refreshToken: string
	expiresInSeconds: number
	tokenType: string
	/** From the JWT `email` claim. */
	email?: string
	/** Lowercased role names from the JWT role claim(s), e.g. ["admin"] or ["viewer"]. */
	roles: string[]
}
