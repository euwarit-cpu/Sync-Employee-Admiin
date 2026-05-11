import clsx from "clsx"
import type { ReactNode } from "react"
import { Button } from "@/features/ui/Button"
import { Checkbox } from "@/features/ui/Checkbox"
import type { VcTableColumn, VcTableRowProps } from "./table.types"

const getDefaultCellValue = <T,>(column: VcTableColumn<T>, record: T): ReactNode => {
	if (column.dataIndex) {
		return record[column.dataIndex] as ReactNode
	}

	return null
}

function VcTableRow<T>(props: VcTableRowProps<T>) {
	const {
		record,
		rowIndex,
		rowKeyValue,
		columns,
		actions,
		bordered = false,
		hoverable = true,
		selected = false,
		editing = false,
		selectable = false,
		disableSelect = false,
		onSelectRow,
		onRowClick,
		getRowClassName,
	} = props

	const rowClassName = getRowClassName?.({
		record,
		rowIndex,
		rowKey: rowKeyValue,
		selected,
		hovered: false,
		editing,
	})

	return (
		<tr
			className={clsx(
				"vc-table__row",
				hoverable && "vc-table__row--hoverable",
				selected && "vc-table__row--selected",
				editing && "vc-table__row--editing",
				bordered && "vc-table__row--bordered",
				rowClassName
			)}
			onClick={() => onRowClick?.(record, rowIndex)}
		>
			{selectable ? (
				<td
					className={clsx(
						"vc-table__cell",
						"vc-table__cell--checkbox",
						"vc-table__cell--center",
						bordered && "vc-table__cell--bordered"
					)}
					onClick={(event) => event.stopPropagation()}
				>
					<div className="vc-table__checkbox-wrap">
						<Checkbox
							size="md"
							checked={selected}
							disabled={disableSelect}
							onCheckedChange={(checked) => onSelectRow?.(checked)}
							aria-label={`Select row ${rowIndex + 1}`}
						/>
					</div>
				</td>
			) : null}

			{columns.map((column) => {
				const isEditingCell = editing && column.isEditable

				const content = isEditingCell
					? (column.renderEdit?.(record, rowIndex) ??
						column.render?.(record, rowIndex) ??
						getDefaultCellValue(column, record))
					: (column.render?.(record, rowIndex) ?? getDefaultCellValue(column, record))

				return (
					<td
						key={column.key}
						className={clsx(
							"vc-table__cell",
							`vc-table__cell--${column.align ?? "left"}`,
							column.cellType && `vc-table__cell--${column.cellType}`,
							isEditingCell && "vc-table__cell--editing",
							bordered && "vc-table__cell--bordered",
							column.className
						)}
					>
						<div className="vc-table__cell-content">{content}</div>
					</td>
				)
			})}

			{actions?.length ? (
				<td
					className={clsx(
						"vc-table__cell",
						"vc-table__cell--actions",
						"vc-table__cell--center",
						bordered && "vc-table__cell--bordered"
					)}
					onClick={(event) => event.stopPropagation()}
				>
					<div className="vc-table__actions">
						{actions.map((action) => (
							<Button
								key={action.key}
								htmlType="button"
								variant="tertiary"
								size="xs"
								className={clsx("vc-table__action-button", action.danger && "vc-table__action-button--danger")}
								disabled={action.disabled}
								aria-label={action.label ?? action.key}
								title={action.label ?? action.key}
								onClick={(event) => action.onClick(record, rowIndex, event)}
							>
								{action.icon}
							</Button>
						))}
					</div>
				</td>
			) : null}
		</tr>
	)
}

export { VcTableRow }
