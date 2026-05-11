import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"
import { Dropdown, type DropdownCheckMode, type DropdownOption, type DropdownValue } from "../app/features/ui"

type DropdownStoryProps = React.ComponentProps<typeof Dropdown>

const options: DropdownOption[] = [
	{ value: "option-1", label: "Option 1" },
	{ value: "option-2", label: "Option 2" },
	{ value: "option-3", label: "Option 3" },
	{ value: "option-4", label: "Option 4" },
	{ value: "option-5", label: "Option 5" },
]

function ControlledPreview(args: DropdownStoryProps) {
	const [value, setValue] = useState<DropdownValue>(args.value ?? (args.multiple ? [] : "option-1"))

	return <Dropdown {...args} value={value} onValueChange={setValue} />
}

function PanelPreview(props: {
	checkMode: DropdownCheckMode
	value: DropdownValue
	multiple?: boolean
	theme?: "light" | "dark"
}) {
	return (
		<Dropdown
			panelOnly
			checkMode={props.checkMode}
			value={props.value}
			multiple={props.multiple}
			theme={props.theme}
			options={options}
		/>
	)
}

const meta = {
	title: "Components/Dropdown",
	component: Dropdown,
	tags: ["autodocs"],
	render: (args) => <ControlledPreview {...args} />,
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"Dropdown supports reusable trigger/menu behavior, checkmark selection, checkbox-before options, checkbox-after options, disabled options, light mode, and dark mode.",
			},
		},
	},
	argTypes: {
		checkMode: {
			control: "inline-radio",
			options: ["none", "checkmark", "checkbox-start", "checkbox-end"],
		},
		theme: {
			control: "inline-radio",
			options: ["light", "dark"],
		},
		options: { control: "object" },
		value: { control: false },
		defaultValue: { control: false },
		onValueChange: { action: "onValueChange" },
		onOpenChange: { action: "onOpenChange" },
		className: { control: false },
		panelClassName: { control: false },
		triggerClassName: { control: false },
		triggerProps: { control: false },
	},
	args: {
		options,
		value: "option-1",
		checkMode: "checkmark",
		theme: "light",
		placeholder: "Select option",
		disabled: false,
		multiple: false,
	},
} satisfies Meta<DropdownStoryProps>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const CheckmarkEnd: Story = {
	args: {
		checkMode: "checkmark",
		value: "option-1",
		open: true,
	},
}

export const CheckboxStart: Story = {
	args: {
		checkMode: "checkbox-start",
		multiple: true,
		value: ["option-1", "option-3"],
		open: true,
	},
}

export const CheckboxEnd: Story = {
	args: {
		checkMode: "checkbox-end",
		multiple: true,
		value: ["option-1", "option-3"],
		open: true,
	},
}

export const Disabled: Story = {
	args: {
		disabled: true,
		value: "option-1",
	},
}

export const DarkMode: Story = {
	args: {
		theme: "dark",
		checkMode: "checkbox-start",
		multiple: true,
		value: ["option-1"],
		open: true,
	},
	parameters: {
		backgrounds: { default: "dark" },
	},
}

export const StateMatrix: Story = {
	render: () => (
		<div style={{ display: "grid", gridTemplateColumns: "repeat(3, 160px)", gap: "16px", padding: "24px" }}>
			<PanelPreview checkMode="checkmark" value="option-1" />
			<PanelPreview checkMode="checkbox-start" value={["option-1"]} multiple />
			<PanelPreview checkMode="checkbox-end" value={["option-1"]} multiple />
		</div>
	),
}
