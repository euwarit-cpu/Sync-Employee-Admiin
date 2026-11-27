import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import type { SyncSystemConfig } from "../interfaces"
import ApiRunFilters, { applyApiRunFilters, emptyApiRunFilters } from "./api-run-filters"

const base: SyncSystemConfig = {
	syncSystemId: "1",
	name: "BBVC_Sharepoint",
	description: "Employee Data in sharepoint BBVC",
	companyCode: "VC",
	type: "source",
	platform: "sharepoint",
	schedule: "0 0/45 * * * ?",
	isActive: true,
}
const configs: SyncSystemConfig[] = [
	base,
	{ ...base, syncSystemId: "2", name: "Propilot", companyCode: "BD", type: "target", platform: "postgres" },
]

describe("applyApiRunFilters", () => {
	it("returns everything with empty filters", () => {
		expect(applyApiRunFilters(configs, emptyApiRunFilters)).toHaveLength(2)
	})

	it("filters by type, platform and company", () => {
		expect(applyApiRunFilters(configs, { ...emptyApiRunFilters, type: "target" }).map((c) => c.name)).toEqual([
			"Propilot",
		])
		expect(applyApiRunFilters(configs, { ...emptyApiRunFilters, platform: "sharepoint" })).toHaveLength(1)
		expect(applyApiRunFilters(configs, { ...emptyApiRunFilters, companyCode: "BD" })).toHaveLength(1)
	})

	it("searches name and description case-insensitively", () => {
		expect(applyApiRunFilters(configs, { ...emptyApiRunFilters, search: "PROPI" })).toHaveLength(1)
		expect(applyApiRunFilters(configs, { ...emptyApiRunFilters, search: "employee data" })).toHaveLength(2)
	})
})

describe("ApiRunFilters", () => {
	it("lists platform options from data and shows the count", () => {
		render(<ApiRunFilters configs={configs} value={emptyApiRunFilters} onChange={vi.fn()} shown={2} />)
		expect(screen.getByRole("option", { name: "postgres" })).toBeInTheDocument()
		expect(screen.getByText("2 of 2")).toBeInTheDocument()
	})

	it("clears all filters", () => {
		const onChange = vi.fn()
		render(
			<ApiRunFilters
				configs={configs}
				value={{ ...emptyApiRunFilters, type: "source" }}
				onChange={onChange}
				shown={1}
			/>
		)
		fireEvent.click(screen.getByRole("button", { name: /clear/i }))
		expect(onChange).toHaveBeenCalledWith(emptyApiRunFilters)
	})
})
