import type { Meta, StoryObj } from "@storybook/react-vite"
import { fn } from "storybook/test"
import type { InputSize, InputState } from "../app/features/ui/Input"
import { InputRange, type InputRangeProps } from "../app/features/ui/Input-Range"

const sizes: InputSize[] = ["sm", "md", "lg"]
const states: InputState[] = ["default", "focus", "filled", "error", "success", "disabled", "display"]

const meta = {
	title: "Components/Input Range",
	component: InputRange,
	tags: ["autodocs"],
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"BBVC input range is built from the Input component foundation for two-part ranges such as start date to end date, height ranges, amount ranges, or any paired value.",
			},
		},
	},
	argTypes: {
		size: { control: "inline-radio", options: sizes },
		state: { control: "inline-radio", options: states },
		required: { control: "boolean" },
		showDescription: { control: "boolean" },
		showCounter: { control: "boolean" },
		showSuffix: { control: "boolean" },
	},
	args: {
		label: "Input Label",
		description: "Description",
		startPlaceholder: "Start date",
		endPlaceholder: "End date",
		size: "md",
		state: "default",
		required: false,
		showDescription: true,
		showCounter: true,
		showSuffix: true,
		onValueChange: fn(),
	},
} satisfies Meta<InputRangeProps>

export default meta

type Story = StoryObj<typeof meta>

export const DateRange: Story = {}

export const AmountRange: Story = {
	args: {
		label: "Amount",
		startPlaceholder: "Min",
		endPlaceholder: "Max",
		inputMode: "numeric",
		regex: /^[0-9]*$/,
		showSuffix: false,
	},
}

export const Sizes: Story = {
	render: (args) => (
		<div className="grid gap-4">
			{sizes.map((size) => (
				<InputRange key={size} {...args} size={size} label={`${size.toUpperCase()} range`} />
			))}
		</div>
	),
}

export const StateMatrix: Story = {
	render: (args) => (
		<div className="grid grid-cols-2 gap-4">
			{states.map((state) => (
				<InputRange
					key={state}
					{...args}
					label={state}
					state={state}
					description={state === "error" ? "Range is incomplete" : "Description"}
					defaultValue={
						state === "filled" || state === "success" || state === "display"
							? { start: "01/05/2026", end: "31/05/2026" }
							: undefined
					}
				/>
			))}
		</div>
	),
}

export const DarkMode: Story = {
	render: (args) => (
		<div data-theme="dark" className="grid gap-4 bg-slate-950 p-6">
			<InputRange {...args} />
			<InputRange {...args} state="success" defaultValue={{ start: "100", end: "500" }} showSuffix={false} />
		</div>
	),
}
