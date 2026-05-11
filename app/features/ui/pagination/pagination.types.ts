export type VcPaginationPageItem =
	| {
			type: "page"
			value: number
	  }
	| {
			type: "ellipsis"
			key: string
	  }

export type VcPaginationProps = {
	total: number
	currentPage: number
	pageSize: number
	onPageChange: (page: number) => void
	onPageSizeChange?: (pageSize: number) => void
	pageSizeOptions?: number[]
	maxVisiblePages?: number
	className?: string
	disabled?: boolean
	showPageSize?: boolean
	showTotal?: boolean
	pageSizeLabel?: string
	totalLabel?: (start: number, end: number, total: number) => string
}
