import { Activity, Moon, Sun, UserRound } from "lucide-react"
import { useEffect } from "react"
import { Outlet, redirect, useLoaderData, useLocation, useNavigate } from "react-router"
import { LogoutButton } from "@/features/auth/components"
import { Brand, ShellNav } from "@/shared/components"
import { useTheme } from "@/shared/hooks/use-theme"
import { LocalStorageKey } from "@/types/enums"
import { AuthProvider } from "../providers"
import { decodeJwt, getValue, isJwtExpired } from "../utils"

const pageLabels: Record<string, string> = {
	"/admin-config": "Admin config",
	"/admin/users": "Users",
	"/form": "Form",
	"/feed": "Feed",
}

export async function clientLoader() {
	const tk = getValue(LocalStorageKey.ACCESS_TOKEN) as string
	const decoded = decodeJwt(tk)
	const isExpired = isJwtExpired(tk as string)

	if (!tk || !decoded || isExpired) {
		throw redirect("/login")
	}

	return { isAuthenticated: !!tk }
}

export default function ProtectedLayout() {
	const { isAuthenticated } = useLoaderData<typeof clientLoader>()
	const navigate = useNavigate()
	const { pathname } = useLocation()
	const { theme, toggleTheme } = useTheme()

	useEffect(() => {
		if (!isAuthenticated) {
			navigate("/")
		}
	}, [navigate, isAuthenticated])

	const pageLabel = pageLabels[pathname] ?? (pathname.startsWith("/post/") ? "Post" : "")

	return (
		<AuthProvider>
			<div className="rl rl-app" data-theme={theme}>
				<header className="rl-topbar">
					<Brand />
					<span className="rl-top-divider" />
					<span className="rl-crumb">Workspace</span>
					{pageLabel && (
						<>
							<span className="rl-crumb-slash">/</span>
							<span className="rl-crumb">{pageLabel}</span>
						</>
					)}
					<span className="rl-spacer" />
					<ShellNav />
					<button
						type="button"
						className="rl-button rl-button-ghost rl-button-icon"
						aria-label="Toggle theme"
						onClick={toggleTheme}
					>
						{theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
					</button>
					<span className="rl-avatar" aria-hidden="true">
						<UserRound size={14} />
					</span>
					<LogoutButton />
				</header>

				<main className="rl-content">
					<Outlet />
				</main>

				<footer className="rl-statusbar">
					<span className="rl-statusbar-brand">
						<Activity size={12} />
						Sync
					</span>
					<span>
						<span className="rl-dot success" />
						Signed in
					</span>
					<span className="rl-spacer" />
					<span>{import.meta.env.MODE}</span>
				</footer>
			</div>
		</AuthProvider>
	)
}
