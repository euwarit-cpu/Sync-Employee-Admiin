import { useContext } from "react"
import AuthContext from "../contexts/auth.context"
import { AppRole } from "../utils/roles"

export interface Permissions {
	/** False until AuthProvider has read the token (first client render). */
	ready: boolean
	userId?: string
	email?: string
	roles: string[]
	isAdmin: boolean
	/** Write actions (run jobs, edit mappings, manage users) are admin-only. */
	canWrite: boolean
}

/**
 * Role-based UI gating, read from the JWT via AuthProvider. This only hides or disables
 * controls; the backend enforces the same rules (writes are admin-only).
 *
 * Outside an AuthProvider (e.g. a component rendered on its own) nothing is gated, since
 * there is no identity to gate on.
 */
export function usePermissions(): Permissions {
	const context = useContext(AuthContext)
	if (!context) return { ready: true, roles: [], isAdmin: false, canWrite: true }

	const user = context.user
	const roles = user?.roles ?? []
	const isAdmin = roles.includes(AppRole.ADMIN)
	return {
		ready: user !== null,
		userId: user?.userId,
		email: user?.email,
		roles,
		isAdmin,
		canWrite: isAdmin,
	}
}

export default usePermissions
