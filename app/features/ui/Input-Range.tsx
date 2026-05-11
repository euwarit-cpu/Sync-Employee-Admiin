import clsx from "clsx"
import { CalendarDays, CircleHelp } from "lucide-react"
import { type ChangeEvent, forwardRef, type InputHTMLAttributes, type ReactNode, useId, useMemo, useState } from "react"
import type { InputSize, InputState } from "./Input"

type NativeInputProps = Omit<
	InputHTMLAttributes<HTMLInputElement>,
	"size" | "prefix" | "onChange" | "value" | "defaultValue"
>

export type InputRangeValue = {
	start: string
	end: string
}

export type InputRangeProps = NativeInputProps & {
	label?: ReactNode
	description?: ReactNode
	descriptionIcon?: ReactNode
	showDescription?: boolean
	showCounter?: boolean
	maxLength?: number
	size?: InputSize
	state?: InputState
	display?: boolean
	required?: boolean
	showRequired?: boolean
	startName?: string
	endName?: string
	startPlaceholder?: string
	endPlaceholder?: string
	value?: InputRangeValue
	defaultValue?: InputRangeValue
	onValueChange?: (value: InputRangeValue) => void
	onChange?: (value: InputRangeValue, event: ChangeEvent<HTMLInputElement>) => void
	regex?: RegExp | string
	suffix?: ReactNode
	suffixAction?: () => void
	showSuffix?: boolean
}

const DEFAULT_MAX_LENGTH = 100
const EMPTY_VALUE: InputRangeValue = { start: "", end: "" }

const toRegExp = (pattern?: RegExp | string) => {
	if (!pattern) return undefined
	return pattern instanceof RegExp ? pattern : new RegExp(pattern)
}

export const InputRange = forwardRef<HTMLInputElement, InputRangeProps>(function InputRange(props, ref) {
	const {
		id,
		label,
		description,
		descriptionIcon,
		showDescription = Boolean(description),
		showCounter = true,
		maxLength = DEFAULT_MAX_LENGTH,
		size = "md",
		state = "default",
		display = false,
		required = false,
		showRequired = required,
		startName = "start",
		endName = "end",
		startPlaceholder = "Start date",
		endPlaceholder = "End date",
		value,
		defaultValue = EMPTY_VALUE,
		className,
		disabled,
		readOnly,
		regex,
		suffix,
		suffixAction,
		showSuffix = true,
		onValueChange,
		onChange,
		...inputProps
	} = props

	const generatedId = useId()
	const startId = id ? `${id}-start` : `vc-input-range-start-${generatedId}`
	const endId = id ? `${id}-end` : `vc-input-range-end-${generatedId}`
	const [uncontrolledValue, setUncontrolledValue] = useState<InputRangeValue>(defaultValue)
	const isControlled = value !== undefined
	const currentValue = isControlled ? value : uncontrolledValue
	const isDisabled = disabled || state === "disabled"
	const isDisplay = display || state === "display"
	const resolvedState: InputState = isDisabled ? "disabled" : isDisplay ? "display" : state
	const regexPattern = useMemo(() => toRegExp(regex), [regex])
	const totalLength = currentValue.start.length + currentValue.end.length
	const counterText = `${Math.min(totalLength, maxLength)}/${maxLength}`

	const updateValue = (key: keyof InputRangeValue, event: ChangeEvent<HTMLInputElement>) => {
		const nextText = event.target.value
		if (regexPattern && nextText && !regexPattern.test(nextText)) return
		const nextValue = { ...currentValue, [key]: nextText }
		if (!isControlled) setUncontrolledValue(nextValue)
		onValueChange?.(nextValue)
		onChange?.(nextValue, event)
	}

	return (
		<div
			className={clsx(
				"vc-input-range",
				`vc-input-range--${size}`,
				`vc-input-range--${resolvedState}`,
				totalLength > 0 && "vc-input-range--filled",
				className
			)}
			data-state={resolvedState}
		>
			{label ? (
				<label className="vc-input-range__label" htmlFor={startId}>
					<span>{label}</span>
					{showRequired ? (
						<span className="vc-input-range__required" aria-hidden="true">
							*
						</span>
					) : null}
				</label>
			) : null}

			<div className="vc-input-range__control">
				<input
					ref={ref}
					id={startId}
					name={startName}
					className="vc-input-range__field"
					value={currentValue.start}
					placeholder={isDisplay ? undefined : startPlaceholder}
					maxLength={maxLength}
					disabled={isDisabled}
					readOnly={readOnly || isDisplay}
					required={required}
					aria-invalid={resolvedState === "error" || undefined}
					aria-describedby={showDescription && description ? `${startId}-description` : undefined}
					onChange={(event) => updateValue("start", event)}
					{...inputProps}
				/>
				<span className="vc-input-range__separator" aria-hidden="true">
					-
				</span>
				<input
					id={endId}
					name={endName}
					className="vc-input-range__field"
					value={currentValue.end}
					placeholder={isDisplay ? undefined : endPlaceholder}
					maxLength={maxLength}
					disabled={isDisabled}
					readOnly={readOnly || isDisplay}
					required={required}
					aria-invalid={resolvedState === "error" || undefined}
					aria-describedby={showDescription && description ? `${startId}-description` : undefined}
					onChange={(event) => updateValue("end", event)}
					{...inputProps}
				/>
				{showSuffix ? (
					suffixAction ? (
						<button
							type="button"
							className="vc-input-range__suffix"
							disabled={isDisabled || isDisplay}
							tabIndex={isDisplay ? -1 : 0}
							aria-label="Input range action"
							onClick={suffixAction}
						>
							{suffix ?? <CalendarDays aria-hidden="true" />}
						</button>
					) : (
						<span className="vc-input-range__suffix">{suffix ?? <CalendarDays aria-hidden="true" />}</span>
					)
				) : null}
			</div>

			{showDescription || showCounter ? (
				<div className="vc-input-range__meta">
					{showDescription && description ? (
						<span id={`${startId}-description`} className="vc-input-range__description">
							<span className="vc-input-range__description-icon">
								{descriptionIcon ?? <CircleHelp aria-hidden="true" />}
							</span>
							<span>{description}</span>
						</span>
					) : (
						<span />
					)}
					{showCounter ? <span className="vc-input-range__counter">{counterText}</span> : null}
				</div>
			) : null}
		</div>
	)
})
