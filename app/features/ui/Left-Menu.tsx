import React, { type ReactNode, useMemo, useState } from "react"

type LeftMenuTheme = "light" | "dark"

type BaseLeftMenuItem = {
	id: string
	icon?: ReactNode
	label: string
	disabled?: boolean
	visible?: boolean
	active?: boolean
	className?: string
	testId?: string
}

export type LeftMenuLinkItem = BaseLeftMenuItem & {
	type: "link"
	href?: string
	target?: "_self" | "_blank" | "_parent" | "_top"
	onClick?: () => void
}

export type LeftMenuActionItem = BaseLeftMenuItem & {
	type: "action"
	onClick?: () => void
}

export type LeftMenuGroupChildItem =
	| (BaseLeftMenuItem & {
			type: "link"
			href?: string
			target?: "_self" | "_blank" | "_parent" | "_top"
			onClick?: () => void
	  })
	| (BaseLeftMenuItem & {
			type: "action"
			onClick?: () => void
	  })

export type LeftMenuGroupItem = BaseLeftMenuItem & {
	type: "group"
	defaultExpanded?: boolean
	children: LeftMenuGroupChildItem[]
}

export type LeftMenuCustomItem = {
	id: string
	type: "custom"
	render: ReactNode
	visible?: boolean
	className?: string
	testId?: string
}

export type LeftMenuItem = LeftMenuLinkItem | LeftMenuActionItem | LeftMenuGroupItem | LeftMenuCustomItem

export type LeftMenuProps = {
	items: LeftMenuItem[]
	theme?: LeftMenuTheme
	className?: string
	ariaLabel?: string
	sidebarCollapsed?: boolean
	showLabelWhenCollapsed?: boolean
}

const cx = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(" ")

const isVisible = (item: LeftMenuItem | LeftMenuGroupChildItem) => item.visible !== false

type LeftMenuGroupProps = {
	item: LeftMenuGroupItem
	theme: LeftMenuTheme
	sidebarCollapsed: boolean
	showLabelWhenCollapsed: boolean
}

const LeftMenuGroup = ({ item, theme, sidebarCollapsed, showLabelWhenCollapsed }: LeftMenuGroupProps) => {
	const [expanded, setExpanded] = useState(Boolean(item.defaultExpanded))

	const visibleChildren = useMemo(() => item.children.filter(isVisible), [item.children])

	const shouldShowLabel = !sidebarCollapsed || showLabelWhenCollapsed

	const triggerClassName = cx(
		"vc-left-menu__item",
		"vc-left-menu__item--group",
		item.active && "is-active",
		item.disabled && "is-disabled",
		expanded && "is-expanded",
		sidebarCollapsed && "is-collapsed",
		!shouldShowLabel && "is-label-hidden",
		item.className
	)

	return (
		<div className={cx("vc-left-menu__group", expanded && "is-expanded")} data-theme={theme} data-testid={item.testId}>
			<button
				type="button"
				className={triggerClassName}
				disabled={item.disabled}
				aria-expanded={expanded}
				aria-haspopup="menu"
				aria-label={!shouldShowLabel ? item.label : undefined}
				onClick={() => setExpanded((prev) => !prev)}
			>
				<span className="vc-left-menu__item-main">
					<span className="vc-left-menu__icon" aria-hidden="true">
						{item.icon}
					</span>
					{shouldShowLabel ? <span className="vc-left-menu__label">{item.label}</span> : null}
				</span>

				{shouldShowLabel ? (
					<span className="vc-left-menu__caret" aria-hidden="true">
						{expanded ? "⌃" : "⌄"}
					</span>
				) : null}
			</button>

			{expanded && visibleChildren.length > 0 && (!sidebarCollapsed || shouldShowLabel) ? (
				<div className="vc-left-menu__submenu" role="menu">
					{visibleChildren.map((child) => {
						const childClassName = cx(
							"vc-left-menu__submenu-item",
							child.active && "is-active",
							child.disabled && "is-disabled",
							child.className
						)

						if (child.type === "link" && child.href && !child.disabled) {
							return (
								<a
									key={child.id}
									role="menuitem"
									href={child.href}
									target={child.target}
									rel={child.target === "_blank" ? "noreferrer noopener" : undefined}
									className={childClassName}
									onClick={() => child.onClick?.()}
								>
									{child.icon ? (
										<span className="vc-left-menu__icon" aria-hidden="true">
											{child.icon}
										</span>
									) : null}
									<span className="vc-left-menu__label">{child.label}</span>
								</a>
							)
						}

						return (
							<button
								key={child.id}
								type="button"
								role="menuitem"
								className={childClassName}
								disabled={child.disabled}
								onClick={() => child.onClick?.()}
							>
								{child.icon ? (
									<span className="vc-left-menu__icon" aria-hidden="true">
										{child.icon}
									</span>
								) : null}
								<span className="vc-left-menu__label">{child.label}</span>
							</button>
						)
					})}
				</div>
			) : null}
		</div>
	)
}

const renderLeafItem = (
	item: LeftMenuLinkItem | LeftMenuActionItem,
	sidebarCollapsed: boolean,
	showLabelWhenCollapsed: boolean
) => {
	const shouldShowLabel = !sidebarCollapsed || showLabelWhenCollapsed

	const className = cx(
		"vc-left-menu__item",
		item.active && "is-active",
		item.disabled && "is-disabled",
		sidebarCollapsed && "is-collapsed",
		!shouldShowLabel && "is-label-hidden",
		item.className
	)

	if (item.type === "link" && item.href && !item.disabled) {
		return (
			<a
				key={item.id}
				href={item.href}
				target={item.target}
				rel={item.target === "_blank" ? "noreferrer noopener" : undefined}
				className={className}
				data-testid={item.testId}
				aria-label={!shouldShowLabel ? item.label : undefined}
				onClick={() => item.onClick?.()}
			>
				<span className="vc-left-menu__item-main">
					<span className="vc-left-menu__icon" aria-hidden="true">
						{item.icon}
					</span>
					{shouldShowLabel ? <span className="vc-left-menu__label">{item.label}</span> : null}
				</span>
			</a>
		)
	}

	return (
		<button
			key={item.id}
			type="button"
			className={className}
			data-testid={item.testId}
			disabled={item.disabled}
			aria-label={!shouldShowLabel ? item.label : undefined}
			onClick={() => item.onClick?.()}
		>
			<span className="vc-left-menu__item-main">
				<span className="vc-left-menu__icon" aria-hidden="true">
					{item.icon}
				</span>
				{shouldShowLabel ? <span className="vc-left-menu__label">{item.label}</span> : null}
			</span>
		</button>
	)
}

export const LeftMenu = ({
	items,
	theme = "light",
	className,
	ariaLabel = "Left menu",
	sidebarCollapsed = false,
	showLabelWhenCollapsed = true,
}: LeftMenuProps) => {
	const visibleItems = useMemo(() => items.filter(isVisible), [items])

	return (
		<nav
			className={cx("vc-left-menu", `vc-left-menu--${theme}`, sidebarCollapsed && "vc-left-menu--collapsed", className)}
			aria-label={ariaLabel}
			data-theme={theme}
		>
			<div className="vc-left-menu__list">
				{visibleItems.map((item) => {
					if (item.type === "custom") {
						return <React.Fragment key={item.id}>{item.render}</React.Fragment>
					}

					if (item.type === "group") {
						return (
							<LeftMenuGroup
								key={item.id}
								item={item}
								theme={theme}
								sidebarCollapsed={sidebarCollapsed}
								showLabelWhenCollapsed={showLabelWhenCollapsed}
							/>
						)
					}

					return renderLeafItem(item, sidebarCollapsed, showLabelWhenCollapsed)
				})}
			</div>
		</nav>
	)
}

export default LeftMenu
