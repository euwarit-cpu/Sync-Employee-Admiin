import { useState } from "react"
import { Calendar, type CalendarRangeValue, type CalendarValue, Datepicker } from "@/features/ui"

const demoMonth = new Date(2025, 5, 1)
const rangeStart = new Date(2025, 4, 1)
const rangeEnd = new Date(2025, 6, 1)

const describeValue = (value: CalendarValue) => {
	if (!value) return "No date selected"
	if (value instanceof Date) return value.toLocaleDateString("en-GB")
	const start = value.startDate?.toLocaleDateString("en-GB") ?? "Start"
	const end = value.endDate?.toLocaleDateString("en-GB") ?? "End"
	return `${start} - ${end}`
}

export default function DatepickerDemoPage() {
	const [singleValue, setSingleValue] = useState<CalendarValue>(new Date(2025, 5, 13))
	const [rangeValue, setRangeValue] = useState<CalendarValue>({
		startDate: new Date(2025, 5, 25),
		endDate: new Date(2025, 5, 29),
	})
	const [pickerRange, setPickerRange] = useState<CalendarValue>()

	const disableOutsideBookingWindow = (date: Date, context: { range?: CalendarRangeValue }) => {
		if (date < rangeStart || date > rangeEnd) return true
		if (context.range?.startDate && !context.range.endDate) return date < context.range.startDate
		return false
	}

	return (
		<div className="vc-datepicker-demo">
			<section className="vc-datepicker-demo__section">
				<h2 className="vc-datepicker-demo__title">Single calendar</h2>
				<div className="vc-datepicker-demo__row">
					<Datepicker
						label="Input Label"
						description="Description"
						required
						value={singleValue}
						defaultValue={new Date(2025, 5, 13)}
						onValueChange={setSingleValue}
					/>
					<Datepicker
						mode="range"
						label="Range"
						placeholder="Select date range"
						description={describeValue(pickerRange)}
						value={pickerRange}
						minDate={rangeStart}
						maxDate={rangeEnd}
						disabledDate={disableOutsideBookingWindow}
						onValueChange={setPickerRange}
					/>
				</div>
			</section>

			<section className="vc-datepicker-demo__section">
				<h2 className="vc-datepicker-demo__title">Calendar item</h2>
				<div className="vc-datepicker-demo__calendar-row">
					<Calendar defaultMonth={demoMonth} value={singleValue} onValueChange={setSingleValue} />
					<Calendar mode="range" defaultMonth={demoMonth} value={rangeValue} onValueChange={setRangeValue} />
					<Calendar defaultMonth={demoMonth} className="vc-datepicker-demo__surface" />
				</div>
			</section>

			<section className="vc-datepicker-demo__section">
				<h2 className="vc-datepicker-demo__title">Dark mode</h2>
				<div className="vc-datepicker-demo__surface" data-theme="dark">
					<Datepicker label="Dark datepicker" description="Dark token preview" defaultValue={new Date(2025, 5, 15)} />
					<div className="vc-datepicker-demo__calendar-row">
						<Calendar defaultMonth={demoMonth} defaultValue={new Date(2025, 5, 15)} />
					</div>
				</div>
			</section>
		</div>
	)
}
