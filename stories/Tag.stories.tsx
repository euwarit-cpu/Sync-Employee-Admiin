import type { Meta, StoryObj } from "@storybook/react-vite"
import { type ComponentProps, Fragment, useState } from "react"
import { Tag, type TagColor, type TagSize } from "../app/features/ui/Tag"

const tagColors: TagColor[] = [
	"default",
	"red",
	"yellow",
	"green",
	"blue-primary",
	"blue-secondary",
	"orange-primary",
	"orange-secondary",
	"gray",
	"amber",
	"lime",
	"emerald",
	"cyan",
	"sky",
	"blue",
	"indigo",
	"violet",
	"purple",
	"fuchsia",
	"pink",
	"rose",
]

const tagSizes: TagSize[] = ["sm", "md", "lg"]

const meta = {
	title: "Components/Tag",
	component: Tag,
	tags: ["autodocs"],
	argTypes: {
		size: {
			control: "inline-radio",
			options: tagSizes,
		},
		color: {
			control: "select",
			options: tagColors,
		},
		label: {
			control: "text",
		},
		closable: {
			control: "boolean",
		},
		selectable: {
			control: "boolean",
		},
		selected: {
			control: "boolean",
		},
		defaultSelected: {
			control: "boolean",
		},
		disabled: {
			control: "boolean",
		},
		onClose: {
			action: "onClose",
			table: { category: "Events" },
		},
		onSelectedChange: {
			action: "onSelectedChange",
			table: { category: "Events" },
		},
	},
	args: {
		size: "md",
		color: "default",
		label: "Tag content",
		disabled: false,
	},
} satisfies Meta<typeof Tag>

export default meta

type Story = StoryObj<typeof meta>

function ControlledSelectableTag(args: ComponentProps<typeof Tag>) {
	const [selected, setSelected] = useState(Boolean(args.selected))

	return (
		<Tag
			{...args}
			selectable
			selected={selected}
			onSelectedChange={(nextSelected, event) => {
				setSelected(nextSelected)
				args.onSelectedChange?.(nextSelected, event)
			}}
		/>
	)
}

export const ReadOnly: Story = {
	args: {
		label: "Tag content",
	},
	render: (args) => <Tag {...args} />,
}

export const Dismissible: Story = {
	args: {
		label: "Tag content",
		closable: true,
	},
	render: (args) => <Tag {...args} />,
}

export const Selectable: Story = {
	args: {
		label: "Tag content",
		selectable: true,
		selected: true,
	},
	render: (args) => <ControlledSelectableTag {...args} />,
}

export const Disabled: Story = {
	args: {
		label: "Tag content",
		closable: true,
		disabled: true,
	},
	render: (args) => <Tag {...args} />,
}

export const Sizes: Story = {
	render: () => (
		<div className="flex items-center gap-3">
			{tagSizes.map((size) => (
				<Tag key={size} size={size} label={`${size.toUpperCase()} Tag`} closable />
			))}
		</div>
	),
}

export const ColorPalette: Story = {
	render: () => (
		<div className="grid gap-3">
			{tagColors.map((color) => (
				<div key={color} className="grid grid-cols-[120px_repeat(3,max-content)] items-center gap-3">
					<span className="text-xs">{color}</span>
					<Tag size="sm" color={color} label="Tag content" closable />
					<Tag size="md" color={color} label="Tag content" closable />
					<Tag size="lg" color={color} label="Tag content" closable />
				</div>
			))}
		</div>
	),
}

export const StateMatrix: Story = {
	render: () => (
		<div className="grid gap-4">
			<div className="grid grid-cols-[110px_repeat(4,max-content)] items-center gap-3">
				<div />
				<div className="text-xs font-medium">Read-only</div>
				<div className="text-xs font-medium">Dismissible</div>
				<div className="text-xs font-medium">Selectable</div>
				<div className="text-xs font-medium">Disabled</div>

				{tagSizes.map((size) => (
					<Fragment key={size}>
						<div className="text-sm">{size.toUpperCase()}</div>
						<Tag key={`${size}-read`} size={size} label="Tag content" />
						<Tag key={`${size}-close`} size={size} label="Tag content" closable />
						<Tag key={`${size}-select`} size={size} label="Tag content" selectable selected />
						<Tag key={`${size}-disabled`} size={size} label="Tag content" closable disabled />
					</Fragment>
				))}
			</div>
		</div>
	),
}
