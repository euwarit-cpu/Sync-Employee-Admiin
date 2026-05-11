import clsx from "clsx"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useEffect, useMemo, useState } from "react"

export type CalendarMode = "single" | "range"
export type CalendarView = "days" | "months" | "years"

export type CalendarRangeValue = {
	startDate?: Date
	endDate?: Date
}

export type CalendarValue = Date | CalendarRangeValue | undefined

export type CalendarProps = {
	value?: CalendarValue
	defaultValue?: CalendarValue
	mode?: CalendarMode
	defaultMonth?: Date
	minDate?: Date
	maxDate?: Date
	disabledDate?: (date: Date, context: { selecting: "single" | "start" | "end"; range?: CalendarRangeValue }) => boolean
	onValueChange?: (value: CalendarValue) => void
	className?: string
	"aria-label"?: string
}

type CalendarCell = {
	date: Date
	currentMonth: boolean
	key: string
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

const today = new Date()

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate())
const startOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1)
const addMonths = (date: Date, amount: number) => new Date(date.getFullYear(), date.getMonth() + amount, 1)
const addYears = (date: Date, amount: number) => new Date(date.getFullYear() + amount, date.getMonth(), 1)
const sameDay = (left?: Date, right?: Date) =>
	Boolean(
		left &&
			right &&
			left.getFullYear() === right.getFullYear() &&
			left.getMonth() === right.getMonth() &&
			left.getDate() === right.getDate()
	)
const sameMonth = (left: Date, right: Date) =>
	left.getFullYear() === right.getFullYear() && left.getMonth() === right.getMonth()
const beforeDay = (left: Date, right: Date) => startOfDay(left).getTime() < startOfDay(right).getTime()
const afterDay = (left: Date, right: Date) => startOfDay(left).getTime() > startOfDay(right).getTime()

const normalizeRange = (value: CalendarValue): CalendarRangeValue => {
	if (!value || value instanceof Date) return {}
	return value
}

const getInitialMonth = (value?: CalendarValue, defaultValue?: CalendarValue, defaultMonth?: Date) => {
	const rangeValue = normalizeRange(value ?? defaultValue)
	if (value instanceof Date) return startOfMonth(value)
	if (rangeValue.startDate) return startOfMonth(rangeValue.startDate)
	if (rangeValue.endDate) return startOfMonth(rangeValue.endDate)
	return startOfMonth(defaultMonth ?? today)
}

const getCells = (month: Date): CalendarCell[] => {
	const monthStart = startOfMonth(month)
	const gridStart = new Date(monthStart)
	gridStart.setDate(monthStart.getDate() - monthStart.getDay())

	return Array.from({ length: 42 }, (_, index) => {
		const date = new Date(gridStart)
		date.setDate(gridStart.getDate() + index)
		return {
			date,
			currentMonth: sameMonth(date, month),
			key: `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`,
		}
	})
}

const formatMonthLabel = (date: Date) => `${MONTHS[date.getMonth()]} ${date.getFullYear()}`

export function Calendar(props: CalendarProps) {
	const {
		value,
		defaultValue,
		mode = "single",
		defaultMonth,
		minDate,
		maxDate,
		disabledDate,
		onValueChange,
		className,
	} = props

	const [uncontrolledValue, setUncontrolledValue] = useState<CalendarValue>(defaultValue)
	const [visibleMonth, setVisibleMonth] = useState(() => getInitialMonth(value, defaultValue, defaultMonth))
	const [view, setView] = useState<CalendarView>("days")
	const [pendingRange, setPendingRange] = useState<CalendarRangeValue>(() => normalizeRange(value ?? defaultValue))

	const selectedValue = value ?? uncontrolledValue
	const selectedRange = useMemo(() => normalizeRange(selectedValue), [selectedValue])
	const selectedSingle = selectedValue instanceof Date ? selectedValue : undefined
	const cells = useMemo(() => getCells(visibleMonth), [visibleMonth])
	const decadeStart = Math.floor(visibleMonth.getFullYear() / 10) * 10

	useEffect(() => {
		if (mode === "range") setPendingRange(selectedRange)
	}, [mode, selectedRange])

	const emitValue = (nextValue: CalendarValue) => {
		if (value === undefined) setUncontrolledValue(nextValue)
		onValueChange?.(nextValue)
	}

	const isDateDisabled = (date: Date, selecting: "single" | "start" | "end") => {
		if (minDate && beforeDay(date, minDate)) return true
		if (maxDate && afterDay(date, maxDate)) return true
		if (mode === "range" && selecting === "end" && pendingRange.startDate && beforeDay(date, pendingRange.startDate))
			return true
		return disabledDate?.(date, { selecting, range: mode === "range" ? pendingRange : selectedRange }) ?? false
	}

	const handleDateSelect = (date: Date) => {
		if (mode === "single") {
			if (isDateDisabled(date, "single")) return
			emitValue(startOfDay(date))
			return
		}

		const hasStart = Boolean(pendingRange.startDate)
		const hasCompleteRange = Boolean(pendingRange.startDate && pendingRange.endDate)
		const selectingEnd = hasStart && !hasCompleteRange

		if (selectingEnd) {
			if (isDateDisabled(date, "end")) return
			const nextRange = { startDate: pendingRange.startDate, endDate: startOfDay(date) }
			setPendingRange(nextRange)
			emitValue(nextRange)
			return
		}

		if (isDateDisabled(date, "start")) return
		const nextRange = { startDate: startOfDay(date), endDate: undefined }
		setPendingRange(nextRange)
		emitValue(nextRange)
	}

	const handleMonthSelect = (monthIndex: number) => {
		setVisibleMonth(new Date(visibleMonth.getFullYear(), monthIndex, 1))
		setView("days")
	}

	const handleYearSelect = (year: number) => {
		setVisibleMonth(new Date(year, visibleMonth.getMonth(), 1))
		setView("months")
	}

	const isInRange = (date: Date) =>
		Boolean(
			selectedRange.startDate &&
				selectedRange.endDate &&
				afterDay(date, selectedRange.startDate) &&
				beforeDay(date, selectedRange.endDate)
		)

	const navUnit = view === "days" ? "month" : view === "months" ? "year" : "decade"
	const previousLabel = `Previous ${navUnit}`
	const nextLabel = `Next ${navUnit}`

	return (
		<div className={clsx("vc-calendar", className)}>
			<div className="vc-calendar__header">
				<button
					type="button"
					className="vc-calendar__nav"
					aria-label={previousLabel}
					onClick={() =>
						setVisibleMonth(
							view === "days"
								? addMonths(visibleMonth, -1)
								: view === "months"
									? addYears(visibleMonth, -1)
									: addYears(visibleMonth, -10)
						)
					}
				>
					<ChevronLeft aria-hidden="true" />
				</button>

				<div className="vc-calendar__heading">
					{view === "days" ? (
						<>
							<button type="button" className="vc-calendar__heading-button" onClick={() => setView("months")}>
								{MONTHS[visibleMonth.getMonth()]}
							</button>
							<button type="button" className="vc-calendar__heading-button" onClick={() => setView("years")}>
								{visibleMonth.getFullYear()}
							</button>
						</>
					) : (
						<button
							type="button"
							className="vc-calendar__heading-button"
							onClick={() => setView(view === "months" ? "years" : "months")}
						>
							{view === "months" ? visibleMonth.getFullYear() : `${decadeStart}-${decadeStart + 9}`}
						</button>
					)}
				</div>

				<button
					type="button"
					className="vc-calendar__nav"
					aria-label={nextLabel}
					onClick={() =>
						setVisibleMonth(
							view === "days"
								? addMonths(visibleMonth, 1)
								: view === "months"
									? addYears(visibleMonth, 1)
									: addYears(visibleMonth, 10)
						)
					}
				>
					<ChevronRight aria-hidden="true" />
				</button>
			</div>

			{view === "days" ? (
				<div className="vc-calendar__days" data-label={formatMonthLabel(visibleMonth)}>
					{WEEKDAYS.map((weekday) => (
						<div key={weekday} className="vc-calendar__weekday">
							{weekday}
						</div>
					))}
					{cells.map(({ date, currentMonth, key }) => {
						const selected = mode === "single" ? sameDay(date, selectedSingle) : false
						const rangeStart = mode === "range" && sameDay(date, selectedRange.startDate)
						const rangeEnd = mode === "range" && sameDay(date, selectedRange.endDate)
						const disabled = isDateDisabled(
							date,
							mode === "range" && pendingRange.startDate && !pendingRange.endDate
								? "end"
								: mode === "range"
									? "start"
									: "single"
						)

						return (
							<button
								key={key}
								type="button"
								className={clsx(
									"vc-calendar__day",
									!currentMonth && "vc-calendar__day--outside",
									sameDay(date, today) && "vc-calendar__day--today",
									selected && "vc-calendar__day--selected",
									rangeStart && "vc-calendar__day--range-start",
									rangeEnd && "vc-calendar__day--range-end",
									isInRange(date) && "vc-calendar__day--in-range"
								)}
								disabled={disabled}
								aria-pressed={selected || rangeStart || rangeEnd}
								onClick={() => handleDateSelect(date)}
							>
								{date.getDate()}
							</button>
						)
					})}
				</div>
			) : null}

			{view === "months" ? (
				<div className="vc-calendar__picker-grid" data-label={`${visibleMonth.getFullYear()} months`}>
					{MONTHS.map((month, index) => (
						<button
							key={month}
							type="button"
							className={clsx(
								"vc-calendar__picker-item",
								index === visibleMonth.getMonth() && "vc-calendar__picker-item--selected"
							)}
							onClick={() => handleMonthSelect(index)}
						>
							{month}
						</button>
					))}
				</div>
			) : null}

			{view === "years" ? (
				<div className="vc-calendar__picker-grid" data-label={`${decadeStart} to ${decadeStart + 9}`}>
					{Array.from({ length: 12 }, (_, index) => decadeStart - 1 + index).map((year) => (
						<button
							key={year}
							type="button"
							className={clsx(
								"vc-calendar__picker-item",
								year === visibleMonth.getFullYear() && "vc-calendar__picker-item--selected",
								(year < decadeStart || year > decadeStart + 9) && "vc-calendar__picker-item--outside"
							)}
							onClick={() => handleYearSelect(year)}
						>
							{year}
						</button>
					))}
				</div>
			) : null}
		</div>
	)
}
