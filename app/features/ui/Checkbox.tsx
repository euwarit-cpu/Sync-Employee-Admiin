import clsx from "clsx"
import type { ChangeEvent, InputHTMLAttributes, ReactNode, Ref } from "react"
import { forwardRef, useEffect, useId, useRef, useState } from "react"

type CheckboxSize = "sm" | "md"

export type CheckboxState = boolean | "indeterminate"

export interface CheckboxProps
	extends Omit<InputHTMLAttributes<HTMLInputElement>, "checked" | "defaultChecked" | "onChange" | "size" | "type"> {
	checked?: boolean
	defaultChecked?: boolean
	indeterminate?: boolean
	defaultIndeterminate?: boolean
	label?: ReactNode
	size?: CheckboxSize
	onChange?: (event: ChangeEvent<HTMLInputElement>) => void
	onCheckedChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void
	onStateChange?: (state: CheckboxState, event: ChangeEvent<HTMLInputElement>) => void
}

const SIZE_CLASS_MAP: Record<CheckboxSize, string> = {
	sm: "vc-checkbox--sm",
	md: "vc-checkbox--md",
}

const setInputRef = (ref: Ref<HTMLInputElement> | undefined, element: HTMLInputElement | null) => {
	if (typeof ref === "function") {
		ref(element)
		return
	}

	if (ref) {
		ref.current = element
	}
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
	{
		checked,
		defaultChecked = false,
		indeterminate,
		defaultIndeterminate = false,
		label,
		size = "md",
		disabled = false,
		className,
		id,
		onChange,
		onCheckedChange,
		onStateChange,
		...rest
	},
	ref
) {
	const generatedId = useId()
	const inputRef = useRef<HTMLInputElement | null>(null)
	const isCheckedControlled = checked !== undefined
	const isIndeterminateControlled = indeterminate !== undefined
	const [internalChecked, setInternalChecked] = useState(defaultChecked)
	const [internalIndeterminate, setInternalIndeterminate] = useState(defaultIndeterminate)

	const currentIndeterminate = isIndeterminateControlled ? indeterminate : internalIndeterminate
	const currentChecked = currentIndeterminate ? false : isCheckedControlled ? checked : internalChecked
	const inputId = id ?? generatedId

	useEffect(() => {
		if (inputRef.current) {
			inputRef.current.indeterminate = Boolean(currentIndeterminate)
		}
	}, [currentIndeterminate])

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		const nextChecked = event.target.checked

		if (!isCheckedControlled) {
			setInternalChecked(nextChecked)
		}

		if (!isIndeterminateControlled) {
			setInternalIndeterminate(false)
		}

		onChange?.(event)
		onCheckedChange?.(nextChecked, event)
		onStateChange?.(nextChecked, event)
	}

	return (
		<label
			className={clsx(
				"vc-checkbox",
				SIZE_CLASS_MAP[size],
				currentChecked && !currentIndeterminate && "vc-checkbox--checked",
				currentIndeterminate && "vc-checkbox--indeterminate",
				disabled && "vc-checkbox--disabled",
				label && "vc-checkbox--with-label",
				className
			)}
			htmlFor={inputId}
		>
			<input
				{...rest}
				ref={(element) => {
					inputRef.current = element
					setInputRef(ref, element)
				}}
				id={inputId}
				type="checkbox"
				className="vc-checkbox__input"
				checked={Boolean(currentChecked)}
				disabled={disabled}
				aria-checked={currentIndeterminate ? "mixed" : currentChecked}
				onChange={handleChange}
			/>
			<span className="vc-checkbox__box" aria-hidden="true" />
			{label ? <span className="vc-checkbox__label">{label}</span> : null}
		</label>
	)
})

export { Checkbox }
