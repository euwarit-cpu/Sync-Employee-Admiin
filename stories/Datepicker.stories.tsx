import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"
import { Calendar, Datepicker, type DatepickerProps } from "../app/features/ui"

function ControlledDatepicker(args: DatepickerProps) {
	const [value, setValue] = useState(args.value ?? args.defaultValue)
	return <Datepicker {...args} value={value} onValueChange={setValue} />
}

const meta = {
	title: "Components/Datepicker",
	component: Datepicker,
	tags: ["autodocs"],
	render: (args) => <ControlledDatepicker {...args} />,
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"Datepicker exposes a compact calendar-icon trigger and uses the reusable Calendar component for single-date and range selection.",
			},
		},
	},
	argTypes: {
		mode: { control: "inline-radio", options: ["single", "range"] },
		state: {
			control: "inline-radio",
			options: ["default", "focus", "filled", "error", "success", "disabled", "display"],
		},
		disabled: { control: "boolean" },
		required: { control: "boolean" },
		showDescription: { control: "boolean" },
		showCounter: { control: "boolean" },
		value: { control: false },
		defaultValue: { control: false },
		onValueChange: { action: "onValueChange" },
	},
	args: {
		label: "Input Label",
		placeholder: "Placeholder",
		description: "Description",
		required: true,
		mode: "single",
		state: "default",
		showDescription: true,
		showCounter: true,
	},
} satisfies Meta<DatepickerProps>

export default meta

type Story = StoryObj<typeof meta>

export const Single: Story = {
	args: {
		defaultValue: new Date(2025, 5, 13),
	},
}

export const Range: Story = {
	args: {
		mode: "range",
		defaultValue: { startDate: new Date(2025, 5, 25), endDate: new Date(2025, 5, 29) },
	},
}

export const RangeWithMinimumEndDate: Story = {
	args: {
		mode: "range",
		minDate: new Date(2025, 4, 1),
		maxDate: new Date(2025, 6, 1),
		disabledDate: (date, context) => {
			if (context.range?.startDate && !context.range.endDate) return date < context.range.startDate
			return false
		},
		description: "End date cannot be before the selected start date",
	},
}

export const CalendarOnly: Story = {
	render: () => (
		<div className="grid gap-6">
			<Calendar defaultMonth={new Date(2025, 5, 1)} defaultValue={new Date(2025, 5, 13)} />
			<Calendar
				mode="range"
				defaultMonth={new Date(2025, 5, 1)}
				defaultValue={{ startDate: new Date(2025, 5, 25), endDate: new Date(2025, 5, 29) }}
			/>
		</div>
	),
}

export const DarkMode: Story = {
	render: (args) => (
		<div data-theme="dark" className="grid gap-4 bg-slate-950 p-6">
			<ControlledDatepicker {...args} defaultValue={new Date(2025, 5, 15)} />
			<Calendar defaultMonth={new Date(2025, 5, 1)} defaultValue={new Date(2025, 5, 15)} />
		</div>
	),
	parameters: {
		backgrounds: { default: "dark" },
	},
}
