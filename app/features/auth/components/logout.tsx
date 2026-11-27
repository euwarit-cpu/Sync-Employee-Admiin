import { LogOut } from "lucide-react"
import { useCallback } from "react"
import { useNavigate } from "react-router"
import { useAuth } from "@/shared/providers"
import { LocalStorageKey } from "@/types/enums/local-storage.enum"

export default function LogoutButton() {
	const navigate = useNavigate()
	const { setUser } = useAuth()

	const handleLogout = useCallback(() => {
		localStorage.removeItem(LocalStorageKey.ACCESS_TOKEN)
		localStorage.removeItem(LocalStorageKey.REFRESH_TOKEN)
		setUser(null)
		navigate("/login")
	}, [navigate, setUser])

	return (
		<button type="button" className="rl-button rl-button-ghost" onClick={handleLogout}>
			<LogOut size={14} />
			Log out
		</button>
	)
}
