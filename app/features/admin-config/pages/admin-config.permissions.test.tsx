import { render, screen, within } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import AuthContext from "@/shared/contexts/auth.context"
import type { AuthUser } from "@/types/interfaces"
import MappingConfig from "../components/mapping-config"
import AdminConfigPage from "./admin-config.page"

const mockConfig = {
	syncSystemId: "e26464b9-4b61-4f4f-a974-906e7d296a97",
	name: "BBVC_Sharepoint",
	description: "Employee Data in sharepoint BBVC",
	companyCode: "VC",
	type: "source" as const,
	platform: "sharepoint",
	schedule: "0 0/45 * * * ?",
	isActive: true,
}

const mapping = {
	sourceSystemMappingFieldId: "52e1c483-6596-48aa-811c-a6863104fa85",
	syncSystemId: mockConfig.syncSystemId,
	sourceSystemField: "EmployeeCode",
	targetSystemField: "emp_id",
	tableName: "pck_employee",
}

vi.mock("@tanstack/react-query", () => ({
	useQuery: vi.fn(({ queryKey }: { queryKey: string[] }) =>
		queryKey[0] === "getMappingFields"
			? { data: { status: "Success", result: [mapping] }, isLoading: false, isError: false }
			: { data: { result: [mockConfig] }, isLoading: false, isError: false }
	),
	useMutation: vi.fn(() => ({ mutate: vi.fn(), isPending: false, isSuccess: false, isError: false })),
	useQueryClient: vi.fn(() => ({ invalidateQueries: vi.fn() })),
}))

const userWith = (roles: string[]): AuthUser => ({
	userId: "u-1",
	accessToken: "t",
	refreshToken: "r",
	expiresInSeconds: 900,
	tokenType: "Bearer",
	roles,
})

const renderAs = (ui: React.ReactElement, user: AuthUser | null) =>
	render(<AuthContext.Provider value={{ user, setUser: vi.fn() }}>{ui}</AuthContext.Provider>)

describe("AdminConfigPage role gating", () => {
	it("shows the Execute button for an admin", () => {
		renderAs(<AdminConfigPage />, userWith(["admin"]))
		expect(screen.getByRole("button", { name: /execute/i })).toBeInTheDocument()
		expect(screen.queryByText(/read-only access/i)).not.toBeInTheDocument()
	})

	it("hides Execute and shows a read-only notice for a viewer", () => {
		renderAs(<AdminConfigPage />, userWith(["viewer"]))
		expect(screen.queryByRole("button", { name: /execute/i })).not.toBeInTheDocument()
		expect(screen.getByText("View only")).toBeInTheDocument()
		expect(screen.getByRole("status")).toHaveTextContent(/read-only access/i)
		// Data is still visible
		expect(screen.getByText("BBVC_Sharepoint [VC]")).toBeInTheDocument()
	})

	it("hides Execute until the role is known", () => {
		renderAs(<AdminConfigPage />, null)
		expect(screen.queryByRole("button", { name: /execute/i })).not.toBeInTheDocument()
		expect(screen.queryByRole("status")).not.toBeInTheDocument()
	})
})

describe("MappingConfig read-only", () => {
	it("hides add, edit and delete when readOnly", () => {
		render(<MappingConfig systems={[mockConfig]} readOnly />)
		expect(screen.getByText("EmployeeCode")).toBeInTheDocument()
		expect(screen.queryByRole("button", { name: /add mapping/i })).not.toBeInTheDocument()
		expect(screen.queryByRole("button", { name: /edit employeecode/i })).not.toBeInTheDocument()
		expect(screen.queryByRole("button", { name: /delete employeecode/i })).not.toBeInTheDocument()
		const headers = within(screen.getByRole("table")).getAllByRole("columnheader")
		expect(headers.map((h) => h.textContent)).not.toContain("Actions")
	})

	it("keeps add, edit and delete for an admin", () => {
		render(<MappingConfig systems={[mockConfig]} />)
		expect(screen.getByRole("button", { name: /add mapping/i })).toBeInTheDocument()
		expect(screen.getByRole("button", { name: /edit employeecode/i })).toBeInTheDocument()
		expect(screen.getByRole("button", { name: /delete employeecode/i })).toBeInTheDocument()
	})
})
