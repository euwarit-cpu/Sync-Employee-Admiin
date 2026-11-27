import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import AdminConfigPage from "./admin-config.page"

const mockConfig = {
	syncSystemId: "e26464b9-4b61-4f4f-a974-906e7d296a97",
	name: "BBVC_Sharepoint",
	description: "Employee Data in sharepoint BBVC",
	companyCode: "VC",
	type: "source" as const,
	platform: "sharepoint",
	schedule: "0 0/45 * * * ?",
	isActive: false,
}

vi.mock("@tanstack/react-query", () => ({
	useQuery: vi.fn(() => ({ data: { result: [mockConfig] }, isLoading: false, isError: false })),
	useMutation: vi.fn(() => ({ mutate: vi.fn(), isPending: false, isSuccess: false, isError: false })),
}))

describe("AdminConfigPage", () => {
	it("renders card with correct title", () => {
		render(<AdminConfigPage />)
		expect(screen.getByText("BBVC_Sharepoint [VC]")).toBeInTheDocument()
	})

	it("renders description", () => {
		render(<AdminConfigPage />)
		expect(screen.getByText("Employee Data in sharepoint BBVC")).toBeInTheDocument()
	})

	it("renders endpoint as type [platform]", () => {
		render(<AdminConfigPage />)
		expect(screen.getByText("source [sharepoint]")).toBeInTheDocument()
	})

	it("renders schedule as human readable", () => {
		render(<AdminConfigPage />)
		expect(screen.getByText("Every 45 minutes")).toBeInTheDocument()
	})

	it("renders Execute button", () => {
		render(<AdminConfigPage />)
		expect(screen.getByRole("button", { name: /execute/i })).toBeInTheDocument()
	})

	it("renders POST badge", () => {
		render(<AdminConfigPage />)
		expect(screen.getByText("POST")).toBeInTheDocument()
	})
})
