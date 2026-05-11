import type { ReactNode } from "react"

export type BreadcrumbItem = {
	key: string
	label: ReactNode
	to?: string
	canJump?: boolean
	isCurrent?: boolean
	icon?: ReactNode
	hidden?: boolean
}

export type BreadcrumbProps = {
	items: BreadcrumbItem[]
	maxVisible?: number
	className?: string
	onNavigate?: (item: BreadcrumbItem) => void
}

export type RouteBreadcrumbProps = Omit<BreadcrumbProps, "items" | "onNavigate"> & {
	includeHome?: boolean
	homeLabel?: ReactNode
	homeTo?: string
}
