import { useQuery } from "@tanstack/react-query"
import { fireEvent, render, screen } from "@testing-library/react"
import { AxiosError, type AxiosResponse } from "axios"
import { beforeEach, describe, expect, it, vi } from "vitest"
import type { ConfigAuditItem } from "../interfaces"
import { getConfigAudit } from "../services"
import ConfigAudit, { auditActionTone, diffAuditValues } from "./config-audit"

const SYSTEM_ID = "E26464B9-4B61-4F4F-A974-906E7D296A97"
const OTHER_ID = "11111111-2222-3333-4444-555555555555"

const system = {
	syncSystemId: SYSTEM_ID,
	name: "BBVC_Sharepoint",
	description: "Employee Data in sharepoint BBVC",
	companyCode: "VC",
	type: "source" as const,
	platform: "sharepoint",
	schedule: "0 0/45 * * * ?",
	isActive: true,
}

const systemSnapshot = {
	name: "BBVC_Sharepoint",
	description: "Employee Data in sharepoint BBVC",
	type: "source",
	platform: "sharepoint",
	companyCode: "VC",
	schedule: "0 0 2 * * ?",
	isActive: true,
}

const items: ConfigAuditItem[] = [
	{
		id: "1",
		entityType: "SyncSystemConfig",
		entityId: SYSTEM_ID.toLowerCase(),
		action: "UPDATE",
		oldValue: JSON.stringify(systemSnapshot),
		newValue: JSON.stringify({ ...systemSnapshot, schedule: "0 0 3 * * ?", connectionConfigChanged: true }),
		changedBy: "admin@bluebik.com",
		traceId: "t-1",
		changedDt: "2026-11-26T10:00:00.123",
	},
	{
		id: "2",
		entityType: "MappingField",
		entityId: "aaaaaaaa-0000-0000-0000-000000000001",
		action: "CREATE",
		oldValue: null,
		newValue: JSON.stringify({
			syncSystemId: SYSTEM_ID.toLowerCase(),
			sourceSystemField: "EmpCode",
			targetSystemField: "employee_code",
			tableName: "mst_employee",
			isDeleted: false,
		}),
		changedBy: "editor",
		traceId: null,
		changedDt: "2026-11-26T09:00:00",
	},
	{
		id: "3",
		entityType: "MappingField",
		entityId: "aaaaaaaa-0000-0000-0000-000000000002",
		action: "DELETE",
		oldValue: JSON.stringify({
			syncSystemId: OTHER_ID,
			sourceSystemField: "Mail",
			targetSystemField: "email",
			tableName: "mst_employee",
			isDeleted: false,
		}),
		newValue: null,
		changedBy: "editor",
		traceId: null,
		changedDt: "2026-11-26T08:00:00",
	},
]

vi.mock("@tanstack/react-query", () => ({
	keepPreviousData: vi.fn(),
	useQuery: vi.fn(),
}))

vi.mock("../services", () => ({
	getConfigAudit: vi.fn(),
	getErrorMessage: (e: unknown) => (e instanceof Error ? e.message : "Unexpected error"),
}))

type QueryState = Partial<ReturnType<typeof useQuery>>

const mockQuery = (state: QueryState) => {
	vi.mocked(useQuery).mockReturnValue({
		data: undefined,
		isLoading: false,
		isError: false,
		error: null,
		isFetching: false,
		refetch: vi.fn(),
		...state,
	} as ReturnType<typeof useQuery>)
}

const withItems = (list: ConfigAuditItem[], total = list.length) =>
	mockQuery({ data: { status: "Success", result: { items: list, total, page: 1, pageSize: 50 } } })

/** Options passed to the most recent useQuery call. */
const lastQueryOptions = () =>
	vi.mocked(useQuery).mock.calls.at(-1)?.[0] as { queryKey: unknown[]; queryFn: () => unknown }

beforeEach(() => {
	vi.mocked(useQuery).mockReset()
	vi.mocked(getConfigAudit).mockReset()
})

describe("auditActionTone", () => {
	it("maps actions to pill tones", () => {
		expect(auditActionTone("CREATE")).toBe("success")
		expect(auditActionTone("UPDATE")).toBe("running")
		expect(auditActionTone("DELETE")).toBe("failed")
		expect(auditActionTone("OTHER")).toBe("")
	})
})

describe("diffAuditValues", () => {
	it("lists only changed fields on UPDATE plus the secret flags", () => {
		expect(diffAuditValues(items[0].oldValue, items[0].newValue)).toEqual([
			{ kind: "field", field: "schedule", from: "0 0 2 * * ?", to: "0 0 3 * * ?" },
			{ kind: "flag", field: "connectionConfigChanged", label: "connection config changed" },
		])
	})

	it("ignores flags that are false or absent and formats booleans", () => {
		const before = JSON.stringify({ isActive: true, sendEmailChanged: false })
		const after = JSON.stringify({ isActive: false, sendEmailChanged: false })
		expect(diffAuditValues(before, after)).toEqual([{ kind: "field", field: "isActive", from: "true", to: "false" }])
	})

	it("shows created values on CREATE and deleted values on DELETE", () => {
		expect(diffAuditValues(null, '{"a":"x","b":null}')).toEqual([
			{ kind: "field", field: "a", to: "x" },
			{ kind: "field", field: "b", to: "∅" },
		])
		expect(diffAuditValues('{"a":""}', null)).toEqual([{ kind: "field", field: "a", from: '""' }])
	})

	it("handles fields added or removed between snapshots and bad JSON", () => {
		expect(diffAuditValues('{"a":1}', '{"b":2}')).toEqual([
			{ kind: "field", field: "a", from: "1", to: "∅" },
			{ kind: "field", field: "b", from: "∅", to: "2" },
		])
		expect(diffAuditValues("not json", null)).toEqual([])
		expect(diffAuditValues(null, null)).toEqual([])
	})
})

describe("ConfigAudit", () => {
	it("renders rows with action pills, entity labels and diffs", () => {
		withItems(items, 120)
		render(<ConfigAudit systems={[system]} />)

		expect(screen.getByText("UPDATE")).toHaveClass("rl-pill", "running")
		expect(screen.getByText("CREATE")).toHaveClass("rl-pill", "success")
		expect(screen.getByText("DELETE")).toHaveClass("rl-pill", "failed")

		expect(screen.getByText("2026-11-26 10:00:00")).toBeInTheDocument()
		expect(screen.getAllByText("BBVC_Sharepoint [VC]").length).toBeGreaterThan(0)
		expect(screen.getByText("EmpCode → employee_code (mst_employee)")).toBeInTheDocument()
		expect(screen.getAllByText(OTHER_ID).length).toBeGreaterThan(0)

		expect(screen.getByText("schedule")).toBeInTheDocument()
		expect(screen.getByText("0 0 3 * * ?")).toBeInTheDocument()
		expect(screen.getByText("connection config changed")).toBeInTheDocument()
		expect(screen.getByText("Created with 5 fields")).toBeInTheDocument()
		expect(screen.getByText("Deleted 5 fields")).toBeInTheDocument()
		expect(screen.getByText("admin@bluebik.com")).toBeInTheDocument()

		expect(screen.getByText("Page 1 of 3 · 120 changes")).toBeInTheDocument()
		expect(screen.getByRole("button", { name: /prev/i })).toBeDisabled()
		expect(screen.getByRole("button", { name: /next/i })).toBeEnabled()
	})

	it("queries all entities on page 1 by default", async () => {
		withItems(items)
		render(<ConfigAudit systems={[system]} />)
		expect(lastQueryOptions().queryKey).toEqual(["getConfigAudit", "", "", 1])
		await lastQueryOptions().queryFn()
		expect(getConfigAudit).toHaveBeenCalledWith({ entityType: "", entityId: "", page: 1, pageSize: 50 })
	})

	it("sends entityType and, for sync systems, the system id as entityId", async () => {
		withItems(items, 120)
		render(<ConfigAudit systems={[system]} />)

		fireEvent.click(screen.getByRole("button", { name: /next/i }))
		expect(lastQueryOptions().queryKey).toEqual(["getConfigAudit", "", "", 2])

		fireEvent.change(screen.getByLabelText("Entity"), { target: { value: "SyncSystemConfig" } })
		fireEvent.change(screen.getByLabelText("Sync system"), { target: { value: SYSTEM_ID } })
		expect(lastQueryOptions().queryKey).toEqual(["getConfigAudit", "SyncSystemConfig", SYSTEM_ID, 1])
		await lastQueryOptions().queryFn()
		expect(getConfigAudit).toHaveBeenLastCalledWith({
			entityType: "SyncSystemConfig",
			entityId: SYSTEM_ID,
			page: 1,
			pageSize: 50,
		})
	})

	it("filters mapping-field rows by sync system on the current page only", () => {
		withItems(items)
		render(<ConfigAudit systems={[system]} />)

		fireEvent.change(screen.getByLabelText("Sync system"), { target: { value: SYSTEM_ID } })
		expect(lastQueryOptions().queryKey).toEqual(["getConfigAudit", "", "", 1])
		expect(screen.getByText("EmpCode → employee_code (mst_employee)")).toBeInTheDocument()
		expect(screen.queryByText("DELETE")).not.toBeInTheDocument()
		expect(screen.getByText(/applies to this page \(2 of 3\)/)).toBeInTheDocument()

		fireEvent.click(screen.getByRole("button", { name: /clear/i }))
		expect(screen.getByText("DELETE")).toBeInTheDocument()
	})

	it("shows the empty states", () => {
		withItems([])
		const { rerender } = render(<ConfigAudit systems={[system]} />)
		expect(screen.getByText("No config changes recorded yet.")).toBeInTheDocument()

		fireEvent.change(screen.getByLabelText("Entity"), { target: { value: "MappingField" } })
		rerender(<ConfigAudit systems={[system]} />)
		expect(screen.getByText("No changes match these filters.")).toBeInTheDocument()
	})

	it("labels Option rows by name, value, option id and system", async () => {
		const optionItems: ConfigAuditItem[] = [
			{
				id: "o1",
				entityType: "Option",
				entityId: "00000000-0000-0000-0000-000000000005",
				action: "UPDATE",
				oldValue: JSON.stringify({
					systemId: SYSTEM_ID.toLowerCase(),
					optionName: "CONFIGSKIPROLE",
					optionValue: "CEO",
					remark: null,
					isActive: true,
				}),
				newValue: JSON.stringify({
					systemId: SYSTEM_ID.toLowerCase(),
					optionName: "CONFIGSKIPROLE",
					optionValue: "CEO,CFO",
					remark: null,
					isActive: true,
				}),
				changedBy: "admin@bluebik.com",
				traceId: null,
				changedDt: "2026-11-26T11:00:00",
			},
			{
				id: "o2",
				entityType: "Option",
				entityId: "00000000-0000-0000-0000-00000000001a",
				action: "CREATE",
				oldValue: null,
				newValue: JSON.stringify({
					systemId: null,
					optionName: "CONFIGX",
					optionValue: "1",
					remark: null,
					isActive: true,
				}),
				changedBy: "admin@bluebik.com",
				traceId: null,
				changedDt: "2026-11-26T10:00:00",
			},
		]
		withItems(optionItems)
		render(<ConfigAudit systems={[system]} />)

		expect(screen.getAllByText("Option", { selector: "code" })).toHaveLength(2)
		expect(screen.getByText("CONFIGSKIPROLE = CEO,CFO (#5)")).toBeInTheDocument()
		expect(screen.getByText("BBVC_Sharepoint [VC]", { selector: "div" })).toBeInTheDocument()
		expect(screen.getByText("CONFIGX = 1 (#26)")).toBeInTheDocument()
		expect(screen.getByText("Global")).toBeInTheDocument()
		expect(screen.getAllByText("optionValue")).toHaveLength(2)

		fireEvent.change(screen.getByLabelText("Entity"), { target: { value: "Option" } })
		expect(lastQueryOptions().queryKey).toEqual(["getConfigAudit", "Option", "", 1])
		fireEvent.change(screen.getByLabelText("Sync system"), { target: { value: SYSTEM_ID } })
		expect(screen.getByText("CONFIGSKIPROLE = CEO,CFO (#5)")).toBeInTheDocument()
		expect(screen.queryByText("CONFIGX = 1 (#26)")).not.toBeInTheDocument()
	})

	it("shows the loading state", () => {
		mockQuery({ isLoading: true })
		render(<ConfigAudit systems={[system]} />)
		expect(screen.getByText("Loading audit…")).toBeInTheDocument()
	})

	it("shows a not-deployed message on 404", () => {
		const error = new AxiosError("Not Found", "ERR_BAD_REQUEST", undefined, undefined, {
			status: 404,
		} as AxiosResponse)
		mockQuery({ isError: true, error })
		render(<ConfigAudit systems={[system]} />)
		expect(screen.getByText(/no audit API yet/)).toBeInTheDocument()
		expect(screen.queryByRole("alert")).not.toBeInTheDocument()
	})

	it("shows other errors as an alert", () => {
		mockQuery({ isError: true, error: new Error("boom") })
		render(<ConfigAudit systems={[system]} />)
		expect(screen.getByRole("alert")).toHaveTextContent("Failed to load audit: boom")
	})
})
