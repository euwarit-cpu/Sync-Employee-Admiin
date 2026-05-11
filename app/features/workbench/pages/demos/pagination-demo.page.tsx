import { useMemo, useState } from "react"
import { Pagination } from "@/features/ui/pagination"

const totals = [30, 50, 90, 100]

export default function PaginationDemoPage() {
	const [currentPage, setCurrentPage] = useState(1)
	const [pageSize, setPageSize] = useState(10)
	const [compactPage, setCompactPage] = useState(7)

	const total = 100
	const previewRows = useMemo(() => Array.from({ length: pageSize }, (_, index) => index + 1), [pageSize])

	return (
		<div className="vc-pagination-demo">
			<section className="vc-pagination-demo__section">
				<h2 className="vc-pagination-demo__title">Pagination</h2>
				<div className="vc-pagination-demo__panel">
					{totals.map((itemTotal) => (
						<Pagination
							key={itemTotal}
							total={itemTotal}
							currentPage={itemTotal === 100 ? compactPage : 1}
							pageSize={10}
							onPageChange={itemTotal === 100 ? setCompactPage : () => undefined}
							maxVisiblePages={5}
						/>
					))}
				</div>
			</section>

			<section className="vc-pagination-demo__section">
				<h3 className="vc-pagination-demo__subtitle">Rows per page</h3>
				<div className="vc-pagination-demo__panel">
					<div className="vc-pagination-demo__rows">
						{previewRows.map((row) => (
							<span key={row} className="vc-pagination-demo__row">
								{row}
							</span>
						))}
					</div>
					<Pagination
						total={total}
						currentPage={currentPage}
						pageSize={pageSize}
						onPageChange={setCurrentPage}
						onPageSizeChange={(nextPageSize) => {
							setPageSize(nextPageSize)
							setCurrentPage(1)
						}}
						pageSizeOptions={[10, 20, 30, 40]}
						maxVisiblePages={5}
						showPageSize
						showTotal
					/>
				</div>
			</section>
		</div>
	)
}
