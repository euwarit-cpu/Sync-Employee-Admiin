import type { Meta, StoryObj } from "@storybook/react-vite"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { fn } from "storybook/test"
import { Button, type ButtonProps, type ButtonSize, type ButtonVariant } from "../app/features/ui/Button"
import { Table, type VcTableAction, type VcTableColumn } from "../app/features/ui/table"

type ButtonStoryProps = ButtonProps

const variants: ButtonVariant[] = ["primary", "secondary", "tertiary"]
const sizes: ButtonSize[] = ["xs", "sm", "md", "lg"]

const leftIcon = <ChevronLeft aria-hidden="true" />
const rightIcon = <ChevronRight aria-hidden="true" />

const meta = {
	title: "Components/Button",
	component: Button,
	tags: ["autodocs"],
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"BBVC button supports primary, secondary, and tertiary variants, four sizes, interactive states, disabled state, and composition inside other components such as Table.",
			},
		},
	},
	argTypes: {
		variant: {
			control: "inline-radio",
			options: variants,
		},
		size: {
			control: "inline-radio",
			options: sizes,
		},
		disabled: { control: "boolean" },
		block: { control: "boolean" },
		loading: { control: "boolean" },
		onClick: {
			action: "onClick",
			table: { category: "Events" },
		},
	},
	args: {
		children: "Button",
		variant: "primary",
		size: "md",
		disabled: false,
		block: false,
		loading: false,
		leftIcon,
		rightIcon,
		onClick: fn(),
	},
} satisfies Meta<ButtonStoryProps>

export default meta

type Story = StoryObj<typeof meta>

export const Primary: Story = {
	args: {
		variant: "primary",
	},
}

export const Secondary: Story = {
	args: {
		variant: "secondary",
	},
}

export const Tertiary: Story = {
	args: {
		variant: "tertiary",
	},
}

export const Sizes: Story = {
	render: (args) => (
		<div className="flex items-center gap-3">
			{sizes.map((size) => (
				<Button key={size} {...args} size={size}>
					{size.toUpperCase()}
				</Button>
			))}
		</div>
	),
}

export const StateMatrix: Story = {
	render: (args) => (
		<div className="grid gap-8">
			{variants.map((variant) => (
				<div key={variant} className="grid grid-cols-[76px_repeat(5,max-content)] items-center gap-3">
					<div className="text-sm font-medium capitalize">{variant}</div>
					{["default", "hover", "active", "focus", "disable"].map((state) => (
						<div key={`${variant}-${state}`} className="grid gap-2 justify-items-center">
							<span className="text-xs text-gray-500">{state}</span>
							<Button
								{...args}
								variant={variant}
								disabled={state === "disable"}
								data-state={state === "default" || state === "disable" ? undefined : state}
							>
								Button
							</Button>
						</div>
					))}
				</div>
			))}
		</div>
	),
}

type StoryRow = {
	id: string
	name: string
	status: string
}

const tableRows: StoryRow[] = [
	{ id: "1", name: "Customer onboarding", status: "Ready" },
	{ id: "2", name: "Monthly report", status: "Review" },
	{ id: "3", name: "Release checklist", status: "Pending" },
]

const tableColumns: VcTableColumn<StoryRow>[] = [
	{ key: "name", title: "Name", dataIndex: "name" },
	{ key: "status", title: "Status", dataIndex: "status", align: "center" },
]

const tableActions: VcTableAction<StoryRow>[] = [
	{
		key: "open",
		label: "Open",
		icon: <ChevronRight aria-hidden="true" />,
		onClick: fn(),
	},
]

export const InsideTable: Story = {
	render: () => (
		<div className="w-[560px]">
			<Table
				rowKey="id"
				columns={tableColumns}
				dataSource={tableRows}
				bordered
				actionsColumnTitle="Action"
				actions={tableActions}
			/>
		</div>
	),
}
