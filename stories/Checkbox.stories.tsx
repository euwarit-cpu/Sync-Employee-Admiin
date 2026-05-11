import type { Meta, StoryObj } from "@storybook/react-vite"
import { useMemo, useState } from "react"
import { Checkbox, type CheckboxState } from "../app/features/ui/Checkbox"
import { Table, type VcTableColumn } from "../app/features/ui/table"

type CheckboxStoryProps = React.ComponentProps<typeof Checkbox>

type StoryRow = {
	id: string
	name: string
	role: string
}

const tableRows: StoryRow[] = [
	{ id: "1", name: "John Carter", role: "Frontend Developer" },
	{ id: "2", name: "Emily Stone", role: "UI Designer" },
	{ id: "3", name: "Michael Lee", role: "Business Analyst" },
]

const tableColumns: VcTableColumn<StoryRow>[] = [
	{ key: "name", title: "Name", dataIndex: "name" },
	{ key: "role", title: "Role", dataIndex: "role" },
]

const meta = {
	title: "Components/Checkbox",
	component: Checkbox,
	tags: ["autodocs"],
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"Checkbox supports no-label and labeled usage, controlled or default checked values, disabled state, indeterminate state, and table row selection.",
			},
		},
	},
	argTypes: {
		label: { control: "text" },
		checked: { control: "boolean" },
		defaultChecked: { control: "boolean" },
		indeterminate: { control: "boolean" },
		defaultIndeterminate: { control: "boolean" },
		disabled: { control: "boolean" },
		size: {
			control: "inline-radio",
			options: ["sm", "md"],
		},
		onCheckedChange: {
			action: "onCheckedChange",
			table: { category: "Events" },
		},
		onStateChange: {
			action: "onStateChange",
			table: { category: "Events" },
		},
	},
	args: {
		size: "md",
		disabled: false,
	},
} satisfies Meta<CheckboxStoryProps>

export default meta

type Story = StoryObj<typeof meta>

function ControlledCheckboxPreview(args: CheckboxStoryProps) {
	const [checked, setChecked] = useState(Boolean(args.checked))

	return (
		<Checkbox
			{...args}
			checked={checked}
			onCheckedChange={(nextChecked, event) => {
				setChecked(nextChecked)
				args.onCheckedChange?.(nextChecked, event)
			}}
		/>
	)
}

function TriStatePreview() {
	const [state, setState] = useState<CheckboxState>("indeterminate")

	return (
		<div className="grid gap-3">
			<Checkbox
				label={state === "indeterminate" ? "Indeterminate" : state ? "Selected" : "Unselected"}
				checked={state === true}
				indeterminate={state === "indeterminate"}
				onCheckedChange={(nextChecked) => setState(nextChecked)}
				onStateChange={setState}
			/>
			<button
				type="button"
				className="rounded border px-3 py-1 text-sm"
				onClick={() => {
					setState((current) => {
						if (current === false) return true
						if (current === true) return "indeterminate"
						return false
					})
				}}
			>
				Cycle state
			</button>
		</div>
	)
}

function TableSelectionPreview() {
	const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>(["1"])
	const summary = useMemo(() => {
		if (selectedRowKeys.length === 0) return "No Check"
		if (selectedRowKeys.length === tableRows.length) return "Check All"
		return "Check Some"
	}, [selectedRowKeys])

	return (
		<div className="grid w-[560px] gap-3">
			<div className="text-sm font-medium">{summary}</div>
			<Table
				rowKey="id"
				columns={tableColumns}
				dataSource={tableRows}
				selectable
				bordered
				selectedRowKeys={selectedRowKeys}
				onSelectedRowKeysChange={setSelectedRowKeys}
			/>
		</div>
	)
}

export const WithoutLabel: Story = {
	args: {
		defaultChecked: true,
		"aria-label": "Checkbox without label",
	},
	render: (args) => <Checkbox {...args} />,
}

export const WithLabel: Story = {
	args: {
		label: "Label",
		defaultChecked: true,
	},
	render: (args) => <Checkbox {...args} />,
}

export const Controlled: Story = {
	args: {
		label: "Controlled",
		checked: false,
	},
	render: (args) => <ControlledCheckboxPreview {...args} />,
}

export const Indeterminate: Story = {
	args: {
		label: "Indeterminate",
		checked: false,
		indeterminate: true,
	},
	render: (args) => <Checkbox {...args} />,
}

export const Disabled: Story = {
	args: {
		label: "Disabled",
		checked: true,
		disabled: true,
	},
	render: (args) => <Checkbox {...args} />,
}

export const TriState: Story = {
	render: () => <TriStatePreview />,
}

export const StateMatrix: Story = {
	render: () => (
		<div className="grid grid-cols-[110px_repeat(4,96px)] items-center gap-4">
			<div />
			<div className="text-xs font-medium">Default</div>
			<div className="text-xs font-medium">Selected</div>
			<div className="text-xs font-medium">Indeterminate</div>
			<div className="text-xs font-medium">Disabled</div>

			<div className="text-sm">Without label</div>
			<Checkbox aria-label="Default without label" />
			<Checkbox checked aria-label="Selected without label" />
			<Checkbox checked={false} indeterminate aria-label="Indeterminate without label" />
			<Checkbox disabled aria-label="Disabled without label" />

			<div className="text-sm">With label</div>
			<Checkbox label="Label" />
			<Checkbox label="Label" checked />
			<Checkbox label="Label" checked={false} indeterminate />
			<Checkbox label="Label" disabled />
		</div>
	),
}

export const TableSelection: Story = {
	render: () => <TableSelectionPreview />,
}
