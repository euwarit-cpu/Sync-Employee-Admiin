import type { ReactNode } from "react"
import { useMemo } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { resolveAppBreadcrumbs } from "@/breadcrumbs"
import { Breadcrumb } from "./breadcrumb"
import type { BreadcrumbItem, RouteBreadcrumbProps } from "./breadcrumb.types"

function HomeIcon() {
	return (
		<svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
			<path
				d="M4 10.5L12 4L20 10.5"
				stroke="currentColor"
				strokeWidth="1.8"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M6.5 9.5V19H17.5V9.5"
				stroke="currentColor"
				strokeWidth="1.8"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	)
}

function buildHomeItem(homeLabel: ReactNode, homeTo: string): BreadcrumbItem {
	return {
		key: "home",
		label: homeLabel,
		to: homeTo,
		canJump: true,
		hidden: false,
		icon: <HomeIcon />,
	}
}

export function RouteBreadcrumb({
	maxVisible = 5,
	className = "",
	includeHome = true,
	homeLabel = "Home",
	homeTo = "/",
}: RouteBreadcrumbProps) {
	const navigate = useNavigate()
	const location = useLocation()

	const items = useMemo((): BreadcrumbItem[] => {
		const routeItems: BreadcrumbItem[] = resolveAppBreadcrumbs(location.pathname).map(
			(item): BreadcrumbItem => ({
				key: item.key,
				label: item.label,
				canJump: item.canJump ?? true,
				hidden: false,
				...(item.to !== undefined ? { to: item.to } : {}),
			})
		)

		const normalizedItems: BreadcrumbItem[] = includeHome
			? [buildHomeItem(homeLabel, homeTo), ...routeItems]
			: routeItems

		return normalizedItems.map(
			(item, index, arr): BreadcrumbItem => ({
				...item,
				isCurrent: index === arr.length - 1,
			})
		)
	}, [location.pathname, includeHome, homeLabel, homeTo])

	return (
		<Breadcrumb
			items={items}
			maxVisible={maxVisible}
			className={className}
			onNavigate={(item) => {
				if (!item.to || item.canJump === false || item.isCurrent) {
					return
				}

				navigate(item.to)
			}}
		/>
	)
}
