import { Settings2, Users } from "lucide-react"
import { NavLink } from "react-router"
import { usePermissions } from "../hooks/use-permissions"

/** Top-bar links inside the protected shell. "Users" is only shown to admins. */
export default function ShellNav() {
	const { isAdmin, roles } = usePermissions()
	const linkClass = ({ isActive }: { isActive: boolean }) => `rl-shell-link ${isActive ? "active" : ""}`

	return (
		<nav className="rl-shell-nav" aria-label="Main">
			<NavLink to="/admin-config" className={linkClass}>
				<Settings2 size={13} />
				<span>Admin config</span>
			</NavLink>
			{isAdmin && (
				<NavLink to="/admin/users" className={linkClass}>
					<Users size={13} />
					<span>Users</span>
				</NavLink>
			)}
			{!isAdmin && roles.length > 0 && <span className="rl-pill">{roles.join(", ")}</span>}
		</nav>
	)
}
