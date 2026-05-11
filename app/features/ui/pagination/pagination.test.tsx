import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import "@testing-library/jest-dom"
import { describe, expect, it, vi } from "vitest"
import { Pagination } from "./pagination"
import { getPaginationRange } from "./pagination.utils"

describe("Pagination", () => {
	it("renders leading pages and an ellipsis when current page is at the start", () => {
		expect(getPaginationRange(1, 10, 5)).toEqual([
			{ type: "page", value: 1 },
			{ type: "page", value: 2 },
			{ type: "page", value: 3 },
			{ type: "ellipsis", key: "ellipsis-3-10" },
			{ type: "page", value: 10 },
		])
	})

	it("renders surrounding pages and both ellipses when current page is in the middle", () => {
		expect(getPaginationRange(7, 10, 5)).toEqual([
			{ type: "page", value: 1 },
			{ type: "ellipsis", key: "ellipsis-1-6" },
			{ type: "page", value: 6 },
			{ type: "page", value: 7 },
			{ type: "page", value: 8 },
			{ type: "ellipsis", key: "ellipsis-8-10" },
			{ type: "page", value: 10 },
		])
	})

	it("calls onPageChange when a page is selected", async () => {
		const user = userEvent.setup()
		const onPageChange = vi.fn()

		render(<Pagination total={100} currentPage={1} pageSize={10} onPageChange={onPageChange} />)

		await user.click(screen.getByRole("button", { name: "Page 2" }))

		expect(onPageChange).toHaveBeenCalledWith(2)
	})

	it("shows rows per page options and total range", async () => {
		const user = userEvent.setup()
		const onPageSizeChange = vi.fn()

		render(
			<Pagination
				total={90}
				currentPage={1}
				pageSize={10}
				onPageChange={vi.fn()}
				onPageSizeChange={onPageSizeChange}
				pageSizeOptions={[10, 20, 30, 40]}
				showPageSize
				showTotal
			/>
		)

		expect(screen.getByText("1-10 of 90")).toBeInTheDocument()

		await user.selectOptions(screen.getByLabelText(/Rows per page/i), "30")

		expect(onPageSizeChange).toHaveBeenCalledWith(30)
	})
})
