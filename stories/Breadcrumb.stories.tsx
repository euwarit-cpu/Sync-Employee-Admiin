import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"
import { Breadcrumb } from "../app/features/ui/breadcrumb"
import type { BreadcrumbItem, BreadcrumbProps } from "../app/features/ui/breadcrumb//breadcrumb.types"

function HomeIcon() {
	return (
		<svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
			<path
				d="M4 10.5L12 4L20 10.5"
				stroke="currentColor"
				strokeWidth="1.8"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M6.5 9.5V19H17.5V9.5"
				stroke="currentColor"
				strokeWidth="1.8"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	)
}

function StoryPreview(args: BreadcrumbProps) {
	const [lastAction, setLastAction] = useState("No interaction yet")

	return (
		<div
			style={{
				width: "100%",
				maxWidth: "960px",
				padding: "24px",
				border: "1px solid var(--vc-color-border, #e5e7eb)",
				borderRadius: "12px",
				background: "var(--vc-color-background-primary, #ffffff)",
			}}
		>
			<div style={{ marginBottom: "16px" }}>
				<Breadcrumb
					{...args}
					onNavigate={(item) => {
						setLastAction(`mock navigate: ${String(item.label)} (${item.to ?? "no-path"})`)
						args.onNavigate?.(item)
					}}
				/>
			</div>

			<div
				style={{
					fontSize: "14px",
					color: "var(--vc-text-subtle, #6b7280)",
				}}
			>
				{lastAction}
			</div>
		</div>
	)
}

const basicItems: BreadcrumbItem[] = [
	{
		key: "home",
		label: "Home",
		to: "/mock/home",
		canJump: true,
		icon: <HomeIcon />,
	},
	{
		key: "components",
		label: "Components",
		to: "/mock/components",
		canJump: true,
	},
	{
		key: "breadcrumb",
		label: "Breadcrumb",
		to: "/mock/components/breadcrumb",
		canJump: false,
		isCurrent: true,
	},
]

const nonJumpItems: BreadcrumbItem[] = [
	{
		key: "home",
		label: "Home",
		to: "/mock/home",
		canJump: true,
		icon: <HomeIcon />,
	},
	{
		key: "management",
		label: "Management",
		to: "/mock/management",
		canJump: true,
	},
	{
		key: "detail",
		label: "Detail",
		to: "/mock/management/detail",
		canJump: false,
	},
	{
		key: "current",
		label: "Current Page",
		to: "/mock/management/detail/current",
		canJump: false,
		isCurrent: true,
	},
]

const noLinkItems: BreadcrumbItem[] = [
	{
		key: "home",
		label: "Home",
		to: "/mock/home",
		canJump: true,
		icon: <HomeIcon />,
	},
	{
		key: "reporting",
		label: "Reporting",
		to: "/mock/reporting",
		canJump: true,
	},
	{
		key: "generated",
		label: "Generated Snapshot",
		canJump: false,
	},
	{
		key: "preview",
		label: "Preview",
		canJump: false,
		isCurrent: true,
	},
]

const hiddenItems: BreadcrumbItem[] = [
	{
		key: "home",
		label: "Home",
		to: "/mock/home",
		canJump: true,
		icon: <HomeIcon />,
	},
	{
		key: "workspace",
		label: "Workspace",
		to: "/mock/workspace",
		canJump: true,
	},
	{
		key: "internal-step",
		label: "Internal Step",
		to: "/mock/workspace/internal-step",
		canJump: true,
		hidden: true,
	},
	{
		key: "review",
		label: "Review",
		to: "/mock/workspace/review",
		canJump: true,
	},
	{
		key: "publish",
		label: "Publish",
		to: "/mock/workspace/review/publish",
		canJump: false,
		isCurrent: true,
	},
]

const collapsedItems: BreadcrumbItem[] = [
	{
		key: "home",
		label: "Home",
		to: "/mock/home",
		canJump: true,
		icon: <HomeIcon />,
	},
	{
		key: "lv1",
		label: "Level 1",
		to: "/mock/level-1",
		canJump: true,
	},
	{
		key: "lv2",
		label: "Level 2",
		to: "/mock/level-1/level-2",
		canJump: true,
	},
	{
		key: "lv3",
		label: "Level 3",
		to: "/mock/level-1/level-2/level-3",
		canJump: true,
	},
	{
		key: "lv4",
		label: "Level 4",
		to: "/mock/level-1/level-2/level-3/level-4",
		canJump: true,
	},
	{
		key: "lv5",
		label: "Level 5",
		to: "/mock/level-1/level-2/level-3/level-4/level-5",
		canJump: false,
	},
	{
		key: "current",
		label: "Current Page",
		to: "/mock/level-1/level-2/level-3/level-4/level-5/current",
		canJump: false,
		isCurrent: true,
	},
]

const thresholdItems: BreadcrumbItem[] = [
	{
		key: "home",
		label: "Home",
		to: "/mock/home",
		canJump: true,
		icon: <HomeIcon />,
	},
	{
		key: "a",
		label: "Section A",
		to: "/mock/a",
		canJump: true,
	},
	{
		key: "b",
		label: "Section B",
		to: "/mock/a/b",
		canJump: true,
	},
	{
		key: "c",
		label: "Section C",
		to: "/mock/a/b/c",
		canJump: true,
	},
	{
		key: "d",
		label: "Section D",
		to: "/mock/a/b/c/d",
		canJump: false,
		isCurrent: true,
	},
]

const longLabelItems: BreadcrumbItem[] = [
	{
		key: "home",
		label: "Home",
		to: "/mock/home",
		canJump: true,
		icon: <HomeIcon />,
	},
	{
		key: "document-library",
		label: "Document Library and Internal Knowledge Base",
		to: "/mock/document-library",
		canJump: true,
	},
	{
		key: "approval-workflow",
		label: "Approval Workflow Configuration for Regional Operations",
		to: "/mock/document-library/approval-workflow",
		canJump: true,
	},
	{
		key: "detail",
		label: "Detail Preview",
		to: "/mock/document-library/approval-workflow/detail",
		canJump: false,
		isCurrent: true,
	},
]

const minimalItems: BreadcrumbItem[] = [
	{
		key: "home",
		label: "Home",
		to: "/mock/home",
		canJump: true,
		icon: <HomeIcon />,
	},
	{
		key: "current",
		label: "Breadcrumb",
		to: "/mock/breadcrumb",
		canJump: false,
		isCurrent: true,
	},
]

const meta = {
	title: "Components/Breadcrumb",
	component: Breadcrumb,
	tags: ["autodocs"],
	render: (args) => <StoryPreview {...args} />,
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"Breadcrumb component demo with mock navigation only. Clicking items updates the action text in the preview and does not change the real browser path.",
			},
		},
	},
	argTypes: {
		onNavigate: { action: "navigate" },
		className: { control: false },
	},
} satisfies Meta<typeof Breadcrumb>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
	args: {
		items: basicItems,
	},
}

export const NonJump: Story = {
	args: {
		items: nonJumpItems,
	},
	parameters: {
		docs: {
			description: {
				story: "Shows items with `canJump=false` and the current page state.",
			},
		},
	},
}

export const NoLinkItem: Story = {
	args: {
		items: noLinkItems,
	},
	parameters: {
		docs: {
			description: {
				story: "Shows label-only breadcrumb items without `to`.",
			},
		},
	},
}

export const HiddenItem: Story = {
	args: {
		items: hiddenItems,
	},
	parameters: {
		docs: {
			description: {
				story: "Shows hidden breadcrumb items that are passed in but not rendered.",
			},
		},
	},
}

export const Collapsed: Story = {
	args: {
		items: collapsedItems,
		maxVisible: 5,
	},
	parameters: {
		docs: {
			description: {
				story: 'Shows collapsed middle items with "..." when the path exceeds `maxVisible`.',
			},
		},
	},
}

export const CollapseBoundary: Story = {
	args: {
		items: thresholdItems,
		maxVisible: 5,
	},
	parameters: {
		docs: {
			description: {
				story: "Shows the boundary case where item count equals `maxVisible`, so it should not collapse.",
			},
		},
	},
}

export const LongLabel: Story = {
	args: {
		items: longLabelItems,
	},
	parameters: {
		docs: {
			description: {
				story: "Shows long labels to validate spacing and layout behavior.",
			},
		},
	},
}

export const Minimal: Story = {
	args: {
		items: minimalItems,
	},
}
