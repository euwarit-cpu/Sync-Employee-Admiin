import clsx from "clsx"
import { useMemo } from "react"
import { Checkbox } from "@/features/ui/Checkbox"
import type { VcTableProps } from "./table.types"
import { VcTableEmpty } from "./table-empty"
import { VcTableHeaderCell } from "./table-header-cell"
import { VcTableRow } from "./table-row"

const getRowKeyValue = <T,>(record: T, rowIndex: number, rowKey: VcTableProps<T>["rowKey"]): string => {
	if (typeof rowKey === "function") {
		return rowKey(record, rowIndex)
	}

	return String(record[rowKey])
}

function Table<T>(props: VcTableProps<T>) {
	const {
		columns,
		dataSource,
		rowKey,
		className,
		bordered = false,
		hoverable = true,
		emptyText,
		emptyIcon,
		selectable = false,
		selectedRowKeys = [],
		onSelectedRowKeysChange,
		disableSelectRow,
		actions,
		actionsColumnTitle = "",
		editingRowKeys = [],
		onRowClick,
		getRowClassName,
	} = props

	const normalizedRows = useMemo(
		() =>
			dataSource.map((record, rowIndex) => ({
				record,
				rowIndex,
				key: getRowKeyValue(record, rowIndex, rowKey),
				disabled: disableSelectRow?.(record, rowIndex) ?? false,
			})),
		[dataSource, disableSelectRow, rowKey]
	)

	const selectableRows = normalizedRows.filter((row) => !row.disabled)
	const selectableKeys = selectableRows.map((row) => row.key)
	const selectedSet = new Set(selectedRowKeys)
	const editingSet = new Set(editingRowKeys)

	const allSelected = selectableKeys.length > 0 && selectableKeys.every((key) => selectedSet.has(key))

	const someSelected = selectableKeys.some((key) => selectedSet.has(key)) && !allSelected

	const handleToggleAll = (checked: boolean) => {
		if (!onSelectedRowKeysChange) return

		if (checked) {
			onSelectedRowKeysChange(selectableKeys)
			return
		}

		onSelectedRowKeysChange([])
	}

	const handleToggleRow = (key: string, checked: boolean) => {
		if (!onSelectedRowKeysChange) return

		if (checked) {
			onSelectedRowKeysChange(Array.from(new Set([...selectedRowKeys, key])))
			return
		}

		onSelectedRowKeysChange(selectedRowKeys.filter((item) => item !== key))
	}

	const colSpan = columns.length + (selectable ? 1 : 0) + (actions?.length ? 1 : 0)

	return (
		<div
			className={clsx(
				"vc-table",
				bordered ? "vc-table--bordered" : "vc-table--plain",
				hoverable && "vc-table--hoverable",
				dataSource.length === 0 && "vc-table--empty",
				className
			)}
		>
			<div className="vc-table__wrapper">
				<table className="vc-table__table">
					<colgroup>
						{selectable ? <col className="vc-table__col vc-table__col--checkbox" /> : null}
						{columns.map((column) => (
							<col
								key={column.key}
								className="vc-table__col"
								style={column.width ? { width: column.width } : undefined}
							/>
						))}
						{actions?.length ? <col className="vc-table__col vc-table__col--actions" /> : null}
					</colgroup>

					<thead className="vc-table__head">
						<tr className="vc-table__head-row">
							{selectable ? (
								<th
									className="vc-table__head-cell vc-table__head-cell--checkbox vc-table__head-cell--center"
									scope="col"
								>
									<div className="vc-table__checkbox-wrap">
										<Checkbox
											size="md"
											checked={allSelected}
											indeterminate={someSelected}
											onCheckedChange={handleToggleAll}
											aria-label="Select all rows"
										/>
									</div>
								</th>
							) : null}

							{columns.map((column) => (
								<VcTableHeaderCell
									key={column.key}
									title={column.title}
									align={column.align}
									sortable={column.sortable}
									sortDirection={column.sortDirection}
									headerHoverable={column.headerHoverable}
									className={column.headerClassName}
									onClick={column.onHeaderClick}
								/>
							))}

							{actions?.length ? (
								<th
									className="vc-table__head-cell vc-table__head-cell--actions vc-table__head-cell--center"
									scope="col"
								>
									<div className="vc-table__head-cell-content">
										<span className="vc-table__head-cell-text">{actionsColumnTitle}</span>
									</div>
								</th>
							) : null}
						</tr>
					</thead>

					<tbody className="vc-table__body">
						{normalizedRows.length === 0 ? (
							<VcTableEmpty colSpan={colSpan} text={emptyText} icon={emptyIcon} />
						) : (
							normalizedRows.map((row) => (
								<VcTableRow
									key={row.key}
									record={row.record}
									rowIndex={row.rowIndex}
									rowKeyValue={row.key}
									columns={columns}
									actions={actions}
									bordered={bordered}
									hoverable={hoverable}
									selected={selectedSet.has(row.key)}
									editing={editingSet.has(row.key)}
									selectable={selectable}
									disableSelect={row.disabled}
									onSelectRow={(checked) => handleToggleRow(row.key, checked)}
									onRowClick={onRowClick}
									getRowClassName={getRowClassName}
								/>
							))
						)}
					</tbody>
				</table>
			</div>
		</div>
	)
}

export { Table }
