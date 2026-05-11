import clsx from "clsx"
import { type ButtonHTMLAttributes, forwardRef, type ReactNode } from "react"

export type ButtonVariant = "primary" | "secondary" | "tertiary"
export type ButtonSize = "xs" | "sm" | "md" | "lg"

export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> & {
	variant?: ButtonVariant
	size?: ButtonSize
	type?: ButtonVariant
	htmlType?: ButtonHTMLAttributes<HTMLButtonElement>["type"]
	block?: boolean
	loading?: boolean
	leftIcon?: ReactNode
	rightIcon?: ReactNode
}

const normalizeVariant = (variant?: ButtonVariant, type?: ButtonVariant): ButtonVariant => variant ?? type ?? "primary"

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(props, ref) {
	const {
		variant,
		type,
		htmlType = "button",
		size = "md",
		block = false,
		loading = false,
		leftIcon,
		rightIcon,
		className,
		children,
		disabled,
		"aria-busy": ariaBusy,
		...buttonProps
	} = props

	const buttonVariant = normalizeVariant(variant, type)
	const isDisabled = disabled || loading

	return (
		<button
			ref={ref}
			type={htmlType}
			className={clsx(
				"vc-btn",
				`vc-btn--${buttonVariant}`,
				`vc-btn--${size}`,
				block && "vc-btn--block",
				loading && "vc-btn--loading",
				className
			)}
			disabled={isDisabled}
			aria-busy={ariaBusy ?? (loading || undefined)}
			{...buttonProps}
		>
			{leftIcon ? <span className="vc-btn__icon vc-btn__icon--left">{leftIcon}</span> : null}
			<span className="vc-btn__label">{children}</span>
			{rightIcon ? <span className="vc-btn__icon vc-btn__icon--right">{rightIcon}</span> : null}
		</button>
	)
})
