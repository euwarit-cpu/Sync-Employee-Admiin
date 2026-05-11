import type { ReactNode } from "react"
import { vi } from "vitest"
import AuthContext from "@/shared/contexts/auth.context"
import type { AuthUser } from "@/types/interfaces"

interface MockAuthProviderProps {
	children: ReactNode
	mockUser?: AuthUser | null
	mockSetUser?: (user: AuthUser | null) => void
}

/**
 * MockAuthProvider - A test utility component for mocking authentication context
 *
 * @param children - React nodes to be wrapped by the provider
 * @param mockUser - Optional mock user object. Defaults to null if not provided
 * @param mockSetUser - Optional mock setUser function. Defaults to vi.fn() if not provided
 *
 * @example
 * // With authenticated user
 * <MockAuthProvider mockUser={{ userId: "123", accessToken: "token", refreshToken: "refresh" }}>
 *   <YourComponent />
 * </MockAuthProvider>
 *
 * @example
 * // With unauthenticated user
 * <MockAuthProvider mockUser={null}>
 *   <YourComponent />
 * </MockAuthProvider>
 *
 * @example
 * // With custom setUser function
 * const mockSetUser = vi.fn()
 * <MockAuthProvider mockUser={mockUser} mockSetUser={mockSetUser}>
 *   <YourComponent />
 * </MockAuthProvider>
 */
export const MockAuthProvider = ({ children, mockUser = null, mockSetUser = vi.fn() }: MockAuthProviderProps) => (
	<AuthContext.Provider value={{ user: mockUser, setUser: mockSetUser }}>{children}</AuthContext.Provider>
)
