import clsx from "clsx"
import { X } from "lucide-react"
import type { HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from "react"
import { forwardRef, useState } from "react"

type TagSize = "sm" | "md" | "lg"
type TagColor =
	| "default"
	| "red"
	| "yellow"
	| "green"
	| "blue-primary"
	| "blue-secondary"
	| "orange-primary"
	| "orange-secondary"
	| "gray"
	| "amber"
	| "lime"
	| "emerald"
	| "cyan"
	| "sky"
	| "blue"
	| "indigo"
	| "violet"
	| "purple"
	| "fuchsia"
	| "pink"
	| "rose"

export interface TagProps extends Omit<HTMLAttributes<HTMLSpanElement>, "color" | "children" | "onSelect"> {
	size?: TagSize
	color?: TagColor
	label?: ReactNode
	children?: ReactNode
	closable?: boolean
	selectable?: boolean
	selected?: boolean
	defaultSelected?: boolean
	disabled?: boolean
	closeLabel?: string
	onClose?: (event: MouseEvent<HTMLButtonElement>) => void
	onSelectedChange?: (selected: boolean, event: MouseEvent<HTMLSpanElement> | KeyboardEvent<HTMLSpanElement>) => void
}

const SIZE_CLASS_MAP: Record<TagSize, string> = {
	sm: "vc-tag--sm",
	md: "vc-tag--md",
	lg: "vc-tag--lg",
}

const COLOR_CLASS_MAP: Record<TagColor, string> = {
	default: "vc-tag--default",
	red: "vc-tag--red",
	yellow: "vc-tag--yellow",
	green: "vc-tag--green",
	"blue-primary": "vc-tag--blue-primary",
	"blue-secondary": "vc-tag--blue-secondary",
	"orange-primary": "vc-tag--orange-primary",
	"orange-secondary": "vc-tag--orange-secondary",
	gray: "vc-tag--gray",
	amber: "vc-tag--amber",
	lime: "vc-tag--lime",
	emerald: "vc-tag--emerald",
	cyan: "vc-tag--cyan",
	sky: "vc-tag--sky",
	blue: "vc-tag--blue",
	indigo: "vc-tag--indigo",
	violet: "vc-tag--violet",
	purple: "vc-tag--purple",
	fuchsia: "vc-tag--fuchsia",
	pink: "vc-tag--pink",
	rose: "vc-tag--rose",
}

const Tag = forwardRef<HTMLSpanElement, TagProps>(function Tag(
	{
		size = "md",
		color = "default",
		label,
		children,
		closable = false,
		selectable = false,
		selected,
		defaultSelected = false,
		disabled = false,
		closeLabel = "Remove tag",
		className,
		onClick,
		onClose,
		onKeyDown,
		onSelectedChange,
		...rest
	},
	ref
) {
	const isControlled = selected !== undefined
	const [internalSelected, setInternalSelected] = useState(defaultSelected)
	const currentSelected = isControlled ? selected : internalSelected
	const content = children ?? label

	const updateSelected = (
		nextSelected: boolean,
		event: MouseEvent<HTMLSpanElement> | KeyboardEvent<HTMLSpanElement>
	) => {
		if (!isControlled) {
			setInternalSelected(nextSelected)
		}

		onSelectedChange?.(nextSelected, event)
	}

	const handleClick = (event: MouseEvent<HTMLSpanElement>) => {
		onClick?.(event)

		if (event.defaultPrevented || disabled || !selectable) return

		updateSelected(!currentSelected, event)
	}

	const handleKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
		onKeyDown?.(event)

		if (event.defaultPrevented || disabled || !selectable) return

		if (event.key === "Enter" || event.key === " ") {
			event.preventDefault()
			updateSelected(!currentSelected, event)
		}
	}

	const handleClose = (event: MouseEvent<HTMLButtonElement>) => {
		event.stopPropagation()
		onClose?.(event)
	}

	return (
		<span
			{...rest}
			ref={ref}
			className={clsx(
				"vc-tag",
				SIZE_CLASS_MAP[size],
				COLOR_CLASS_MAP[color],
				selectable && "vc-tag--selectable",
				currentSelected && "vc-tag--selected",
				closable && "vc-tag--closable",
				disabled && "vc-tag--disabled",
				className
			)}
			role={selectable ? "button" : rest.role}
			tabIndex={selectable && !disabled ? (rest.tabIndex ?? 0) : rest.tabIndex}
			aria-disabled={selectable && disabled ? true : undefined}
			onClick={handleClick}
			onKeyDown={handleKeyDown}
		>
			<span className="vc-tag__icon" aria-hidden="true">
				⌘
			</span>
			<span className="vc-tag__label">{content}</span>
			{closable ? (
				<button
					type="button"
					className="vc-tag__close"
					disabled={disabled}
					aria-label={closeLabel}
					onClick={handleClose}
				>
					<X className="vc-tag__close-icon" aria-hidden="true" />
				</button>
			) : null}
		</span>
	)
})

export { Tag }
export type { TagColor, TagSize }
