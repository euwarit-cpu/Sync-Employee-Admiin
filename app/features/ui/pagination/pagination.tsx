import clsx from "clsx"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useId, useMemo } from "react"
import type { VcPaginationProps } from "./pagination.types"
import { getPageCount, getPaginationBounds, getPaginationRange, normalizePage } from "./pagination.utils"

const defaultPageSizeOptions = [10, 50, 100]

function Pagination(props: VcPaginationProps) {
	const {
		total,
		currentPage,
		pageSize,
		onPageChange,
		onPageSizeChange,
		pageSizeOptions = defaultPageSizeOptions,
		maxVisiblePages = 5,
		className,
		disabled = false,
		showPageSize = false,
		showTotal = false,
		pageSizeLabel = "Rows per page",
		totalLabel = (start, end, itemTotal) => `${start}-${end} of ${itemTotal}`,
	} = props

	const pageSizeSelectId = useId()
	const totalPages = getPageCount(total, pageSize)
	const activePage = normalizePage(currentPage, totalPages)
	const pageItems = useMemo(
		() => getPaginationRange(activePage, totalPages, maxVisiblePages),
		[activePage, totalPages, maxVisiblePages]
	)
	const bounds = getPaginationBounds(total, pageSize, activePage)
	const normalizedPageSizeOptions = Array.from(new Set([...pageSizeOptions, pageSize])).filter(
		(option) => Number.isFinite(option) && option > 0
	)

	const goToPage = (page: number) => {
		if (disabled) return

		const nextPage = normalizePage(page, totalPages)

		if (nextPage !== activePage) {
			onPageChange(nextPage)
		}
	}

	const handlePageSizeChange = (nextPageSize: number) => {
		if (disabled || !onPageSizeChange) return

		onPageSizeChange(nextPageSize)
	}

	return (
		<nav className={clsx("vc-pagination", disabled && "vc-pagination--disabled", className)} aria-label="Pagination">
			<div className="vc-pagination__pages">
				<button
					type="button"
					className="vc-pagination__button vc-pagination__button--icon"
					disabled={disabled || activePage === 1}
					onClick={() => goToPage(activePage - 1)}
					aria-label="Previous page"
				>
					<ChevronLeft className="vc-pagination__icon" aria-hidden="true" />
				</button>

				{pageItems.map((item) => {
					if (item.type === "ellipsis") {
						return (
							<span key={item.key} className="vc-pagination__ellipsis" aria-hidden="true">
								...
							</span>
						)
					}

					const selected = item.value === activePage

					return (
						<button
							key={item.value}
							type="button"
							className={clsx("vc-pagination__button", selected && "vc-pagination__button--active")}
							disabled={disabled}
							onClick={() => goToPage(item.value)}
							aria-current={selected ? "page" : undefined}
							aria-label={`Page ${item.value}`}
						>
							{item.value}
						</button>
					)
				})}

				<button
					type="button"
					className="vc-pagination__button vc-pagination__button--icon"
					disabled={disabled || activePage === totalPages}
					onClick={() => goToPage(activePage + 1)}
					aria-label="Next page"
				>
					<ChevronRight className="vc-pagination__icon" aria-hidden="true" />
				</button>
			</div>

			{showPageSize || showTotal ? (
				<div className="vc-pagination__meta">
					{showPageSize ? (
						<label className="vc-pagination__page-size" htmlFor={pageSizeSelectId}>
							<span className="vc-pagination__label">{pageSizeLabel} :</span>
							<select
								id={pageSizeSelectId}
								className="vc-pagination__select"
								value={pageSize}
								disabled={disabled || !onPageSizeChange}
								onChange={(event) => handlePageSizeChange(Number(event.target.value))}
							>
								{normalizedPageSizeOptions.map((option) => (
									<option key={option} value={option}>
										{option}
									</option>
								))}
							</select>
						</label>
					) : null}

					{showTotal ? (
						<span className="vc-pagination__total">{totalLabel(bounds.start, bounds.end, Math.max(0, total))}</span>
					) : null}
				</div>
			) : null}
		</nav>
	)
}

export { Pagination }
