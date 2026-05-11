import clsx from "clsx"
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react"
import type { HTMLAttributes, ReactNode } from "react"
import { forwardRef, useId, useState } from "react"
import { Button, type ButtonProps } from "./Button"

export type ModalType = "default" | "info" | "warning" | "success" | "error"

export interface ModalProps extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "role"> {
	title: ReactNode
	message: ReactNode
	type?: ModalType
	open?: boolean
	defaultOpen?: boolean
	inline?: boolean
	closable?: boolean
	showReject?: boolean
	showClose?: boolean
	submitLabel?: ReactNode
	rejectLabel?: ReactNode
	closeLabel?: ReactNode
	ariaCloseLabel?: string
	submitButtonProps?: Omit<ButtonProps, "children" | "variant" | "type">
	rejectButtonProps?: Omit<ButtonProps, "children" | "variant" | "type">
	closeButtonProps?: Omit<ButtonProps, "children" | "variant" | "type">
	onSubmit?: () => void
	onReject?: () => void
	onClose?: () => void
	onOpenChange?: (open: boolean) => void
}

const TYPE_CLASS_MAP: Record<ModalType, string> = {
	default: "vc-modal--default",
	info: "vc-modal--info",
	warning: "vc-modal--warning",
	success: "vc-modal--success",
	error: "vc-modal--error",
}

const ICON_MAP: Partial<Record<ModalType, ReactNode>> = {
	info: (
		<span className="vc-modal__stage-icon-mark vc-modal__stage-icon-mark--circle">
			<Info aria-hidden="true" />
		</span>
	),
	warning: (
		<span className="vc-modal__stage-icon-mark vc-modal__stage-icon-mark--warning">
			<TriangleAlert aria-hidden="true" />
		</span>
	),
	success: (
		<span className="vc-modal__stage-icon-mark vc-modal__stage-icon-mark--circle">
			<CircleCheck aria-hidden="true" />
		</span>
	),
	error: (
		<span className="vc-modal__stage-icon-mark vc-modal__stage-icon-mark--circle">
			<CircleAlert aria-hidden="true" />
		</span>
	),
}

const REJECT_VARIANT_BY_TYPE: Record<ModalType, ButtonProps["variant"]> = {
	default: "secondary",
	info: "secondary",
	warning: "secondary",
	success: "secondary",
	error: "secondary",
}

function Modal(props: ModalProps, ref: React.ForwardedRef<HTMLDivElement>) {
	const {
		title,
		message,
		type = "default",
		open,
		defaultOpen = true,
		inline = false,
		closable = true,
		showReject = true,
		showClose = true,
		submitLabel = "Submit",
		rejectLabel = "Reject",
		closeLabel = "Close",
		ariaCloseLabel = "Close modal",
		submitButtonProps,
		rejectButtonProps,
		closeButtonProps,
		className,
		onSubmit,
		onReject,
		onClose,
		onOpenChange,
		...rest
	} = props
	const titleId = useId()
	const messageId = useId()
	const isControlled = open !== undefined
	const [internalOpen, setInternalOpen] = useState(defaultOpen)
	const isOpen = isControlled ? open : internalOpen
	const stageIcon = ICON_MAP[type]

	const closeModal = () => {
		if (!isControlled) {
			setInternalOpen(false)
		}

		onOpenChange?.(false)
		onClose?.()
	}

	if (!isOpen) return null

	const modalNode = (
		<div
			{...rest}
			ref={ref}
			className={clsx("vc-modal", TYPE_CLASS_MAP[type], inline && "vc-modal--inline", className)}
			role="dialog"
			aria-modal={inline ? undefined : true}
			aria-labelledby={titleId}
			aria-describedby={messageId}
		>
			<header className="vc-modal__header">
				<div className="vc-modal__title-group">
					{stageIcon ? <span className="vc-modal__stage-icon">{stageIcon}</span> : null}
					<h2 className="vc-modal__title" id={titleId}>
						{title}
					</h2>
				</div>

				{closable ? (
					<button type="button" className="vc-modal__icon-button" aria-label={ariaCloseLabel} onClick={closeModal}>
						<X aria-hidden="true" />
					</button>
				) : null}
			</header>

			<div className="vc-modal__message" id={messageId}>
				{message}
			</div>

			<footer className="vc-modal__footer">
				{showClose ? (
					<Button {...closeButtonProps} variant="tertiary" size="md" onClick={closeModal}>
						{closeLabel}
					</Button>
				) : null}
				{showReject ? (
					<Button {...rejectButtonProps} variant={REJECT_VARIANT_BY_TYPE[type]} size="md" onClick={onReject}>
						{rejectLabel}
					</Button>
				) : null}
				<Button {...submitButtonProps} variant="primary" size="md" onClick={onSubmit}>
					{submitLabel}
				</Button>
			</footer>
		</div>
	)

	if (inline) return modalNode

	return <div className="vc-modal-shell">{modalNode}</div>
}

const ForwardedModal = forwardRef<HTMLDivElement, ModalProps>(Modal)

export { ForwardedModal as Modal }
