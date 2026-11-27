import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import ApiLogs, { logStatusTone, parseRowErrors } from "./api-logs"

const system = {
	syncSystemId: "E26464B9-4B61-4F4F-A974-906E7D296A97",
	name: "BBVC_Sharepoint",
	description: "Employee Data in sharepoint BBVC",
	companyCode: "VC",
	type: "source" as const,
	platform: "sharepoint",
	schedule: "0 0/45 * * * ?",
	isActive: true,
}

const logs = [
	{
		id: "1",
		syncSystemId: "e26464b9-4b61-4f4f-a974-906e7d296a97",
		type: "source",
		platform: "sharepoint",
		runtime: "2026-11-26 10:00:00",
		status: "Success",
		message: "Synced 12 employees",
		errorMessage: null,
		createDate: "2026-11-26T10:00:00",
		createBy: "system",
	},
	{
		id: "2",
		syncSystemId: "unknown-system",
		type: "target",
		platform: "postgres",
		runtime: "2026-11-26 09:00:00",
		status: "Error",
		message: null,
		errorMessage: '{"EMP001":"email value required","EMP002":"title_name too long"}',
		createDate: "2026-11-26T09:00:00",
		createBy: "system",
	},
]

vi.mock("@tanstack/react-query", () => ({
	keepPreviousData: vi.fn(),
	useQuery: vi.fn(() => ({
		data: { status: "Success", result: { items: logs, total: 120, page: 1, pageSize: 50 } },
		isLoading: false,
		isError: false,
		isFetching: false,
		refetch: vi.fn(),
	})),
}))

describe("logStatusTone", () => {
	it("maps status text to pill tones", () => {
		expect(logStatusTone("Success")).toBe("success")
		expect(logStatusTone("FAILED")).toBe("failed")
		expect(logStatusTone("InProgress")).toBe("running")
		expect(logStatusTone("whatever")).toBe("")
	})
})

describe("parseRowErrors", () => {
	it("parses the per-employee JSON and falls back to null for plain text", () => {
		expect(parseRowErrors('{"A":"x"}')).toEqual([["A", "x"]])
		expect(parseRowErrors("Connection refused")).toBeNull()
	})
})

describe("ApiLogs", () => {
	it("resolves sync system names case-insensitively and falls back to the id", () => {
		render(<ApiLogs systems={[system]} />)
		expect(screen.getAllByText("BBVC_Sharepoint [VC]").length).toBeGreaterThan(0)
		expect(screen.getByText("unknown-system")).toBeInTheDocument()
	})

	it("shows messages, errors and status pills", () => {
		render(<ApiLogs systems={[system]} />)
		expect(screen.getByText("Synced 12 employees")).toBeInTheDocument()
		expect(screen.getByText("2 row errors")).toBeInTheDocument()
		expect(screen.getByText("email value required")).toBeInTheDocument()
		expect(screen.getByText("Error", { selector: "span" })).toHaveClass("rl-pill", "failed")
	})

	it("shows paging from the total", () => {
		render(<ApiLogs systems={[system]} />)
		expect(screen.getByText("Page 1 of 3 · 120 logs")).toBeInTheDocument()
		expect(screen.getByRole("button", { name: /prev/i })).toBeDisabled()
		expect(screen.getByRole("button", { name: /next/i })).toBeEnabled()
	})
})
