import clsx from "clsx"
import { CircleHelp, Eye, EyeOff, Search, X } from "lucide-react"
import { type ChangeEvent, forwardRef, type InputHTMLAttributes, type ReactNode, useId, useMemo, useState } from "react"

export type InputSize = "sm" | "md" | "lg"
export type InputVariant = "with-label" | "without-label" | "search"
export type InputState = "default" | "focus" | "filled" | "error" | "success" | "disabled" | "display"

type NativeInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "prefix" | "onChange">

export type InputProps = NativeInputProps & {
	label?: ReactNode
	description?: ReactNode
	descriptionIcon?: ReactNode
	showDescription?: boolean
	showCounter?: boolean
	maxLength?: number
	size?: InputSize
	variant?: InputVariant
	state?: InputState
	display?: boolean
	required?: boolean
	showRequired?: boolean
	prefixIcon?: ReactNode
	suffix?: ReactNode
	suffixAction?: () => void
	showSuffix?: boolean
	showPasswordToggle?: boolean
	regex?: RegExp | string
	onValueChange?: (value: string) => void
	onChange?: (event: ChangeEvent<HTMLInputElement>) => void
}

const DEFAULT_MAX_LENGTH = 100

const toRegExp = (pattern?: RegExp | string) => {
	if (!pattern) return undefined
	return pattern instanceof RegExp ? pattern : new RegExp(pattern)
}

const getTextValue = (value: InputProps["value"], defaultValue: InputProps["defaultValue"]) => {
	if (value !== undefined) return String(value)
	if (defaultValue !== undefined) return String(defaultValue)
	return ""
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(props, ref) {
	const {
		id,
		name,
		label,
		description,
		descriptionIcon,
		showDescription = Boolean(description),
		showCounter = true,
		maxLength = DEFAULT_MAX_LENGTH,
		size = "md",
		variant = "with-label",
		state = "default",
		display = false,
		required = false,
		showRequired = required,
		prefixIcon,
		suffix,
		suffixAction,
		showSuffix = Boolean(suffix) || Boolean(suffixAction),
		showPasswordToggle = false,
		regex,
		type = "text",
		value,
		defaultValue,
		className,
		disabled,
		readOnly,
		placeholder,
		onChange,
		onValueChange,
		...inputProps
	} = props

	const generatedId = useId()
	const inputId = id ?? `${name ?? "vc-input"}-${generatedId}`
	const [uncontrolledValue, setUncontrolledValue] = useState(() => getTextValue(value, defaultValue))
	const [passwordVisible, setPasswordVisible] = useState(false)
	const isControlled = value !== undefined
	const currentValue = isControlled ? String(value ?? "") : uncontrolledValue
	const hasValue = currentValue.length > 0
	const isDisabled = disabled || state === "disabled"
	const isDisplay = display || state === "display"
	const resolvedState: InputState = isDisabled ? "disabled" : isDisplay ? "display" : state
	const regexPattern = useMemo(() => toRegExp(regex), [regex])
	const counterText = `${Math.min(currentValue.length, maxLength)}/${maxLength}`
	const canTogglePassword = type === "password" || showPasswordToggle || name === "password"
	const isPassword = canTogglePassword
	const resolvedType = isPassword && passwordVisible ? "text" : type
	const resolvedPrefix = variant === "search" ? <Search aria-hidden="true" /> : prefixIcon
	const resolvedSuffix =
		variant === "search" ? (
			<X aria-hidden="true" />
		) : canTogglePassword ? (
			passwordVisible ? (
				<EyeOff aria-hidden="true" />
			) : (
				<Eye aria-hidden="true" />
			)
		) : (
			suffix
		)

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		const nextValue = event.target.value
		if (regexPattern && nextValue && !regexPattern.test(nextValue)) return
		if (!isControlled) setUncontrolledValue(nextValue)
		onValueChange?.(nextValue)
		onChange?.(event)
	}

	const handleSuffixAction = () => {
		if (variant === "search") {
			const nextEvent = {
				target: { value: "", name },
				currentTarget: { value: "", name },
			} as ChangeEvent<HTMLInputElement>
			if (!isControlled) setUncontrolledValue("")
			onValueChange?.("")
			onChange?.(nextEvent)
			return
		}
		if (canTogglePassword) {
			setPasswordVisible((visible) => !visible)
			return
		}
		suffixAction?.()
	}

	return (
		<div
			className={clsx(
				"vc-input",
				`vc-input--${size}`,
				`vc-input--${variant}`,
				`vc-input--${resolvedState}`,
				hasValue && "vc-input--filled",
				className
			)}
			data-state={resolvedState}
		>
			{variant === "with-label" && label ? (
				<label className="vc-input__label" htmlFor={inputId}>
					<span>{label}</span>
					{showRequired ? (
						<span className="vc-input__required" aria-hidden="true">
							*
						</span>
					) : null}
				</label>
			) : null}

			<div className="vc-input__control">
				{resolvedPrefix ? <span className="vc-input__icon vc-input__icon--prefix">{resolvedPrefix}</span> : null}

				<div className="vc-input__field-wrap">
					{variant === "without-label" && label ? (
						<label className="vc-input__inner-label" htmlFor={inputId}>
							<span>{label}</span>
							{showRequired ? (
								<span className="vc-input__required" aria-hidden="true">
									*
								</span>
							) : null}
						</label>
					) : null}
					<input
						ref={ref}
						id={inputId}
						name={name}
						className="vc-input__field"
						type={resolvedType}
						value={currentValue}
						placeholder={isDisplay ? undefined : placeholder}
						maxLength={maxLength}
						disabled={isDisabled}
						readOnly={readOnly || isDisplay}
						required={required}
						aria-invalid={resolvedState === "error" || undefined}
						aria-describedby={showDescription && description ? `${inputId}-description` : undefined}
						onChange={handleChange}
						{...inputProps}
					/>
				</div>

				{(showSuffix || variant === "search" || canTogglePassword) && resolvedSuffix ? (
					<button
						type="button"
						className="vc-input__suffix"
						disabled={isDisabled || isDisplay}
						tabIndex={isDisplay ? -1 : 0}
						aria-label={
							variant === "search" ? "Clear input" : canTogglePassword ? "Toggle password visibility" : "Input action"
						}
						onClick={handleSuffixAction}
					>
						{resolvedSuffix}
					</button>
				) : null}
			</div>

			{showDescription || showCounter ? (
				<div className="vc-input__meta">
					{showDescription && description ? (
						<span id={`${inputId}-description`} className="vc-input__description">
							<span className="vc-input__description-icon">{descriptionIcon ?? <CircleHelp aria-hidden="true" />}</span>
							<span>{description}</span>
						</span>
					) : (
						<span />
					)}
					{showCounter ? <span className="vc-input__counter">{counterText}</span> : null}
				</div>
			) : null}
		</div>
	)
})
