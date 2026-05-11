import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"
import { Switch } from "../app/features/ui/Switch"

const meta = {
	title: "Components/Switch",
	component: Switch,
	tags: ["autodocs"],
	argTypes: {
		size: {
			control: "inline-radio",
			options: ["sm", "md", "lg"],
		},
		checked: {
			control: "boolean",
		},
		defaultChecked: {
			control: "boolean",
		},
		disabled: {
			control: "boolean",
		},
		onChange: {
			action: "onChange",
			table: {
				category: "Events",
			},
		},
		onCheckedChange: {
			action: "onCheckedChange",
			table: {
				category: "Events",
			},
		},
	},
	args: {
		size: "md",
		disabled: false,
	},
} satisfies Meta<typeof Switch>

export default meta

type Story = StoryObj<typeof meta>

function ControlledSwitchPreview(args: React.ComponentProps<typeof Switch>) {
	const [checked, setChecked] = useState<boolean>(Boolean(args.checked))

	return (
		<div className="flex items-center gap-3">
			<Switch
				{...args}
				checked={checked}
				onChange={(event) => {
					args.onChange?.(event)
				}}
				onCheckedChange={(nextChecked, event) => {
					setChecked(nextChecked)
					args.onCheckedChange?.(nextChecked, event)
				}}
			/>
			<span className="text-sm">{checked ? "ON" : "OFF"}</span>
		</div>
	)
}

export const Default: Story = {
	args: {
		defaultChecked: false,
		"aria-label": "Default switch",
	},
	render: (args) => <Switch {...args} />,
}

export const DefaultChecked: Story = {
	args: {
		defaultChecked: true,
		"aria-label": "Default checked switch",
	},
	render: (args) => <Switch {...args} />,
}

export const Controlled: Story = {
	args: {
		checked: false,
		"aria-label": "Controlled switch",
	},
	render: (args) => <ControlledSwitchPreview {...args} />,
}

export const DisabledOff: Story = {
	args: {
		checked: false,
		disabled: true,
		"aria-label": "Disabled off switch",
	},
	render: (args) => <Switch {...args} />,
}

export const DisabledOn: Story = {
	args: {
		checked: true,
		disabled: true,
		"aria-label": "Disabled on switch",
	},
	render: (args) => <Switch {...args} />,
}

export const Small: Story = {
	args: {
		size: "sm",
		defaultChecked: true,
		"aria-label": "Small switch",
	},
	render: (args) => <Switch {...args} />,
}

export const Medium: Story = {
	args: {
		size: "md",
		defaultChecked: true,
		"aria-label": "Medium switch",
	},
	render: (args) => <Switch {...args} />,
}

export const Large: Story = {
	args: {
		size: "lg",
		defaultChecked: true,
		"aria-label": "Large switch",
	},
	render: (args) => <Switch {...args} />,
}

export const AllSizes: Story = {
	render: () => (
		<div className="flex flex-col gap-4">
			<div className="flex items-center gap-3">
				<span className="w-20 text-sm">Small</span>
				<Switch size="sm" defaultChecked aria-label="Small switch" />
			</div>

			<div className="flex items-center gap-3">
				<span className="w-20 text-sm">Medium</span>
				<Switch size="md" defaultChecked aria-label="Medium switch" />
			</div>

			<div className="flex items-center gap-3">
				<span className="w-20 text-sm">Large</span>
				<Switch size="lg" defaultChecked aria-label="Large switch" />
			</div>
		</div>
	),
}

export const StateMatrix: Story = {
	render: () => (
		<div className="grid gap-4">
			<div className="grid grid-cols-[100px_repeat(4,80px)] items-center gap-3">
				<div />
				<div className="text-xs font-medium">Off</div>
				<div className="text-xs font-medium">On</div>
				<div className="text-xs font-medium">Disabled Off</div>
				<div className="text-xs font-medium">Disabled On</div>

				<div className="text-sm">Small</div>
				<Switch size="sm" aria-label="Small off" />
				<Switch size="sm" defaultChecked aria-label="Small on" />
				<Switch size="sm" disabled aria-label="Small disabled off" />
				<Switch size="sm" checked disabled aria-label="Small disabled on" />

				<div className="text-sm">Medium</div>
				<Switch size="md" aria-label="Medium off" />
				<Switch size="md" defaultChecked aria-label="Medium on" />
				<Switch size="md" disabled aria-label="Medium disabled off" />
				<Switch size="md" checked disabled aria-label="Medium disabled on" />

				<div className="text-sm">Large</div>
				<Switch size="lg" aria-label="Large off" />
				<Switch size="lg" defaultChecked aria-label="Large on" />
				<Switch size="lg" disabled aria-label="Large disabled off" />
				<Switch size="lg" checked disabled aria-label="Large disabled on" />
			</div>
		</div>
	),
}
