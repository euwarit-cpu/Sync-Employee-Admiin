import clsx from "clsx"
import type { VcTableHeaderCellProps } from "./table.types"

const getSortIcon = (sortDirection?: "asc" | "desc" | null) => {
	if (sortDirection === "asc") {
		return (
			<span className="vc-table__sort-icon" aria-hidden="true">
				↑
			</span>
		)
	}

	if (sortDirection === "desc") {
		return (
			<span className="vc-table__sort-icon" aria-hidden="true">
				↓
			</span>
		)
	}

	return (
		<span className="vc-table__sort-icon vc-table__sort-icon--idle" aria-hidden="true">
			↕
		</span>
	)
}

function VcTableHeaderCell(props: VcTableHeaderCellProps) {
	const {
		title,
		align = "left",
		sortable = false,
		sortDirection = null,
		headerHoverable = true,
		className,
		onClick,
	} = props

	const isInteractive = sortable || Boolean(onClick)

	return (
		<th
			className={clsx(
				"vc-table__head-cell",
				`vc-table__head-cell--${align}`,
				headerHoverable && "vc-table__head-cell--hoverable",
				sortable && "vc-table__head-cell--sortable",
				sortDirection === "asc" && "vc-table__head-cell--sorted-asc",
				sortDirection === "desc" && "vc-table__head-cell--sorted-desc",
				isInteractive && "vc-table__head-cell--interactive",
				className
			)}
			onClick={onClick}
			scope="col"
		>
			<div className="vc-table__head-cell-content">
				<span className="vc-table__head-cell-text">{title}</span>
				{sortable ? getSortIcon(sortDirection) : null}
			</div>
		</th>
	)
}

export { VcTableHeaderCell }
