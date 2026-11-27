import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react"
import { AxiosError, type AxiosResponse } from "axios"
import type { ReactElement } from "react"
import { beforeEach, describe, expect, it, vi } from "vitest"
import type { MasOption, MasOptionPage } from "../interfaces"
import { createMasOption, deleteMasOption, getMasOptions, updateMasOption } from "../services"
import { optionSystemLabel, splitOptionValues } from "./mas-option-row"
import MasOptions from "./mas-options"

vi.mock("../services", async (importOriginal) => ({
	...(await importOriginal<typeof import("../services")>()),
	getMasOptions: vi.fn(),
	createMasOption: vi.fn(),
	updateMasOption: vi.fn(),
	deleteMasOption: vi.fn(),
}))

const SYSTEM_ID = "3bdbebd5-5fbd-4f63-a85a-6c587d0117f1"

const system = {
	syncSystemId: SYSTEM_ID.toUpperCase(),
	name: "BBVC_Sharepoint",
	description: "Employee Data in sharepoint BBVC",
	companyCode: "VC",
	type: "source" as const,
	platform: "sharepoint",
	schedule: "0 0/45 * * * ?",
	isActive: true,
}

const row = (overrides: Partial<MasOption>): MasOption => ({
	optionId: 1,
	systemId: SYSTEM_ID,
	optionName: "CONFIGEXCLUDESTATUS",
	optionValue: "Transferred",
	remark: null,
	isActive: true,
	createdBy: "SYSTEM",
	createdDt: "2026-11-20T08:00:00Z",
	updatedBy: null,
	updatedDt: null,
	deletedBy: null,
	deletedDt: null,
	auditEntityId: "00000000-0000-0000-0000-000000000001",
	...overrides,
})

const options: MasOption[] = [
	row({
		optionId: 7,
		optionValue: "Transferred,Delete",
		remark: "skip these",
		updatedBy: "admin@example.com",
		updatedDt: "2026-11-26T10:30:00Z",
	}),
	row({ optionId: 8, systemId: null, optionName: "CONFIGSKIPROLE", optionValue: "Managing Director", isActive: false }),
	row({ optionId: 5, systemId: "ALL", optionName: "CONFIGVALIDSYNCSYSTEM", optionValue: SYSTEM_ID }),
]

const page = (items: MasOption[], total = items.length): { status: string; result: MasOptionPage } => ({
	status: "Success",
	result: {
		items,
		total,
		page: 1,
		pageSize: 50,
		optionNames: ["CONFIGEXCLUDESTATUS", "CONFIGSKIPROLE", "CONFIGVALIDSYNCSYSTEM"],
		systemIds: [SYSTEM_ID, "ALL"],
	},
})

const ok = (option: MasOption) => ({ status: "Success", result: option })

const renderWithClient = (ui: ReactElement) => {
	const client = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } })
	return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>)
}

const lastQuery = () => vi.mocked(getMasOptions).mock.calls.at(-1)?.[0]

beforeEach(() => {
	vi.mocked(getMasOptions).mockReset().mockResolvedValue(page(options))
	vi.mocked(createMasOption).mockReset()
	vi.mocked(updateMasOption).mockReset()
	vi.mocked(deleteMasOption).mockReset()
})

describe("mas option helpers", () => {
	it("splits comma-separated values and drops blanks", () => {
		expect(splitOptionValues(" a, b ,,c ")).toEqual(["a", "b", "c"])
		expect(splitOptionValues(null)).toEqual([])
	})

	it("labels systems, global options and legacy values", () => {
		expect(optionSystemLabel(SYSTEM_ID, [system])).toBe("BBVC_Sharepoint [VC]")
		expect(optionSystemLabel(null, [system])).toBe("Global")
		expect(optionSystemLabel(" ", [system])).toBe("Global")
		expect(optionSystemLabel("ALL", [system])).toBe("ALL")
	})
})

describe("MasOptions", () => {
	it("renders options with system labels, value chips, state pills and paging", async () => {
		vi.mocked(getMasOptions).mockResolvedValue(page(options, 120))
		renderWithClient(<MasOptions systems={[system]} />)

		const first = (await screen.findByText("skip these")).closest("tr") as HTMLElement
		expect(within(first).getByText("BBVC_Sharepoint [VC]")).toBeInTheDocument()
		expect(within(first).getByText("CONFIGEXCLUDESTATUS")).toHaveClass("rl-chip")
		expect(within(first).getByText("Transferred")).toHaveClass("rl-chip")
		expect(within(first).getByText("Delete")).toHaveClass("rl-chip")
		expect(within(first).getByText("Active")).toHaveClass("rl-pill", "success")
		expect(within(first).getByText("admin@example.com")).toBeInTheDocument()

		const global = screen.getByText("Managing Director").closest("tr") as HTMLElement
		expect(within(global).getByText("Global")).toBeInTheDocument()
		expect(within(global).getByText("Inactive")).toHaveClass("rl-pill")

		expect(screen.getByRole("cell", { name: "ALL" })).toBeInTheDocument()
		expect(screen.getByText("Page 1 of 3 · 120 options")).toBeInTheDocument()
		expect(screen.getByRole("button", { name: /prev/i })).toBeDisabled()
	})

	it("sends the filters to the service and resets to page 1", async () => {
		vi.mocked(getMasOptions).mockResolvedValue(page(options, 120))
		renderWithClient(<MasOptions systems={[system]} />)
		await screen.findByText("skip these")
		expect(lastQuery()).toEqual({
			systemId: "",
			optionName: "",
			isActive: undefined,
			includeDeleted: false,
			page: 1,
			pageSize: 50,
		})

		fireEvent.click(screen.getByRole("button", { name: /next/i }))
		await waitFor(() => expect(lastQuery()?.page).toBe(2))

		fireEvent.change(screen.getByLabelText("Sync system"), { target: { value: "global" } })
		await waitFor(() => expect(lastQuery()).toMatchObject({ systemId: "global", page: 1 }))

		fireEvent.change(screen.getByLabelText("Filter by option name"), { target: { value: "skip" } })
		fireEvent.change(screen.getByLabelText("Filter by active state"), { target: { value: "inactive" } })
		fireEvent.click(screen.getByLabelText("Show deleted"))
		await waitFor(() =>
			expect(lastQuery()).toEqual({
				systemId: "global",
				optionName: "skip",
				isActive: false,
				includeDeleted: true,
				page: 1,
				pageSize: 50,
			})
		)

		fireEvent.click(screen.getByRole("button", { name: /clear/i }))
		await waitFor(() => expect(lastQuery()).toMatchObject({ systemId: "", optionName: "", includeDeleted: false }))
	})

	it("offers Global, legacy system ids and the sync systems in the filter", async () => {
		renderWithClient(<MasOptions systems={[system]} />)
		await screen.findByText("skip these")
		const select = screen.getByLabelText("Sync system")
		expect(within(select).getByRole("option", { name: "Global (no system)" })).toBeInTheDocument()
		expect(within(select).getByRole("option", { name: "ALL" })).toBeInTheDocument()
		expect(within(select).getByRole("option", { name: "BBVC_Sharepoint [VC] · source" })).toBeInTheDocument()
	})

	it("adds an option with an upper-cased name and a global system", async () => {
		vi.mocked(createMasOption).mockResolvedValue(ok(row({ optionId: 9 })))
		renderWithClient(<MasOptions systems={[system]} />)
		await screen.findByText("skip these")

		fireEvent.click(screen.getByRole("button", { name: /add option/i }))
		fireEvent.change(screen.getByLabelText("Option name"), { target: { value: " configskiprole " } })
		fireEvent.change(screen.getByLabelText("Option value"), { target: { value: "CEO" } })
		expect(screen.getByText("3/500")).toBeInTheDocument()
		expect(screen.getByLabelText("Option value")).toHaveAttribute("maxLength", "500")
		fireEvent.click(screen.getByRole("button", { name: /^add$/i }))

		await waitFor(() =>
			expect(createMasOption).toHaveBeenCalledWith({
				systemId: null,
				optionName: "CONFIGSKIPROLE",
				optionValue: "CEO",
				remark: null,
				isActive: true,
			})
		)
		await waitFor(() => expect(screen.queryByLabelText("Option name")).not.toBeInTheDocument())
	})

	it("validates required fields before calling the service", async () => {
		renderWithClient(<MasOptions systems={[system]} />)
		await screen.findByText("skip these")

		fireEvent.click(screen.getByRole("button", { name: /add option/i }))
		fireEvent.click(screen.getByRole("button", { name: /^add$/i }))

		expect(screen.getByText("Option name is required")).toBeInTheDocument()
		expect(screen.getByText("Value is required")).toBeInTheDocument()
		expect(createMasOption).not.toHaveBeenCalled()
	})

	it("shows the backend message when a save fails", async () => {
		const error = new AxiosError("Request failed", "ERR_BAD_REQUEST", undefined, undefined, {
			status: 409,
			data: { message: "An active option CONFIGSKIPROLE = 'CEO' already exists" },
		} as AxiosResponse)
		vi.mocked(createMasOption).mockRejectedValue(error)
		renderWithClient(<MasOptions systems={[system]} />)
		await screen.findByText("skip these")

		fireEvent.click(screen.getByRole("button", { name: /add option/i }))
		fireEvent.change(screen.getByLabelText("Option name"), { target: { value: "CONFIGSKIPROLE" } })
		fireEvent.change(screen.getByLabelText("Option value"), { target: { value: "CEO" } })
		fireEvent.click(screen.getByRole("button", { name: /^add$/i }))

		expect(await screen.findByRole("alert")).toHaveTextContent("An active option CONFIGSKIPROLE = 'CEO' already exists")
		expect(screen.getByLabelText("Option name")).toBeInTheDocument()
	})

	it("edits an option in place", async () => {
		vi.mocked(updateMasOption).mockResolvedValue(ok(options[0]))
		renderWithClient(<MasOptions systems={[system]} />)
		await screen.findByText("skip these")

		fireEvent.click(screen.getByRole("button", { name: "Edit CONFIGEXCLUDESTATUS Transferred,Delete" }))
		expect(screen.getByLabelText("Option sync system")).toHaveValue(SYSTEM_ID.toUpperCase())
		expect(screen.getByLabelText("Option value")).toHaveValue("Transferred,Delete")
		fireEvent.change(screen.getByLabelText("Option value"), { target: { value: "Transferred" } })
		fireEvent.click(screen.getByLabelText("Active"))
		fireEvent.click(screen.getByRole("button", { name: /save/i }))

		await waitFor(() =>
			expect(updateMasOption).toHaveBeenCalledWith(7, {
				systemId: SYSTEM_ID.toUpperCase(),
				optionName: "CONFIGEXCLUDESTATUS",
				optionValue: "Transferred",
				remark: "skip these",
				isActive: false,
			})
		)
	})

	it("keeps a legacy system id selectable when editing", async () => {
		renderWithClient(<MasOptions systems={[system]} />)
		await screen.findByText("skip these")

		fireEvent.click(screen.getByRole("button", { name: `Edit CONFIGVALIDSYNCSYSTEM ${SYSTEM_ID}` }))
		expect(screen.getByLabelText("Option sync system")).toHaveValue("ALL")
	})

	it("asks for confirmation before deleting", async () => {
		vi.mocked(deleteMasOption).mockResolvedValue(ok(options[1]))
		renderWithClient(<MasOptions systems={[system]} />)
		await screen.findByText("skip these")

		fireEvent.click(screen.getByRole("button", { name: "Delete CONFIGSKIPROLE Managing Director" }))
		expect(screen.getByText("Delete this option?")).toBeInTheDocument()
		expect(deleteMasOption).not.toHaveBeenCalled()

		fireEvent.click(screen.getByRole("button", { name: /^delete$/i }))
		await waitFor(() => expect(deleteMasOption).toHaveBeenCalledWith(8))
	})

	it("shows deleted rows without actions", async () => {
		vi.mocked(getMasOptions).mockResolvedValue(
			page([row({ optionId: 3, isActive: false, deletedBy: "admin@example.com", deletedDt: "2026-11-26T11:00:00Z" })])
		)
		renderWithClient(<MasOptions systems={[system]} />)

		expect(await screen.findByText("Deleted")).toHaveClass("rl-pill", "failed")
		expect(screen.getByText("admin@example.com")).toBeInTheDocument()
		expect(screen.queryByRole("button", { name: /edit/i })).not.toBeInTheDocument()
	})

	it("hides every write action for a viewer", async () => {
		renderWithClient(<MasOptions systems={[system]} readOnly />)
		await screen.findByText("skip these")

		expect(screen.queryByRole("button", { name: /add option/i })).not.toBeInTheDocument()
		expect(screen.queryByRole("button", { name: /edit/i })).not.toBeInTheDocument()
		expect(screen.queryByRole("button", { name: /delete/i })).not.toBeInTheDocument()
		expect(screen.queryByRole("columnheader", { name: "Actions" })).not.toBeInTheDocument()
	})

	it("shows the empty and error states", async () => {
		vi.mocked(getMasOptions).mockResolvedValue(page([]))
		const { unmount } = renderWithClient(<MasOptions systems={[system]} />)
		expect(await screen.findByText("No options yet.")).toBeInTheDocument()
		unmount()

		vi.mocked(getMasOptions).mockRejectedValue(new Error("boom"))
		renderWithClient(<MasOptions systems={[system]} />)
		expect(await screen.findByRole("alert")).toHaveTextContent("Failed to load options: boom")
	})
})
