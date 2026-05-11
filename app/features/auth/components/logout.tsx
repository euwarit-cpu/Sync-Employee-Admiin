import { Button } from "antd"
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
		<Button variant="outlined" onClick={handleLogout}>
			Log out
		</Button>
	)
}
