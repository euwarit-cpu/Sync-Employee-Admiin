import { CalendarDays, ChevronDown, Mail } from "lucide-react"
import { type FormEvent, Fragment, useMemo, useState } from "react"
import { Button } from "@/features/ui/Button"
import { Calendar, type CalendarValue } from "@/features/ui/calendar"
import { Input, type InputSize, type InputState, type InputVariant } from "@/features/ui/Input"

const sizes: InputSize[] = ["sm", "md", "lg"]
const variants: InputVariant[] = ["with-label", "without-label", "search"]
const states: InputState[] = ["default", "focus", "filled", "error", "success", "disabled", "display"]

const formatDate = (date?: Date) => {
	if (!date) return ""
	const day = `${date.getDate()}`.padStart(2, "0")
	const month = `${date.getMonth() + 1}`.padStart(2, "0")
	return `${day}/${month}/${date.getFullYear()}`
}

export default function InputDemoPage() {
	const [formValue, setFormValue] = useState("")
	const [submitted, setSubmitted] = useState("")
	const [dateValue, setDateValue] = useState<Date | undefined>(new Date(2025, 5, 13))
	const [datePickerOpen, setDatePickerOpen] = useState(false)
	const isValid = formValue.trim().length > 0

	const formState = useMemo<InputState>(() => {
		if (!formValue) return "default"
		return /^[A-Za-z0-9 ]+$/.test(formValue) ? "success" : "error"
	}, [formValue])

	const submitForm = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		setSubmitted(formValue)
	}

	const handleDateChange = (nextValue: CalendarValue) => {
		if (nextValue instanceof Date) setDateValue(nextValue)
		setDatePickerOpen(false)
	}

	return (
		<div className="vc-input-demo">
			<section className="vc-input-demo__section">
				<h2 className="vc-input-demo__title">Input</h2>
				<div className="vc-input-demo__grid">
					{variants.map((variant) => (
						<div key={variant} className="vc-input-demo__panel">
							<h3 className="vc-input-demo__panel-title">{variant.replace("-", " ")}</h3>
							<Input
								variant={variant}
								label="Input Label"
								placeholder={variant === "search" ? "Search" : "Placeholder"}
								description="Description"
								required
								prefixIcon={variant === "search" ? undefined : <Mail aria-hidden="true" />}
								suffix={
									variant === "with-label" ? <CalendarDays aria-hidden="true" /> : <ChevronDown aria-hidden="true" />
								}
								defaultValue={variant === "without-label" ? "Label inside input" : undefined}
							/>
						</div>
					))}
				</div>
			</section>

			<section className="vc-input-demo__section">
				<h3 className="vc-input-demo__title">Datepicker Integration</h3>
				<div className="vc-input-demo__row">
					<div className="vc-input-demo__datepicker">
						<Input
							label="Date input"
							placeholder="Select date"
							description="Calendar icon opens the Calendar component"
							required
							readOnly
							value={formatDate(dateValue)}
							suffix={<CalendarDays aria-hidden="true" />}
							suffixAction={() => setDatePickerOpen((open) => !open)}
						/>
						{datePickerOpen ? (
							<div className="vc-input-demo__datepicker-popover">
								<Calendar value={dateValue} defaultMonth={dateValue} onValueChange={handleDateChange} />
							</div>
						) : null}
					</div>
				</div>
			</section>

			<section className="vc-input-demo__section">
				<h3 className="vc-input-demo__title">Sizes</h3>
				<div className="vc-input-demo__row">
					{sizes.map((size) => (
						<Input
							key={size}
							size={size}
							label={`${size.toUpperCase()} size`}
							placeholder="Placeholder"
							description="Description"
							suffix={<CalendarDays aria-hidden="true" />}
						/>
					))}
				</div>
			</section>

			<section className="vc-input-demo__section">
				<h3 className="vc-input-demo__title">State Matrix</h3>
				<div className="vc-input-demo__grid">
					{states.map((state) => (
						<div key={state} className="vc-input-demo__panel">
							<h4 className="vc-input-demo__panel-title">{state}</h4>
							<Input
								label="Input Label"
								placeholder="Placeholder"
								description={state === "error" ? "Input does not match pattern" : "Description"}
								state={state}
								defaultValue={
									state === "filled" || state === "success" || state === "display" ? "Text value" : undefined
								}
								suffix={<CalendarDays aria-hidden="true" />}
							/>
						</div>
					))}
				</div>
			</section>

			<section className="vc-input-demo__section">
				<h3 className="vc-input-demo__title">Form Usage</h3>
				<form className="vc-input-demo__surface" onSubmit={submitForm}>
					<Input
						name="demoInput"
						label="Required input"
						placeholder="Letters and numbers only"
						description={formState === "error" ? "Special characters are not allowed" : "Letters and numbers only"}
						required
						regex={/^[A-Za-z0-9 ]*$/}
						state={formState}
						value={formValue}
						onValueChange={setFormValue}
						suffix={<ChevronDown aria-hidden="true" />}
					/>
					<div className="vc-input-demo__row">
						<Button htmlType="submit" disabled={!isValid}>
							Submit
						</Button>
						<span aria-live="polite">{submitted ? `Submitted: ${submitted}` : "Waiting for valid input"}</span>
					</div>
				</form>
			</section>

			<section className="vc-input-demo__section">
				<h3 className="vc-input-demo__title">Dark Mode</h3>
				<div className="vc-input-demo__surface" data-theme="dark">
					{["default", "error", "success"].map((state) => (
						<Fragment key={state}>
							<Input
								label={`${state} input`}
								placeholder="Placeholder"
								description="Description"
								state={state as InputState}
								defaultValue={state === "default" ? undefined : "Dark value"}
								suffix={<CalendarDays aria-hidden="true" />}
							/>
						</Fragment>
					))}
				</div>
			</section>
		</div>
	)
}
