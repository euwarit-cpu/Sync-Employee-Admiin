import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { getPublicEnv } from "@/lib"

const AppEnvContext = createContext<Record<string, string> | null>(null)

export const useAppEnv = () => {
	const context = useContext(AppEnvContext)
	if (!context) {
		throw new Error("useAppEnv must be used within AppEnvProvider")
	}
	return context
}

export const AppEnvProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const [env, setEnv] = useState<Record<string, string> | null>(null)

	useEffect(() => {
		const env = getPublicEnv(import.meta.env)
		setEnv(env)
	}, [])

	const memoizedEnv = useMemo(() => {
		return { ...env }
	}, [env])

	return <AppEnvContext.Provider value={memoizedEnv}>{children}</AppEnvContext.Provider>
}
