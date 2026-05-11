import clsx from "clsx"
import { CalendarDays, CircleHelp } from "lucide-react"
import { type ReactNode, useEffect, useId, useRef, useState } from "react"
import { Calendar, type CalendarMode, type CalendarRangeValue, type CalendarValue } from "@/features/ui/calendar"

export type DatepickerState = "default" | "focus" | "filled" | "error" | "success" | "disabled" | "display"

export type DatepickerProps = {
	value?: CalendarValue
	defaultValue?: CalendarValue
	mode?: CalendarMode
	label?: ReactNode
	description?: ReactNode
	descriptionIcon?: ReactNode
	placeholder?: string
	required?: boolean
	showRequired?: boolean
	showDescription?: boolean
	showCounter?: boolean
	maxLength?: number
	state?: DatepickerState
	disabled?: boolean
	readOnly?: boolean
	display?: boolean
	minDate?: Date
	maxDate?: Date
	disabledDate?: (date: Date, context: { selecting: "single" | "start" | "end"; range?: CalendarRangeValue }) => boolean
	onValueChange?: (value: CalendarValue) => void
	className?: string
	calendarClassName?: string
}

const DEFAULT_MAX_LENGTH = 100

const formatDate = (date?: Date) => {
	if (!date) return ""
	const day = `${date.getDate()}`.padStart(2, "0")
	const month = `${date.getMonth() + 1}`.padStart(2, "0")
	return `${day}/${month}/${date.getFullYear()}`
}

const formatValue = (value: CalendarValue, mode: CalendarMode) => {
	if (!value) return ""
	if (mode === "single") return value instanceof Date ? formatDate(value) : formatDate(value.startDate)
	if (value instanceof Date) return formatDate(value)
	return [formatDate(value.startDate), formatDate(value.endDate)].filter(Boolean).join(" - ")
}

export function Datepicker(props: DatepickerProps) {
	const {
		value,
		defaultValue,
		mode = "single",
		label,
		description,
		descriptionIcon,
		placeholder = "Placeholder",
		required = false,
		showRequired = required,
		showDescription = Boolean(description),
		showCounter = true,
		maxLength = DEFAULT_MAX_LENGTH,
		state = "default",
		disabled = false,
		readOnly = false,
		display = false,
		minDate,
		maxDate,
		disabledDate,
		onValueChange,
		className,
		calendarClassName,
	} = props

	const id = useId()
	const rootRef = useRef<HTMLDivElement>(null)
	const [open, setOpen] = useState(false)
	const [uncontrolledValue, setUncontrolledValue] = useState<CalendarValue>(defaultValue)
	const isControlled = value !== undefined
	const currentValue = isControlled ? value : uncontrolledValue
	const textValue = formatValue(currentValue, mode)
	const isDisabled = disabled || state === "disabled"
	const isDisplay = display || state === "display"
	const resolvedState: DatepickerState = isDisabled ? "disabled" : isDisplay ? "display" : textValue ? "filled" : state

	useEffect(() => {
		if (!open) return
		const handlePointerDown = (event: PointerEvent) => {
			if (rootRef.current?.contains(event.target as Node)) return
			setOpen(false)
		}

		document.addEventListener("pointerdown", handlePointerDown)
		return () => document.removeEventListener("pointerdown", handlePointerDown)
	}, [open])

	const handleValueChange = (nextValue: CalendarValue) => {
		if (!isControlled) setUncontrolledValue(nextValue)
		onValueChange?.(nextValue)
		if (mode === "single" || (nextValue && !(nextValue instanceof Date) && nextValue.startDate && nextValue.endDate)) {
			setOpen(false)
		}
	}

	return (
		<div
			ref={rootRef}
			className={clsx("vc-datepicker", `vc-datepicker--${resolvedState}`, open && "vc-datepicker--open", className)}
			data-state={resolvedState}
		>
			{label ? (
				<label className="vc-datepicker__label" htmlFor={`${id}-button`}>
					<span>{label}</span>
					{showRequired ? (
						<span className="vc-datepicker__required" aria-hidden="true">
							*
						</span>
					) : null}
				</label>
			) : null}

			<button
				id={`${id}-button`}
				type="button"
				className="vc-datepicker__trigger"
				disabled={isDisabled || isDisplay || readOnly}
				aria-haspopup="dialog"
				aria-expanded={open}
				onClick={() => setOpen((visible) => !visible)}
			>
				<span className={clsx("vc-datepicker__value", !textValue && "vc-datepicker__value--placeholder")}>
					{textValue || placeholder}
				</span>
				<span className="vc-datepicker__icon">
					<CalendarDays aria-hidden="true" />
				</span>
			</button>

			{showDescription || showCounter ? (
				<div className="vc-datepicker__meta">
					{showDescription && description ? (
						<span id={`${id}-description`} className="vc-datepicker__description">
							<span className="vc-datepicker__description-icon">
								{descriptionIcon ?? <CircleHelp aria-hidden="true" />}
							</span>
							<span>{description}</span>
						</span>
					) : (
						<span />
					)}
					{showCounter ? (
						<span className="vc-datepicker__counter">{`${Math.min(textValue.length, maxLength)}/${maxLength}`}</span>
					) : null}
				</div>
			) : null}

			{open ? (
				<div className="vc-datepicker__popover" role="dialog" aria-label="Choose date">
					<Calendar
						mode={mode}
						value={currentValue}
						minDate={minDate}
						maxDate={maxDate}
						disabledDate={disabledDate}
						onValueChange={handleValueChange}
						className={calendarClassName}
					/>
				</div>
			) : null}
		</div>
	)
}
