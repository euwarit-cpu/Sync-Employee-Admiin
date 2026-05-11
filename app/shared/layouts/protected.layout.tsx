import { Button } from "antd"
import { type ReactNode, useCallback, useEffect } from "react"
import { Outlet, redirect, useLoaderData, useNavigate } from "react-router"
import { LogoutButton } from "@/features/auth/components"
import { LocalStorageKey } from "@/types/enums"
import { AuthProvider, useAuth } from "../providers"
import { decodeJwt, getValue, isJwtExpired } from "../utils"

export async function clientLoader() {
	const tk = getValue(LocalStorageKey.ACCESS_TOKEN) as string
	const decoded = decodeJwt(tk)
	const isExpired = isJwtExpired(tk as string)

	if (!tk || !decoded || isExpired) {
		throw redirect("/login")
	}

	return { isAuthenticated: !!tk }
}

export default function ProtectedLayout({ children }: { children: ReactNode }) {
	const { isAuthenticated } = useLoaderData<typeof clientLoader>()
	const navigate = useNavigate()

	useEffect(() => {
		if (!isAuthenticated) {
			navigate("/")
		}
	}, [navigate, isAuthenticated])

	return (
		<AuthProvider>
			<div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
				<div className="text-2xl font-bold mb-4">ProtectedLayout</div>
				<Outlet />
				{/* Mock logout button */}
				<LogoutButton />
			</div>
			{children}
		</AuthProvider>
	)
}
