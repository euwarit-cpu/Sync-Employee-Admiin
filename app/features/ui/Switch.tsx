import type { ChangeEvent, InputHTMLAttributes } from "react"
import { forwardRef, useState } from "react"

type SwitchSize = "sm" | "md" | "lg"

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
	size?: SwitchSize
	onCheckedChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void
}

const SIZE_CLASS_MAP: Record<SwitchSize, string> = {
	sm: "vc-switch--sm",
	md: "vc-switch--md",
	lg: "vc-switch--lg",
}

const cn = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(" ")

const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
	{
		checked,
		defaultChecked = false,
		disabled = false,
		size = "md",
		className,
		onChange,
		onCheckedChange,
		onFocus,
		onBlur,
		...rest
	},
	ref
) {
	const isControlled = checked !== undefined
	const [internalChecked, setInternalChecked] = useState(defaultChecked)
	const currentChecked = isControlled ? checked : internalChecked

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		const nextChecked = event.target.checked

		if (!isControlled) {
			setInternalChecked(nextChecked)
		}

		onChange?.(event)
		onCheckedChange?.(nextChecked, event)
	}

	return (
		<label className={cn("vc-switch", SIZE_CLASS_MAP[size], disabled && "vc-switch--disabled", className)}>
			<input
				{...rest}
				ref={ref}
				type="checkbox"
				role="switch"
				aria-checked={!!currentChecked}
				className="vc-switch__input"
				checked={!!currentChecked}
				disabled={disabled}
				onChange={handleChange}
				onFocus={onFocus}
				onBlur={onBlur}
			/>

			<span className="vc-switch__track">
				<span className="vc-switch__thumb" />
			</span>
		</label>
	)
})

export { Switch }
