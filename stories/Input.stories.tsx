import type { Meta, StoryObj } from "@storybook/react-vite"
import { CalendarDays, ChevronDown, Mail } from "lucide-react"
import { fn } from "storybook/test"
import { Input, type InputProps, type InputSize, type InputState, type InputVariant } from "../app/features/ui/Input"

const sizes: InputSize[] = ["sm", "md", "lg"]
const variants: InputVariant[] = ["with-label", "without-label", "search"]
const states: InputState[] = ["default", "focus", "filled", "error", "success", "disabled", "display"]

const meta = {
	title: "Components/Input",
	component: Input,
	tags: ["autodocs"],
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"BBVC input supports editable and display modes, three sizes, label placement variants, prefix/suffix actions, counters, required marker, regex filtering, validation states, native form fields, and dark mode tokens.",
			},
		},
	},
	argTypes: {
		size: { control: "inline-radio", options: sizes },
		variant: { control: "inline-radio", options: variants },
		state: { control: "inline-radio", options: states },
		required: { control: "boolean" },
		showDescription: { control: "boolean" },
		showCounter: { control: "boolean" },
		disabled: { control: "boolean" },
	},
	args: {
		label: "Input Label",
		placeholder: "Placeholder",
		description: "Description",
		size: "md",
		variant: "with-label",
		state: "default",
		required: true,
		showDescription: true,
		showCounter: true,
		suffix: <CalendarDays aria-hidden="true" />,
		onValueChange: fn(),
	},
} satisfies Meta<InputProps>

export default meta

type Story = StoryObj<typeof meta>

export const WithLabel: Story = {}

export const WithoutLabel: Story = {
	args: {
		variant: "without-label",
		defaultValue: "Content",
		suffix: <ChevronDown aria-hidden="true" />,
	},
}

export const Search: Story = {
	args: {
		variant: "search",
		label: undefined,
		placeholder: "Search",
		required: false,
	},
}

export const WithPrefixIcon: Story = {
	args: {
		prefixIcon: <Mail aria-hidden="true" />,
		suffix: <ChevronDown aria-hidden="true" />,
	},
}

export const Password: Story = {
	args: {
		type: "password",
		showPasswordToggle: true,
		defaultValue: "secret-value",
		suffix: undefined,
	},
}

export const Sizes: Story = {
	render: (args) => (
		<div className="grid gap-4">
			{sizes.map((size) => (
				<Input key={size} {...args} size={size} label={`${size.toUpperCase()} size`} />
			))}
		</div>
	),
}

export const StateMatrix: Story = {
	render: (args) => (
		<div className="grid grid-cols-2 gap-4">
			{states.map((state) => (
				<Input
					key={state}
					{...args}
					label={state}
					state={state}
					description={state === "error" ? "Input does not match pattern" : "Description"}
					defaultValue={state === "filled" || state === "success" || state === "display" ? "Text value" : undefined}
				/>
			))}
		</div>
	),
}

export const RegexFiltering: Story = {
	args: {
		label: "Alphanumeric only",
		placeholder: "Type letters or numbers",
		description: "Special characters are blocked",
		regex: /^[A-Za-z0-9 ]*$/,
		suffix: <ChevronDown aria-hidden="true" />,
	},
}

export const DarkMode: Story = {
	render: (args) => (
		<div data-theme="dark" className="grid gap-4 bg-slate-950 p-6">
			<Input {...args} />
			<Input {...args} state="error" defaultValue="Error value" description="Error description" />
			<Input {...args} state="success" defaultValue="Success value" description="Success description" />
		</div>
	),
}
