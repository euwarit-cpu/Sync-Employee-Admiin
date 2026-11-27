import { useMutation } from "@tanstack/react-query"
import { fireEvent, render, screen } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"
import MappingConfig from "./mapping-config"

const systemA = {
	syncSystemId: "e26464b9-4b61-4f4f-a974-906e7d296a97",
	name: "BBVC_Sharepoint",
	description: "Employee Data in sharepoint BBVC",
	companyCode: "VC",
	type: "source" as const,
	platform: "sharepoint",
	schedule: "0 0/45 * * * ?",
	isActive: false,
}

const systemB = { ...systemA, syncSystemId: "6f84d199-e0a4-4ff6-8257-c0ea8ab095bb", name: "BBVC_Test01" }

const mappings = [
	{
		sourceSystemMappingFieldId: "52e1c483-6596-48aa-811c-a6863104fa85",
		syncSystemId: systemA.syncSystemId,
		sourceSystemField: "EmployeeCode",
		targetSystemField: "emp_id",
		tableName: "pck_employee",
	},
	{
		sourceSystemMappingFieldId: "dc77891e-2554-4b76-9882-20297ff39ecd",
		syncSystemId: systemA.syncSystemId,
		sourceSystemField: "Email",
		targetSystemField: "email",
		tableName: "pck_employee",
	},
	{
		sourceSystemMappingFieldId: "0b7f3d1a-8c2e-4f6a-9d5b-3e1c7a9f2b40",
		syncSystemId: systemA.syncSystemId,
		sourceSystemField: "LevelCode",
		targetSystemField: "level_code",
		tableName: "mas_mapping_employee_level",
	},
]

const mutate = vi.fn()

vi.mock("@tanstack/react-query", () => ({
	useQuery: vi.fn(() => ({ data: { status: "Success", result: mappings }, isLoading: false, isError: false })),
	useMutation: vi.fn(() => ({ mutate, isPending: false, isSuccess: false, isError: false })),
	useQueryClient: vi.fn(() => ({ invalidateQueries: vi.fn() })),
}))

describe("MappingConfig", () => {
	beforeEach(() => {
		mutate.mockClear()
		vi.mocked(useMutation).mockClear()
	})

	it("lists the sync systems in the selector", () => {
		render(<MappingConfig systems={[systemA, systemB]} />)
		expect(screen.getByRole("option", { name: "BBVC_Sharepoint [VC] · source" })).toBeInTheDocument()
		expect(screen.getByRole("option", { name: "BBVC_Test01 [VC] · source" })).toBeInTheDocument()
	})

	it("renders a row per mapping field", () => {
		render(<MappingConfig systems={[systemA]} />)
		expect(screen.getByText("EmployeeCode")).toBeInTheDocument()
		expect(screen.getByText("emp_id")).toBeInTheDocument()
		expect(screen.getAllByRole("cell", { name: "pck_employee" })).toHaveLength(2)
	})

	it("filters rows by search term", () => {
		render(<MappingConfig systems={[systemA]} />)
		fireEvent.change(screen.getByLabelText("Search mappings"), { target: { value: "mail" } })
		expect(screen.getByText("Email")).toBeInTheDocument()
		expect(screen.queryByText("EmployeeCode")).not.toBeInTheDocument()
	})

	it("filters rows by table and clears filters", () => {
		render(<MappingConfig systems={[systemA]} />)
		expect(screen.getByText("3 of 3")).toBeInTheDocument()
		fireEvent.change(screen.getByRole("combobox", { name: "Filter by table" }), {
			target: { value: "mas_mapping_employee_level" },
		})
		expect(screen.getByText("LevelCode")).toBeInTheDocument()
		expect(screen.queryByText("EmployeeCode")).not.toBeInTheDocument()
		expect(screen.getByText("1 of 3")).toBeInTheDocument()
		fireEvent.click(screen.getByRole("button", { name: /clear/i }))
		expect(screen.getByText("EmployeeCode")).toBeInTheDocument()
		expect(screen.getByText("3 of 3")).toBeInTheDocument()
	})

	it("validates the add form before calling the API", () => {
		render(<MappingConfig systems={[systemA]} />)
		fireEvent.click(screen.getByRole("button", { name: /add mapping/i }))
		fireEvent.click(screen.getByRole("button", { name: /^add$/i }))
		expect(screen.getByText("Source field is required")).toBeInTheDocument()
		expect(mutate).not.toHaveBeenCalled()
	})

	it("submits a new mapping for the selected sync system", () => {
		render(<MappingConfig systems={[systemA]} />)
		fireEvent.click(screen.getByRole("button", { name: /add mapping/i }))
		fireEvent.change(screen.getByLabelText("Source field"), { target: { value: " Mobile " } })
		fireEvent.change(screen.getByLabelText("Target field"), { target: { value: "telephone" } })
		fireEvent.change(screen.getByRole("textbox", { name: "Table" }), { target: { value: "pck_employee" } })
		fireEvent.click(screen.getByRole("button", { name: /^add$/i }))
		expect(mutate).toHaveBeenCalledWith({
			syncSystemId: systemA.syncSystemId,
			sourceSystemField: "Mobile",
			targetSystemField: "telephone",
			tableName: "pck_employee",
		})
	})

	it("opens the row editor prefilled with the mapping", () => {
		render(<MappingConfig systems={[systemA]} />)
		fireEvent.click(screen.getByRole("button", { name: "Edit EmployeeCode" }))
		expect(screen.getByLabelText("Source field")).toHaveValue("EmployeeCode")
		expect(screen.getByRole("button", { name: /save/i })).toBeInTheDocument()
	})

	it("asks for confirmation before deleting", () => {
		render(<MappingConfig systems={[systemA]} />)
		fireEvent.click(screen.getByRole("button", { name: "Delete EmployeeCode" }))
		expect(screen.getByText("Delete this mapping?")).toBeInTheDocument()
		expect(mutate).not.toHaveBeenCalled()
		fireEvent.click(screen.getByRole("button", { name: /^delete$/i }))
		expect(mutate).toHaveBeenCalledTimes(1)
	})
})
