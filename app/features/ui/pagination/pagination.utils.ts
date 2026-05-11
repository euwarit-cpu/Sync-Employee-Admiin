import type { VcPaginationPageItem } from "./pagination.types"

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

const toPositiveInteger = (value: number, fallback: number) => {
	if (!Number.isFinite(value)) return fallback

	return Math.max(1, Math.floor(value))
}

export const getPageCount = (total: number, pageSize: number) => {
	const normalizedTotal = Math.max(0, Math.floor(total))
	const normalizedPageSize = toPositiveInteger(pageSize, 10)

	return Math.max(1, Math.ceil(normalizedTotal / normalizedPageSize))
}

export const getPaginationRange = (
	currentPage: number,
	totalPages: number,
	maxVisiblePages = 5
): VcPaginationPageItem[] => {
	const normalizedTotalPages = toPositiveInteger(totalPages, 1)
	const visiblePages = Math.max(3, Math.floor(maxVisiblePages))
	const activePage = clamp(toPositiveInteger(currentPage, 1), 1, normalizedTotalPages)

	if (normalizedTotalPages <= visiblePages) {
		return Array.from({ length: normalizedTotalPages }, (_, index) => ({
			type: "page",
			value: index + 1,
		}))
	}

	const pages = new Set<number>([1, normalizedTotalPages])

	if (activePage <= 3) {
		const leadingCount = Math.max(2, visiblePages - 2)

		for (let page = 2; page <= leadingCount; page += 1) {
			pages.add(page)
		}
	} else if (activePage >= normalizedTotalPages - 2) {
		const trailingStart = Math.min(normalizedTotalPages - 1, normalizedTotalPages - visiblePages + 3)

		for (let page = trailingStart; page < normalizedTotalPages; page += 1) {
			pages.add(page)
		}
	} else {
		pages.add(activePage - 1)
		pages.add(activePage)
		pages.add(activePage + 1)
	}

	const sortedPages = Array.from(pages).sort((a, b) => a - b)
	const range: VcPaginationPageItem[] = []

	sortedPages.forEach((page, index) => {
		const previousPage = sortedPages[index - 1]

		if (previousPage && page - previousPage > 1) {
			range.push({
				type: "ellipsis",
				key: `ellipsis-${previousPage}-${page}`,
			})
		}

		range.push({
			type: "page",
			value: page,
		})
	})

	return range
}

export const getPaginationBounds = (total: number, pageSize: number, currentPage: number) => {
	const normalizedTotal = Math.max(0, Math.floor(total))

	if (normalizedTotal === 0) {
		return { start: 0, end: 0 }
	}

	const totalPages = getPageCount(normalizedTotal, pageSize)
	const activePage = clamp(toPositiveInteger(currentPage, 1), 1, totalPages)
	const normalizedPageSize = toPositiveInteger(pageSize, 10)
	const start = (activePage - 1) * normalizedPageSize + 1
	const end = Math.min(activePage * normalizedPageSize, normalizedTotal)

	return { start, end }
}

export const normalizePage = (page: number, totalPages: number) => clamp(toPositiveInteger(page, 1), 1, totalPages)
