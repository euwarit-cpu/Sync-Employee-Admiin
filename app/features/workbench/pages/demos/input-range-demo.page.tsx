import { type FormEvent, useMemo, useState } from "react"
import { Button } from "@/features/ui/Button"
import { Calendar, type CalendarRangeValue, type CalendarValue } from "@/features/ui/calendar"
import type { InputSize, InputState } from "@/features/ui/Input"
import { InputRange, type InputRangeValue } from "@/features/ui/Input-Range"

const sizes: InputSize[] = ["sm", "md", "lg"]
const states: InputState[] = ["default", "focus", "filled", "error", "success", "disabled", "display"]

const formatDate = (date?: Date) => {
	if (!date) return ""
	const day = `${date.getDate()}`.padStart(2, "0")
	const month = `${date.getMonth() + 1}`.padStart(2, "0")
	return `${day}/${month}/${date.getFullYear()}`
}

const toInputRangeValue = (value: CalendarValue): InputRangeValue => {
	if (!value || value instanceof Date) return { start: "", end: "" }
	return {
		start: formatDate(value.startDate),
		end: formatDate(value.endDate),
	}
}

export default function InputRangeDemoPage() {
	const [rangeValue, setRangeValue] = useState<InputRangeValue>({ start: "", end: "" })
	const [dateRange, setDateRange] = useState<CalendarRangeValue>({
		startDate: new Date(2025, 5, 25),
		endDate: new Date(2025, 5, 29),
	})
	const [dateRangePickerOpen, setDateRangePickerOpen] = useState(false)
	const [submitted, setSubmitted] = useState("")
	const canSubmit = rangeValue.start.trim().length > 0 && rangeValue.end.trim().length > 0

	const formState = useMemo<InputState>(() => {
		if (!rangeValue.start && !rangeValue.end) return "default"
		return canSubmit ? "success" : "error"
	}, [canSubmit, rangeValue])

	const submitForm = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		setSubmitted(`${rangeValue.start} - ${rangeValue.end}`)
	}

	const handleDateRangeChange = (nextValue: CalendarValue) => {
		if (!nextValue || nextValue instanceof Date) return
		setDateRange(nextValue)
		setRangeValue(toInputRangeValue(nextValue))
		if (nextValue.startDate && nextValue.endDate) setDateRangePickerOpen(false)
	}

	return (
		<div className="vc-input-range-demo">
			<section className="vc-input-range-demo__section">
				<h2 className="vc-input-range-demo__title">Input Range</h2>
				<div className="vc-input-range-demo__grid">
					<div className="vc-input-range-demo__panel">
						<h3 className="vc-input-range-demo__panel-title">Date range</h3>
						<InputRange
							label="Date range"
							description="Description"
							startPlaceholder="Start date"
							endPlaceholder="End date"
						/>
					</div>
					<div className="vc-input-range-demo__panel">
						<h3 className="vc-input-range-demo__panel-title">Amount range</h3>
						<InputRange
							label="Amount"
							description="Numbers only"
							startPlaceholder="Min"
							endPlaceholder="Max"
							inputMode="numeric"
							regex={/^[0-9]*$/}
							showSuffix={false}
						/>
					</div>
				</div>
			</section>

			<section className="vc-input-range-demo__section">
				<h3 className="vc-input-range-demo__title">Datepicker Integration</h3>
				<div className="vc-input-range-demo__row">
					<div className="vc-input-range-demo__datepicker">
						<InputRange
							label="Date range"
							description="Calendar icon opens the Calendar range selector"
							startPlaceholder="Start date"
							endPlaceholder="End date"
							value={toInputRangeValue(dateRange)}
							readOnly
							suffixAction={() => setDateRangePickerOpen((open) => !open)}
						/>
						{dateRangePickerOpen ? (
							<div className="vc-input-range-demo__datepicker-popover">
								<Calendar
									mode="range"
									value={dateRange}
									defaultMonth={dateRange.startDate}
									onValueChange={handleDateRangeChange}
								/>
							</div>
						) : null}
					</div>
				</div>
			</section>

			<section className="vc-input-range-demo__section">
				<h3 className="vc-input-range-demo__title">Sizes</h3>
				<div className="vc-input-range-demo__row">
					{sizes.map((size) => (
						<InputRange key={size} size={size} label={`${size.toUpperCase()} range`} description="Description" />
					))}
				</div>
			</section>

			<section className="vc-input-range-demo__section">
				<h3 className="vc-input-range-demo__title">State Matrix</h3>
				<div className="vc-input-range-demo__grid">
					{states.map((state) => (
						<div key={state} className="vc-input-range-demo__panel">
							<h4 className="vc-input-range-demo__panel-title">{state}</h4>
							<InputRange
								label="Input Label"
								description={state === "error" ? "Range is incomplete" : "Description"}
								state={state}
								defaultValue={
									state === "filled" || state === "success" || state === "display"
										? { start: "01/05/2026", end: "31/05/2026" }
										: undefined
								}
							/>
						</div>
					))}
				</div>
			</section>

			<section className="vc-input-range-demo__section">
				<h3 className="vc-input-range-demo__title">Form Usage</h3>
				<form className="vc-input-range-demo__surface" onSubmit={submitForm}>
					<InputRange
						startName="startAmount"
						endName="endAmount"
						label="Required amount range"
						description={formState === "error" ? "Both values are required" : "Use numbers only"}
						required
						regex={/^[0-9]*$/}
						inputMode="numeric"
						startPlaceholder="Min"
						endPlaceholder="Max"
						state={formState}
						value={rangeValue}
						onValueChange={setRangeValue}
						showSuffix={false}
					/>
					<div className="vc-input-range-demo__row">
						<Button htmlType="submit" disabled={!canSubmit}>
							Submit
						</Button>
						<span aria-live="polite">{submitted ? `Submitted: ${submitted}` : "Waiting for complete range"}</span>
					</div>
				</form>
			</section>

			<section className="vc-input-range-demo__section">
				<h3 className="vc-input-range-demo__title">Dark Mode</h3>
				<div className="vc-input-range-demo__surface" data-theme="dark">
					<InputRange label="Dark date range" description="Description" />
					<InputRange
						label="Success range"
						description="Description"
						state="success"
						defaultValue={{ start: "100", end: "500" }}
						showSuffix={false}
					/>
				</div>
			</section>
		</div>
	)
}
