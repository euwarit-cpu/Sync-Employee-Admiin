import { useMutation, useQuery } from "@tanstack/react-query"
import { fireEvent, render, screen, within } from "@testing-library/react"
import { AxiosError, AxiosHeaders } from "axios"
import { MemoryRouter } from "react-router"
import { beforeEach, describe, expect, it, vi } from "vitest"
import AuthContext from "@/shared/contexts/auth.context"
import { getRolesFromClaims } from "@/shared/utils/roles"
import type { AuthUser } from "@/types/interfaces"
import { validateNewUser } from "../components"
import type { ManagedUser } from "../interfaces"
import UsersPage from "./users.page"

const ADMIN_ID = "11111111-1111-1111-1111-111111111111"

const users: ManagedUser[] = [
	{
		userId: ADMIN_ID,
		email: "admin@example.com",
		username: "Admin",
		roles: ["admin"],
		isActive: true,
		isLocked: false,
		lastLoginDt: "2026-11-20T08:30:00Z",
		createdDt: "2026-01-01T00:00:00Z",
	},
	{
		userId: "22222222-2222-2222-2222-222222222222",
		email: "viewer@example.com",
		username: "Viewer",
		roles: ["viewer"],
		isActive: true,
		isLocked: false,
		lastLoginDt: null,
		createdDt: "2026-01-01T00:00:00Z",
	},
	{
		userId: "33333333-3333-3333-3333-333333333333",
		email: "gone@example.com",
		username: "Gone",
		roles: ["viewer"],
		isActive: false,
		isLocked: false,
		createdDt: "2026-01-01T00:00:00Z",
	},
]

const mutate = vi.fn()

vi.mock("@tanstack/react-query", () => ({
	useQuery: vi.fn(),
	useMutation: vi.fn(() => ({ mutate, reset: vi.fn(), isPending: false, isSuccess: false, isError: false })),
	useQueryClient: vi.fn(() => ({ invalidateQueries: vi.fn() })),
}))

const listResult = {
	data: {
		status: "Success",
		result: { items: users, total: users.length, assignableRoles: ["admin", "viewer", "user"] },
	},
	isLoading: false,
	isError: false,
	error: null,
}

const userWith = (roles: string[], userId = ADMIN_ID): AuthUser => ({
	userId,
	accessToken: "t",
	refreshToken: "r",
	expiresInSeconds: 900,
	tokenType: "Bearer",
	email: "admin@example.com",
	roles,
})

const renderAs = (user: AuthUser | null) =>
	render(
		<MemoryRouter>
			<AuthContext.Provider value={{ user, setUser: vi.fn() }}>
				<UsersPage />
			</AuthContext.Provider>
		</MemoryRouter>
	)

describe("UsersPage", () => {
	beforeEach(() => {
		mutate.mockClear()
		vi.mocked(useQuery).mockReset()
		vi.mocked(useQuery).mockReturnValue(listResult as never)
		vi.mocked(useMutation).mockClear()
	})

	it("shows a no-permission state to a viewer and does not fetch users", () => {
		renderAs(userWith(["viewer"]))
		expect(screen.getByRole("alert")).toHaveTextContent(/no permission/i)
		expect(screen.queryByRole("table")).not.toBeInTheDocument()
		expect(vi.mocked(useQuery).mock.calls[0][0]).toMatchObject({ enabled: false })
	})

	it("shows the no-permission state when the API answers 403", () => {
		const error = new AxiosError("Forbidden", "ERR_BAD_REQUEST", undefined, undefined, {
			status: 403,
			statusText: "Forbidden",
			data: {},
			headers: {},
			config: { headers: new AxiosHeaders() },
		})
		vi.mocked(useQuery).mockReturnValue({ data: undefined, isLoading: false, isError: true, error } as never)
		renderAs(userWith(["admin"]))
		expect(screen.getByRole("alert")).toHaveTextContent(/no permission/i)
	})

	it("waits for the role before deciding", () => {
		renderAs(null)
		expect(screen.getByText(/checking permissions/i)).toBeInTheDocument()
		expect(screen.queryByText(/no permission/i)).not.toBeInTheDocument()
	})

	it("lists users with email, name, role pills and active state for an admin", () => {
		renderAs(userWith(["admin"]))
		expect(vi.mocked(useQuery).mock.calls[0][0]).toMatchObject({ enabled: true })
		const rows = within(screen.getByRole("table")).getAllByRole("row")
		expect(rows).toHaveLength(4) // header + 3 users
		const viewerRow = rows[2]
		expect(within(viewerRow).getByText("viewer@example.com")).toBeInTheDocument()
		expect(within(viewerRow).getByText("Viewer")).toBeInTheDocument()
		expect(within(viewerRow).getByText("viewer")).toHaveClass("rl-pill")
		expect(within(viewerRow).getByText("Active")).toBeInTheDocument()
		expect(within(rows[3]).getByText("Inactive")).toBeInTheDocument()
		expect(within(rows[3]).getByRole("button", { name: /activate gone@example.com/i })).toBeInTheDocument()
	})

	it("does not let an admin deactivate themselves", () => {
		renderAs(userWith(["admin"]))
		expect(screen.getByRole("button", { name: "Deactivate admin@example.com" })).toBeDisabled()
		expect(screen.getByRole("button", { name: "Deactivate viewer@example.com" })).toBeEnabled()
	})

	it("locks the admin checkbox when an admin edits their own roles", () => {
		renderAs(userWith(["admin"]))
		fireEvent.click(screen.getByRole("button", { name: "Edit roles for admin@example.com" }))
		const picker = screen.getByRole("group", { name: "Roles for admin@example.com" })
		expect(within(picker).getByRole("checkbox", { name: "admin" })).toBeDisabled()
		expect(within(picker).getByRole("checkbox", { name: "viewer" })).toBeEnabled()
	})

	it("edits another user's roles and saves", () => {
		renderAs(userWith(["admin"]))
		fireEvent.click(screen.getByRole("button", { name: "Edit roles for viewer@example.com" }))
		const picker = screen.getByRole("group", { name: "Roles for viewer@example.com" })
		fireEvent.click(within(picker).getByRole("checkbox", { name: "admin" }))
		fireEvent.click(screen.getByRole("button", { name: /save/i }))
		expect(mutate).toHaveBeenCalled()
	})

	it("asks for confirmation before deactivating", () => {
		renderAs(userWith(["admin"]))
		fireEvent.click(screen.getByRole("button", { name: "Deactivate viewer@example.com" }))
		expect(screen.getByText(/deactivate and sign out/i)).toBeInTheDocument()
		fireEvent.click(screen.getByRole("button", { name: /confirm/i }))
		expect(mutate).toHaveBeenCalledWith(false)
	})

	it("opens the add user form and validates before submitting", () => {
		renderAs(userWith(["admin"]))
		fireEvent.click(screen.getByRole("button", { name: /add user/i }))
		const form = screen.getByRole("form", { name: "Add user" })
		fireEvent.click(within(form).getByRole("button", { name: /create user/i }))
		expect(within(form).getByText("Enter a valid email")).toBeInTheDocument()
		expect(within(form).getByText("Display name is required")).toBeInTheDocument()
		expect(within(form).getByText("At least 12 characters")).toBeInTheDocument()
		expect(mutate).not.toHaveBeenCalled()

		fireEvent.change(within(form).getByLabelText("Email"), { target: { value: "new@example.com" } })
		fireEvent.change(within(form).getByLabelText("Display name"), { target: { value: "New" } })
		fireEvent.change(within(form).getByLabelText("Initial password"), { target: { value: "a-long-password-1" } })
		fireEvent.click(within(form).getByRole("button", { name: /create user/i }))
		expect(mutate).toHaveBeenCalledWith({
			email: "new@example.com",
			username: "New",
			password: "a-long-password-1",
			roles: ["viewer"],
		})
	})

	it("filters users by search text", () => {
		renderAs(userWith(["admin"]))
		fireEvent.change(screen.getByRole("searchbox", { name: /search users/i }), { target: { value: "gone" } })
		expect(within(screen.getByRole("table")).getAllByRole("row")).toHaveLength(2)
	})
})

describe("validateNewUser", () => {
	it("requires at least one role", () => {
		const errors = validateNewUser({ email: "a@b.co", username: "A", password: "x".repeat(12), roles: [] })
		expect(errors).toEqual({ roles: "Pick at least one role" })
	})
})

describe("getRolesFromClaims", () => {
	it("reads the short role claim as a string or array", () => {
		expect(getRolesFromClaims({ role: "Admin" })).toEqual(["admin"])
		expect(getRolesFromClaims({ role: ["viewer", "user"] })).toEqual(["viewer", "user"])
	})

	it("reads the .NET schema role claim", () => {
		expect(
			getRolesFromClaims({ "http://schemas.microsoft.com/ws/2008/06/identity/claims/role": ["admin", "viewer"] })
		).toEqual(["admin", "viewer"])
	})

	it("returns nothing for a token without roles", () => {
		expect(getRolesFromClaims({ sub: "x" })).toEqual([])
		expect(getRolesFromClaims(null)).toEqual([])
	})
})
