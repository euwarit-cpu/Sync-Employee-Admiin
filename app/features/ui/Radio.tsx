import clsx from "clsx"
import type { ChangeEvent, InputHTMLAttributes, MouseEvent, ReactNode } from "react"
import { forwardRef, useId, useState } from "react"

type RadioSize = "sm" | "md"
type RadioChangeEvent = ChangeEvent<HTMLInputElement> | MouseEvent<HTMLInputElement>

export interface RadioProps
	extends Omit<InputHTMLAttributes<HTMLInputElement>, "checked" | "defaultChecked" | "onChange" | "size" | "type"> {
	allowDeselect?: boolean
	checked?: boolean
	defaultChecked?: boolean
	label?: ReactNode
	size?: RadioSize
	onChange?: (event: ChangeEvent<HTMLInputElement>) => void
	onCheckedChange?: (checked: boolean, event: RadioChangeEvent) => void
}

const SIZE_CLASS_MAP: Record<RadioSize, string> = {
	sm: "vc-radio--sm",
	md: "vc-radio--md",
}

const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
	{
		allowDeselect = false,
		checked,
		defaultChecked = false,
		label,
		size = "md",
		disabled = false,
		className,
		id,
		onChange,
		onCheckedChange,
		onClick,
		...rest
	},
	ref
) {
	const generatedId = useId()
	const isControlled = checked !== undefined
	const [internalChecked, setInternalChecked] = useState(defaultChecked)
	const currentChecked = isControlled ? checked : internalChecked
	const inputId = id ?? generatedId

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		const nextChecked = event.target.checked

		if (!isControlled) {
			setInternalChecked(nextChecked)
		}

		onChange?.(event)
		onCheckedChange?.(nextChecked, event)
	}

	const handleClick = (event: MouseEvent<HTMLInputElement>) => {
		onClick?.(event)

		if (event.defaultPrevented) return
		if (!allowDeselect || !currentChecked || disabled) return

		event.preventDefault()

		if (!isControlled) {
			setInternalChecked(false)
		}

		onCheckedChange?.(false, event)
	}

	return (
		<label
			className={clsx(
				"vc-radio",
				SIZE_CLASS_MAP[size],
				currentChecked && "vc-radio--checked",
				disabled && "vc-radio--disabled",
				label && "vc-radio--with-label",
				className
			)}
			htmlFor={inputId}
		>
			<input
				{...rest}
				ref={ref}
				id={inputId}
				type="radio"
				className="vc-radio__input"
				checked={Boolean(currentChecked)}
				disabled={disabled}
				onClick={handleClick}
				onChange={handleChange}
			/>
			<span className="vc-radio__control" aria-hidden="true" />
			{label ? <span className="vc-radio__label">{label}</span> : null}
		</label>
	)
})

export { Radio }
