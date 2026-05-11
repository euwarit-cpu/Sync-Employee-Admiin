import { useEffect, useMemo, useRef, useState } from "react"
import type { BreadcrumbItem, BreadcrumbProps } from "./breadcrumb.types"

type VisibleNode = { type: "item"; item: BreadcrumbItem } | { type: "ellipsis"; hiddenItems: BreadcrumbItem[] }

const DEFAULT_MAX_VISIBLE = 5

function buildVisibleNodes(items: BreadcrumbItem[], maxVisible: number): VisibleNode[] {
	const normalized = items.filter((item) => !item.hidden)

	if (normalized.length <= maxVisible) {
		return normalized.map((item) => ({
			type: "item" as const,
			item,
		}))
	}

	const startItems = normalized.slice(0, 2)
	const endItems = normalized.slice(-1)
	const hiddenItems = normalized.slice(2, -1)

	return [
		...startItems.map((item) => ({
			type: "item" as const,
			item,
		})),
		{
			type: "ellipsis" as const,
			hiddenItems,
		},
		...endItems.map((item) => ({
			type: "item" as const,
			item,
		})),
	]
}

export function Breadcrumb({ items, maxVisible = DEFAULT_MAX_VISIBLE, className = "", onNavigate }: BreadcrumbProps) {
	const [open, setOpen] = useState(false)
	const ellipsisRef = useRef<HTMLLIElement | null>(null)

	const visibleNodes = useMemo(() => buildVisibleNodes(items, maxVisible), [items, maxVisible])

	useEffect(() => {
		if (!open) return

		const handleClickOutside = (event: MouseEvent) => {
			if (ellipsisRef.current && !ellipsisRef.current.contains(event.target as Node)) {
				setOpen(false)
			}
		}

		const handleEscape = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setOpen(false)
			}
		}

		document.addEventListener("mousedown", handleClickOutside)
		document.addEventListener("keydown", handleEscape)

		return () => {
			document.removeEventListener("mousedown", handleClickOutside)
			document.removeEventListener("keydown", handleEscape)
		}
	}, [open])

	const renderItem = (item: BreadcrumbItem, isLast: boolean) => {
		const disabled = item.canJump === false || item.isCurrent || isLast || !item.to

		return (
			<>
				{disabled ? (
					<span
						className={`vc-breadcrumb__text ${item.isCurrent || isLast ? "is-current" : "is-disabled"}`}
						aria-current={item.isCurrent || isLast ? "page" : undefined}
					>
						{item.icon ? <span className="vc-breadcrumb__icon">{item.icon}</span> : null}
						<span className="vc-breadcrumb__label">{item.label}</span>
					</span>
				) : (
					<button type="button" className="vc-breadcrumb__link" onClick={() => onNavigate?.(item)}>
						{item.icon ? <span className="vc-breadcrumb__icon">{item.icon}</span> : null}
						<span className="vc-breadcrumb__label">{item.label}</span>
					</button>
				)}
			</>
		)
	}

	return (
		<nav className={`vc-breadcrumb ${className}`.trim()} aria-label="Breadcrumb">
			<ol className="vc-breadcrumb__list">
				{visibleNodes.map((node, index) => {
					const isLast = index === visibleNodes.length - 1

					if (node.type === "ellipsis") {
						return (
							<li
								key="breadcrumb-ellipsis"
								ref={ellipsisRef}
								className="vc-breadcrumb__item vc-breadcrumb__item--ellipsis"
							>
								<div className="vc-breadcrumb__ellipsis-wrap">
									<button
										type="button"
										className="vc-breadcrumb__ellipsis"
										aria-haspopup="dialog"
										aria-expanded={open}
										onClick={() => setOpen((prev) => !prev)}
									>
										...
									</button>

									{open ? (
										<div className="vc-breadcrumb__menu" role="menu">
											{node.hiddenItems.map((item) => {
												const disabled = item.canJump === false || !item.to

												if (disabled) {
													return (
														<button
															key={item.key}
															type="button"
															className="vc-breadcrumb__menu-item is-disabled"
															role="menuitem"
															tabIndex={-1}
															aria-disabled="true"
															onClick={(event) => {
																event.preventDefault()
															}}
														>
															{item.label}
														</button>
													)
												}

												return (
													<button
														key={item.key}
														type="button"
														className="vc-breadcrumb__menu-item"
														role="menuitem"
														onClick={() => {
															setOpen(false)
															onNavigate?.(item)
														}}
													>
														{item.label}
													</button>
												)
											})}
										</div>
									) : null}
								</div>

								{!isLast ? <span className="vc-breadcrumb__separator">/</span> : null}
							</li>
						)
					}

					return (
						<li key={node.item.key} className="vc-breadcrumb__item">
							{renderItem(node.item, isLast)}
							{!isLast ? <span className="vc-breadcrumb__separator">/</span> : null}
						</li>
					)
				})}
			</ol>
		</nav>
	)
}
