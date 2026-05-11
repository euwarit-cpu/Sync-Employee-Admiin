import clsx from "clsx"
import { CircleAlert, CircleCheck, Info, OctagonAlert, TriangleAlert, X } from "lucide-react"
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react"
import { forwardRef, isValidElement, useEffect, useState } from "react"

type AlertVariant = "info-band" | "error" | "warning" | "success" | "info"
type AlertPlacement =
	| "inline"
	| "top-left"
	| "top-center"
	| "top-right"
	| "bottom-left"
	| "bottom-center"
	| "bottom-right"

type AlertAction =
	| ReactNode
	| ({
			label: ReactNode
	  } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">)

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "role"> {
	title: ReactNode
	message?: ReactNode
	variant?: AlertVariant
	action?: AlertAction
	closable?: boolean
	closeLabel?: string
	duration?: number | null
	placement?: AlertPlacement
	open?: boolean
	defaultOpen?: boolean
	role?: "alert" | "status"
	onClose?: () => void
	onOpenChange?: (open: boolean) => void
}

const VARIANT_CLASS_MAP: Record<AlertVariant, string> = {
	"info-band": "vc-alert--info-band",
	error: "vc-alert--error",
	warning: "vc-alert--warning",
	success: "vc-alert--success",
	info: "vc-alert--info",
}

const PLACEMENT_CLASS_MAP: Record<Exclude<AlertPlacement, "inline">, string> = {
	"top-left": "vc-alert-shell--top-left",
	"top-center": "vc-alert-shell--top-center",
	"top-right": "vc-alert-shell--top-right",
	"bottom-left": "vc-alert-shell--bottom-left",
	"bottom-center": "vc-alert-shell--bottom-center",
	"bottom-right": "vc-alert-shell--bottom-right",
}

const ICON_MAP: Record<AlertVariant, ReactNode> = {
	"info-band": <Info aria-hidden="true" />,
	error: <OctagonAlert aria-hidden="true" />,
	warning: <TriangleAlert aria-hidden="true" />,
	success: <CircleCheck aria-hidden="true" />,
	info: <CircleAlert aria-hidden="true" />,
}

function renderAction(action: AlertAction | undefined) {
	if (!action) return null

	if (isValidElement(action)) {
		return action
	}

	if (typeof action === "object" && "label" in action) {
		const { label, className, type = "button", ...buttonProps } = action

		return (
			<button {...buttonProps} type={type} className={clsx("vc-alert__action-button", className)}>
				{label}
			</button>
		)
	}

	return <span className="vc-alert__action-content">{action}</span>
}

const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
	{
		title,
		message,
		variant = "info-band",
		action,
		closable = true,
		closeLabel = "Close alert",
		duration = null,
		placement = "inline",
		open,
		defaultOpen = true,
		className,
		role,
		onClose,
		onOpenChange,
		...rest
	},
	ref
) {
	const isControlled = open !== undefined
	const [internalOpen, setInternalOpen] = useState(defaultOpen)
	const isOpen = isControlled ? open : internalOpen
	const isFloating = placement !== "inline"

	useEffect(() => {
		if (!isOpen || !duration || duration <= 0) return

		const timeoutId = window.setTimeout(() => {
			if (!isControlled) {
				setInternalOpen(false)
			}

			onOpenChange?.(false)
			onClose?.()
		}, duration)

		return () => window.clearTimeout(timeoutId)
	}, [duration, isControlled, isOpen, onClose, onOpenChange])

	const closeAlert = () => {
		if (!isControlled) {
			setInternalOpen(false)
		}

		onOpenChange?.(false)
		onClose?.()
	}

	if (!isOpen) return null

	const alertNode = (
		<div
			{...rest}
			ref={ref}
			className={clsx(
				"vc-alert",
				VARIANT_CLASS_MAP[variant],
				message && "vc-alert--with-message",
				!message && "vc-alert--title-only",
				action && "vc-alert--with-action",
				closable && "vc-alert--closable",
				className
			)}
			role={role ?? (variant === "error" ? "alert" : "status")}
		>
			<span className="vc-alert__icon">{ICON_MAP[variant]}</span>

			<div className="vc-alert__content">
				<div className="vc-alert__title">{title}</div>
				{message ? <div className="vc-alert__message">{message}</div> : null}
			</div>

			{action || closable ? (
				<div className="vc-alert__controls">
					{renderAction(action)}
					{closable ? (
						<button type="button" className="vc-alert__close" aria-label={closeLabel} onClick={closeAlert}>
							<X className="vc-alert__close-icon" aria-hidden="true" />
						</button>
					) : null}
				</div>
			) : null}
		</div>
	)

	if (!isFloating) return alertNode

	return <div className={clsx("vc-alert-shell", PLACEMENT_CLASS_MAP[placement])}>{alertNode}</div>
})

export { Alert }
export type { AlertAction, AlertPlacement, AlertVariant }
