import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"
import { Radio } from "../app/features/ui/Radio"

type RadioStoryProps = React.ComponentProps<typeof Radio>

const meta = {
	title: "Components/Radio",
	component: Radio,
	tags: ["autodocs"],
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"Radio supports no-label and labeled usage, controlled or default checked values, disabled state, and select callbacks.",
			},
		},
	},
	argTypes: {
		label: { control: "text" },
		checked: { control: "boolean" },
		defaultChecked: { control: "boolean" },
		disabled: { control: "boolean" },
		allowDeselect: { control: "boolean" },
		size: {
			control: "inline-radio",
			options: ["sm", "md"],
		},
		onCheckedChange: {
			action: "onCheckedChange",
			table: { category: "Events" },
		},
	},
	args: {
		size: "md",
		disabled: false,
	},
} satisfies Meta<RadioStoryProps>

export default meta

type Story = StoryObj<typeof meta>

function ControlledRadioPreview(args: RadioStoryProps) {
	const [checked, setChecked] = useState(Boolean(args.checked))

	return (
		<div className="flex items-center gap-3">
			<Radio
				{...args}
				checked={checked}
				onCheckedChange={(nextChecked, event) => {
					setChecked(nextChecked)
					args.onCheckedChange?.(nextChecked, event)
				}}
			/>
			<span className="text-sm">{checked ? "Selected" : "Unselected"}</span>
		</div>
	)
}

function GroupsPreview() {
	const [groupOne, setGroupOne] = useState("option-1")
	const [groupTwo, setGroupTwo] = useState("option-3")
	const options = ["Option 1", "Option 2", "Option 3", "Option 4"]

	return (
		<div className="grid grid-cols-2 gap-8">
			<div className="grid gap-3">
				<div className="text-sm font-medium">Group 1</div>
				{options.map((label, index) => {
					const value = `option-${index + 1}`

					return (
						<Radio
							key={value}
							name="storybook-radio-group-1"
							label={label}
							value={value}
							checked={groupOne === value}
							onCheckedChange={(checked) => {
								if (checked) setGroupOne(value)
							}}
						/>
					)
				})}
			</div>
			<div className="grid gap-3">
				<div className="text-sm font-medium">Group 2</div>
				{options.map((label, index) => {
					const value = `option-${index + 1}`

					return (
						<Radio
							key={value}
							name="storybook-radio-group-2"
							label={label}
							value={value}
							checked={groupTwo === value}
							onCheckedChange={(checked) => {
								if (checked) setGroupTwo(value)
							}}
						/>
					)
				})}
			</div>
		</div>
	)
}

export const WithoutLabel: Story = {
	args: {
		defaultChecked: true,
		allowDeselect: true,
		"aria-label": "Radio without label",
	},
	render: (args) => <Radio {...args} />,
}

export const WithLabel: Story = {
	args: {
		label: "Label",
		defaultChecked: true,
		allowDeselect: true,
	},
	render: (args) => <Radio {...args} />,
}

export const Controlled: Story = {
	args: {
		label: "Controlled",
		checked: false,
		allowDeselect: true,
	},
	render: (args) => <ControlledRadioPreview {...args} />,
}

export const DisabledUnselected: Story = {
	args: {
		label: "Label",
		checked: false,
		disabled: true,
	},
	render: (args) => <Radio {...args} />,
}

export const DisabledSelected: Story = {
	args: {
		label: "Label",
		checked: true,
		disabled: true,
	},
	render: (args) => <Radio {...args} />,
}

export const StateMatrix: Story = {
	render: () => (
		<div className="grid grid-cols-[110px_repeat(4,96px)] items-center gap-4">
			<div />
			<div className="text-xs font-medium">Default</div>
			<div className="text-xs font-medium">Selected</div>
			<div className="text-xs font-medium">Focus</div>
			<div className="text-xs font-medium">Disabled</div>

			<div className="text-sm">Without label</div>
			<Radio aria-label="Default without label" />
			<Radio checked aria-label="Selected without label" />
			<Radio checked className="vc-radio--demo-focus" aria-label="Focused without label" />
			<Radio disabled aria-label="Disabled without label" />

			<div className="text-sm">With label</div>
			<Radio label="Label" />
			<Radio label="Label" checked />
			<Radio label="Label" checked className="vc-radio--demo-focus" />
			<Radio label="Label" disabled />
		</div>
	),
}

export const Groups: Story = {
	render: () => <GroupsPreview />,
}
