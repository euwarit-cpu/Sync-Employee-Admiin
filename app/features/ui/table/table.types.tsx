import type { MouseEvent, ReactNode } from "react"

export type VcTableAlign = "left" | "center" | "right"
export type VcTableSortDirection = "asc" | "desc" | null
export type VcTableCellType = "text" | "tag" | "dropdown" | "editable" | "actions" | "checkbox"

export type VcTableColumn<T> = {
	key: string
	title: ReactNode
	dataIndex?: keyof T
	width?: string | number
	align?: VcTableAlign
	sortable?: boolean
	sortDirection?: VcTableSortDirection
	headerHoverable?: boolean
	cellType?: VcTableCellType
	className?: string
	headerClassName?: string

	render?: (record: T, rowIndex: number) => ReactNode

	isEditable?: boolean
	renderEdit?: (record: T, rowIndex: number) => ReactNode

	onHeaderClick?: () => void
}

export type VcTableAction<T> = {
	key: string
	icon: ReactNode
	label?: string
	danger?: boolean
	disabled?: boolean
	onClick: (record: T, rowIndex: number, event: MouseEvent<HTMLButtonElement>) => void
}

export type VcTableRowKey<T> = keyof T | ((record: T, rowIndex: number) => string)

export type VcTableRowState<T> = {
	record: T
	rowIndex: number
	rowKey: string
	selected: boolean
	hovered: boolean
	editing: boolean
}

export type VcTableProps<T> = {
	columns: VcTableColumn<T>[]
	dataSource: T[]
	rowKey: VcTableRowKey<T>

	className?: string
	bordered?: boolean
	hoverable?: boolean
	emptyText?: ReactNode
	emptyIcon?: ReactNode

	selectable?: boolean
	selectedRowKeys?: string[]
	onSelectedRowKeysChange?: (keys: string[]) => void
	disableSelectRow?: (record: T, rowIndex: number) => boolean

	actions?: VcTableAction<T>[]
	actionsColumnTitle?: ReactNode

	editingRowKeys?: string[]
	onEditingRowKeysChange?: (keys: string[]) => void

	onRowClick?: (record: T, rowIndex: number) => void
	getRowClassName?: (state: VcTableRowState<T>) => string | undefined
}

export type VcTableHeaderCellProps = {
	title: ReactNode
	align?: VcTableAlign
	sortable?: boolean
	sortDirection?: VcTableSortDirection
	headerHoverable?: boolean
	className?: string
	onClick?: () => void
}

export type VcTableEmptyProps = {
	colSpan: number
	text?: ReactNode
	icon?: ReactNode
}

export type VcTableRowProps<T> = {
	record: T
	rowIndex: number
	rowKeyValue: string
	columns: VcTableColumn<T>[]
	actions?: VcTableAction<T>[]
	bordered?: boolean
	hoverable?: boolean
	selected?: boolean
	editing?: boolean
	selectable?: boolean
	disableSelect?: boolean
	onSelectRow?: (checked: boolean) => void
	onRowClick?: (record: T, rowIndex: number) => void
	getRowClassName?: (state: VcTableRowState<T>) => string | undefined
}
