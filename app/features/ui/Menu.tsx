import React, { type ReactNode, useEffect, useMemo, useRef, useState } from "react"

type MenuTheme = "light" | "dark"

type BaseMenuItem = {
	id: string
	disabled?: boolean
	visible?: boolean
	className?: string
	testId?: string
}

export type MenuHamburgerItem = BaseMenuItem & {
	type: "hamburger"
	ariaLabel?: string
	active?: boolean
	onClick?: () => void
}

export type MenuHeaderActionItem = BaseMenuItem & {
	type: "header-action"
	icon: ReactNode
	ariaLabel: string
	active?: boolean
	href?: string
	target?: "_self" | "_blank" | "_parent" | "_top"
	onClick?: () => void
}

export type MenuLinkItem = BaseMenuItem & {
	type: "link"
	label: string
	href?: string
	target?: "_self" | "_blank" | "_parent" | "_top"
	active?: boolean
	onClick?: () => void
}

export type MenuActionItem = BaseMenuItem & {
	type: "action"
	label: string
	active?: boolean
	onClick?: () => void
}

export type MenuGroupChildItem = BaseMenuItem &
	(
		| {
				type: "link"
				label: string
				href?: string
				target?: "_self" | "_blank" | "_parent" | "_top"
				onClick?: () => void
		  }
		| {
				type: "action"
				label: string
				onClick?: () => void
		  }
	)

export type MenuGroupItem = BaseMenuItem & {
	type: "group"
	label: string
	active?: boolean
	children: MenuGroupChildItem[]
}

export type MenuCustomItem = BaseMenuItem & {
	type: "custom"
	render: ReactNode
	placement?: "left" | "center" | "right"
}

export type MenuItem =
	| MenuHamburgerItem
	| MenuHeaderActionItem
	| MenuLinkItem
	| MenuActionItem
	| MenuGroupItem
	| MenuCustomItem

export type MenuProps = {
	logo?: ReactNode
	items: MenuItem[]
	theme?: MenuTheme
	className?: string
	ariaLabel?: string
}

const cx = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(" ")

const isVisible = (item: MenuItem | MenuGroupChildItem) => item.visible !== false

const isCustomItem = (item: MenuItem): item is MenuCustomItem => item.type === "custom"

const isLeftItem = (item: MenuItem): item is MenuHamburgerItem | MenuCustomItem =>
	item.type === "hamburger" || (item.type === "custom" && (item.placement === "left" || item.placement === undefined))

const isCenterItem = (item: MenuItem): item is MenuLinkItem | MenuActionItem | MenuGroupItem | MenuCustomItem =>
	item.type === "link" ||
	item.type === "action" ||
	item.type === "group" ||
	(item.type === "custom" && item.placement === "center")

const isRightItem = (item: MenuItem): item is MenuHeaderActionItem | MenuCustomItem =>
	item.type === "header-action" || (item.type === "custom" && item.placement === "right")

const HamburgerIcon = () => {
	return (
		<span className="vc-menu__hamburger-icon" aria-hidden="true">
			<span />
			<span />
			<span />
		</span>
	)
}

type MenuGroupProps = {
	item: MenuGroupItem
	theme: MenuTheme
}

const MenuGroup = ({ item, theme }: MenuGroupProps) => {
	const [open, setOpen] = useState(false)
	const rootRef = useRef<HTMLDivElement | null>(null)
	const buttonRef = useRef<HTMLButtonElement | null>(null)
	const menuRef = useRef<HTMLDivElement | null>(null)

	const children = useMemo(() => item.children.filter(isVisible), [item.children])

	useEffect(() => {
		if (!open) return

		const handleClickOutside = (event: MouseEvent) => {
			if (!rootRef.current?.contains(event.target as Node)) {
				setOpen(false)
			}
		}

		document.addEventListener("mousedown", handleClickOutside)
		return () => document.removeEventListener("mousedown", handleClickOutside)
	}, [open])

	return (
		<div
			ref={rootRef}
			className={cx(
				"vc-menu__group",
				open && "is-open",
				item.active && "is-active",
				item.disabled && "is-disabled",
				item.className
			)}
			data-theme={theme}
			data-testid={item.testId}
		>
			<button
				ref={buttonRef}
				type="button"
				className="vc-menu__item vc-menu__item--link vc-menu__item--group-trigger"
				aria-haspopup="menu"
				aria-expanded={open}
				disabled={item.disabled}
				onClick={() => setOpen((prev) => !prev)}
			>
				<span className="vc-menu__item-label">{item.label}</span>
				<span className="vc-menu__caret" aria-hidden="true">
					▾
				</span>
			</button>

			{open && children.length > 0 ? (
				<div ref={menuRef} className="vc-menu__submenu" role="menu">
					{children.map((child) => {
						if (child.type === "link") {
							if (child.href && !child.disabled) {
								return (
									<a
										key={child.id}
										role="menuitem"
										href={child.href}
										target={child.target}
										rel={child.target === "_blank" ? "noreferrer noopener" : undefined}
										className={cx("vc-menu__submenu-item", child.disabled && "is-disabled", child.className)}
										onClick={() => {
											child.onClick?.()
											setOpen(false)
										}}
									>
										{child.label}
									</a>
								)
							}

							return (
								<button
									key={child.id}
									type="button"
									role="menuitem"
									className={cx("vc-menu__submenu-item", child.disabled && "is-disabled", child.className)}
									disabled={child.disabled}
									onClick={() => {
										child.onClick?.()
										setOpen(false)
									}}
								>
									{child.label}
								</button>
							)
						}

						return (
							<button
								key={child.id}
								type="button"
								role="menuitem"
								className={cx("vc-menu__submenu-item", child.disabled && "is-disabled", child.className)}
								disabled={child.disabled}
								onClick={() => {
									child.onClick?.()
									setOpen(false)
								}}
							>
								{child.label}
							</button>
						)
					})}
				</div>
			) : null}
		</div>
	)
}

const renderHeaderAction = (item: MenuHeaderActionItem) => {
	const classes = cx(
		"vc-menu__item",
		"vc-menu__item--header-action",
		item.active && "is-active",
		item.disabled && "is-disabled",
		item.className
	)

	if (item.href && !item.disabled) {
		return (
			<a
				key={item.id}
				href={item.href}
				target={item.target}
				rel={item.target === "_blank" ? "noreferrer noopener" : undefined}
				aria-label={item.ariaLabel}
				className={classes}
				data-testid={item.testId}
				onClick={() => item.onClick?.()}
			>
				<span className="vc-menu__icon" aria-hidden="true">
					{item.icon}
				</span>
				<span className="vc-sr-only">{item.ariaLabel}</span>
			</a>
		)
	}

	return (
		<button
			key={item.id}
			type="button"
			aria-label={item.ariaLabel}
			className={classes}
			disabled={item.disabled}
			data-testid={item.testId}
			onClick={() => item.onClick?.()}
		>
			<span className="vc-menu__icon" aria-hidden="true">
				{item.icon}
			</span>
		</button>
	)
}

const renderCenterItem = (item: MenuLinkItem | MenuActionItem | MenuGroupItem, theme: MenuTheme) => {
	if (item.type === "group") {
		return <MenuGroup key={item.id} item={item} theme={theme} />
	}

	if (item.type === "link") {
		const classes = cx(
			"vc-menu__item",
			"vc-menu__item--link",
			item.active && "is-active",
			item.disabled && "is-disabled",
			item.className
		)

		if (item.href && !item.disabled) {
			return (
				<a
					key={item.id}
					href={item.href}
					target={item.target}
					rel={item.target === "_blank" ? "noreferrer noopener" : undefined}
					className={classes}
					data-testid={item.testId}
					onClick={() => item.onClick?.()}
				>
					<span className="vc-menu__item-label">{item.label}</span>
				</a>
			)
		}

		return (
			<button
				key={item.id}
				type="button"
				className={classes}
				disabled={item.disabled}
				data-testid={item.testId}
				onClick={() => item.onClick?.()}
			>
				<span className="vc-menu__item-label">{item.label}</span>
			</button>
		)
	}

	return (
		<button
			key={item.id}
			type="button"
			className={cx(
				"vc-menu__item",
				"vc-menu__item--link",
				item.active && "is-active",
				item.disabled && "is-disabled",
				item.className
			)}
			disabled={item.disabled}
			data-testid={item.testId}
			onClick={() => item.onClick?.()}
		>
			<span className="vc-menu__item-label">{item.label}</span>
		</button>
	)
}

export const Menu = ({ logo, items, theme = "light", className, ariaLabel = "Main menu" }: MenuProps) => {
	const visibleItems = useMemo(() => items.filter(isVisible), [items])

	const leftItems = useMemo(() => visibleItems.filter(isLeftItem), [visibleItems])
	const centerItems = useMemo(() => visibleItems.filter(isCenterItem), [visibleItems])
	const rightItems = useMemo(() => visibleItems.filter(isRightItem), [visibleItems])

	return (
		<nav className={cx("vc-menu", `vc-menu--${theme}`, className)} aria-label={ariaLabel} data-theme={theme}>
			<div className="vc-menu__left">
				{leftItems.map((item) => {
					if (item.type === "hamburger") {
						return (
							<button
								key={item.id}
								type="button"
								className={cx(
									"vc-menu__item",
									"vc-menu__item--header-action",
									"vc-menu__item--hamburger",
									item.active && "is-active",
									item.disabled && "is-disabled",
									item.className
								)}
								aria-label={item.ariaLabel ?? "Open menu"}
								disabled={item.disabled}
								data-testid={item.testId}
								onClick={() => item.onClick?.()}
							>
								<HamburgerIcon />
							</button>
						)
					}

					return <React.Fragment key={item.id}>{item.render}</React.Fragment>
				})}

				{logo ? <div className="vc-menu__logo">{logo}</div> : null}
			</div>

			<div className="vc-menu__center">
				{centerItems.map((item) => {
					if (isCustomItem(item)) {
						return <React.Fragment key={item.id}>{item.render}</React.Fragment>
					}

					return renderCenterItem(item, theme)
				})}
			</div>

			<div className="vc-menu__right">
				{rightItems.map((item) => {
					if (isCustomItem(item)) {
						return <React.Fragment key={item.id}>{item.render}</React.Fragment>
					}

					return renderHeaderAction(item)
				})}
			</div>
		</nav>
	)
}

export default Menu
