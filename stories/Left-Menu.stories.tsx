import type { Meta, StoryObj } from "@storybook/react-vite"
import {
	Archive,
	BarChart3,
	Bell,
	BookOpen,
	BriefcaseBusiness,
	ChevronLeft,
	ChevronRight,
	CircleHelp,
	FileText,
	Home,
	LayoutDashboard,
	LifeBuoy,
	LockKeyhole,
	PanelLeft,
	Search,
	Settings,
	ShieldCheck,
	UserRound,
	UsersRound,
} from "lucide-react"
import { type ReactNode, useMemo, useState } from "react"
import type { LeftMenuItem, LeftMenuProps } from "../app/features/ui/Left-Menu"
import { LeftMenu } from "../app/features/ui/Left-Menu"

function StoryShell({
	args,
	width = "280px",
	canToggleCollapse = true,
}: {
	args: LeftMenuProps
	width?: string
	canToggleCollapse?: boolean
}) {
	const [lastAction, setLastAction] = useState("No interaction yet")
	const [collapsed, setCollapsed] = useState(Boolean(args.sidebarCollapsed))

	const items = useMemo<LeftMenuItem[]>(() => {
		return args.items.map((item) => {
			if (item.type === "link" || item.type === "action") {
				return {
					...item,
					onClick: () => {
						setLastAction(item.label)
						item.onClick?.()
					},
				}
			}

			if (item.type === "group") {
				return {
					...item,
					children: item.children.map((child) => ({
						...child,
						onClick: () => {
							setLastAction(child.label)
							child.onClick?.()
						},
					})),
				}
			}

			return item
		})
	}, [args.items])

	return (
		<div className={`vc-left-menu-story${args.theme === "dark" ? " is-dark" : ""}`}>
			<div className="vc-left-menu-story__layout">
				<aside className="vc-left-menu-story__sidebar" style={{ width }}>
					<div className="vc-left-menu-story__header">
						<div className="vc-left-menu-story__brand">
							<LayoutDashboard size={18} aria-hidden="true" />
							<span>Workbench</span>
						</div>

						{canToggleCollapse ? (
							<button
								type="button"
								className="vc-left-menu-story__toggle"
								aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
								onClick={() => setCollapsed((prev) => !prev)}
							>
								{collapsed ? (
									<ChevronRight size={16} aria-hidden="true" />
								) : (
									<ChevronLeft size={16} aria-hidden="true" />
								)}
							</button>
						) : null}
					</div>

					<LeftMenu {...args} items={items} sidebarCollapsed={collapsed} />
				</aside>

				<div className="vc-left-menu-story__status">
					<strong>Last action</strong>
					<span>{lastAction}</span>
				</div>
			</div>

			<style>{`
				.vc-left-menu-story {
					--vc-left-menu-story-bg: var(--vc-color-background-primary, #ffffff);
					--vc-left-menu-story-surface: var(--vc-color-surface, #ffffff);
					--vc-left-menu-story-border: var(--vc-color-border, #e5e7eb);
					--vc-left-menu-story-text: var(--vc-text, #111827);
					--vc-left-menu-story-muted: var(--vc-text-subtle, #6b7280);

					display: block;
					min-height: 520px;
					padding: 20px;
					background: var(--vc-left-menu-story-bg);
					color: var(--vc-left-menu-story-text);
				}

				.vc-left-menu-story.is-dark {
					--vc-left-menu-story-bg: #111315;
					--vc-left-menu-story-surface: #171a1d;
					--vc-left-menu-story-border: rgba(255, 255, 255, 0.14);
					--vc-left-menu-story-text: #f5f7fa;
					--vc-left-menu-story-muted: rgba(245, 247, 250, 0.68);
				}

				.vc-left-menu-story__layout {
					display: flex;
					align-items: flex-start;
					gap: 16px;
				}

				.vc-left-menu-story__sidebar {
					display: flex;
					flex-direction: column;
					gap: 12px;
					min-height: 440px;
					padding: 12px 8px;
					border: 1px solid var(--vc-left-menu-story-border);
					border-radius: 8px;
					background: var(--vc-left-menu-story-surface);
				}

				.vc-left-menu-story__header {
					display: flex;
					align-items: center;
					justify-content: space-between;
					gap: 8px;
					padding: 0 8px;
					min-height: 32px;
				}

				.vc-left-menu-story__brand {
					display: inline-flex;
					align-items: center;
					gap: 8px;
					min-width: 0;
					font-size: 13px;
					font-weight: 700;
					white-space: nowrap;
				}

				.vc-left-menu-story__toggle,
				.vc-left-menu-story__custom-action {
					display: inline-flex;
					align-items: center;
					justify-content: center;
					border: 1px solid var(--vc-left-menu-story-border);
					border-radius: 6px;
					background: transparent;
					color: inherit;
					cursor: pointer;
				}

				.vc-left-menu-story__toggle {
					width: 28px;
					height: 28px;
					flex: 0 0 auto;
				}

				.vc-left-menu-story__status {
					display: grid;
					gap: 4px;
					min-width: 180px;
					padding: 12px;
					border: 1px solid var(--vc-left-menu-story-border);
					border-radius: 8px;
					background: var(--vc-left-menu-story-surface);
					font-size: 13px;
				}

				.vc-left-menu-story__status span,
				.vc-left-menu-story__section-label {
					color: var(--vc-left-menu-story-muted);
				}

				.vc-left-menu-story__section-label {
					padding: 10px 12px 4px;
					font-size: 11px;
					font-weight: 700;
					text-transform: uppercase;
				}

				.vc-left-menu-story__custom-action {
					width: 100%;
					min-height: 32px;
					gap: 8px;
					padding: 0 12px;
					font: inherit;
					font-size: 12px;
					font-weight: 600;
					justify-content: flex-start;
				}

				.vc-left-menu-story__divider {
					height: 1px;
					margin: 6px 12px;
					background: var(--vc-left-menu-story-border);
				}

				@media (max-width: 720px) {
					.vc-left-menu-story__layout {
						flex-direction: column;
					}

					.vc-left-menu-story__sidebar {
						width: 100% !important;
					}
				}
			`}</style>
		</div>
	)
}

const icon = (node: ReactNode) => node

const sectionLabel = (label: string) => <div className="vc-left-menu-story__section-label">{label}</div>

const customSupportAction = (
	<button type="button" className="vc-left-menu-story__custom-action">
		<LifeBuoy size={16} aria-hidden="true" />
		<span>Contact Support</span>
	</button>
)

const fullNavigationItems: LeftMenuItem[] = [
	{
		id: "main-section",
		type: "custom",
		render: sectionLabel("Main"),
	},
	{
		id: "dashboard",
		type: "link",
		label: "Dashboard",
		icon: icon(<Home size={16} />),
		href: "/mock/dashboard",
		active: true,
	},
	{
		id: "projects",
		type: "link",
		label: "Projects",
		icon: icon(<BriefcaseBusiness size={16} />),
		href: "/mock/projects",
	},
	{
		id: "reports",
		type: "group",
		label: "Reports",
		icon: icon(<BarChart3 size={16} />),
		defaultExpanded: true,
		children: [
			{
				id: "daily-report",
				type: "link",
				label: "Daily Report",
				icon: icon(<FileText size={16} />),
				href: "/mock/reports/daily",
			},
			{
				id: "weekly-report",
				type: "action",
				label: "Weekly Report",
				icon: icon(<BookOpen size={16} />),
			},
			{
				id: "archived-report",
				type: "action",
				label: "Archived Report",
				icon: icon(<Archive size={16} />),
				disabled: true,
			},
		],
	},
	{
		id: "admin-section",
		type: "custom",
		render: sectionLabel("Admin"),
	},
	{
		id: "users",
		type: "group",
		label: "Users",
		icon: icon(<UsersRound size={16} />),
		children: [
			{
				id: "members",
				type: "action",
				label: "Members",
				icon: icon(<UserRound size={16} />),
			},
			{
				id: "permissions",
				type: "action",
				label: "Permissions",
				icon: icon(<ShieldCheck size={16} />),
				active: true,
			},
			{
				id: "hidden-role",
				type: "action",
				label: "Hidden Role",
				visible: false,
			},
		],
	},
	{
		id: "settings",
		type: "action",
		label: "Settings",
		icon: icon(<Settings size={16} />),
	},
	{
		id: "disabled",
		type: "action",
		label: "Disabled Item",
		icon: icon(<LockKeyhole size={16} />),
		disabled: true,
	},
]

const stateItems: LeftMenuItem[] = [
	{
		id: "default-link",
		type: "link",
		label: "Default Link",
		icon: icon(<Home size={16} />),
		href: "/mock/default",
	},
	{
		id: "action",
		type: "action",
		label: "Action Button",
		icon: icon(<Bell size={16} />),
	},
	{
		id: "active-link",
		type: "link",
		label: "Active Link",
		icon: icon(<BarChart3 size={16} />),
		active: true,
		href: "/mock/active",
	},
	{
		id: "disabled-link",
		type: "link",
		label: "Disabled Link",
		icon: icon(<LockKeyhole size={16} />),
		disabled: true,
		href: "/mock/disabled",
	},
	{
		id: "hidden-action",
		type: "action",
		label: "Hidden Action",
		icon: icon(<CircleHelp size={16} />),
		visible: false,
	},
]

const groupItems: LeftMenuItem[] = [
	{
		id: "expanded-group",
		type: "group",
		label: "Expanded Group",
		icon: icon(<PanelLeft size={16} />),
		defaultExpanded: true,
		children: [
			{
				id: "group-link",
				type: "link",
				label: "Child Link",
				href: "/mock/group/link",
			},
			{
				id: "group-action",
				type: "action",
				label: "Child Action",
			},
			{
				id: "group-active",
				type: "action",
				label: "Active Child",
				active: true,
			},
			{
				id: "group-disabled",
				type: "action",
				label: "Disabled Child",
				disabled: true,
			},
			{
				id: "group-hidden",
				type: "action",
				label: "Hidden Child",
				visible: false,
			},
		],
	},
	{
		id: "collapsed-group",
		type: "group",
		label: "Collapsed Group",
		icon: icon(<Archive size={16} />),
		children: [
			{
				id: "collapsed-action",
				type: "action",
				label: "Nested Action",
			},
		],
	},
	{
		id: "empty-group",
		type: "group",
		label: "Empty Group",
		icon: icon(<BookOpen size={16} />),
		children: [],
	},
	{
		id: "disabled-group",
		type: "group",
		label: "Disabled Group",
		icon: icon(<LockKeyhole size={16} />),
		disabled: true,
		children: [
			{
				id: "disabled-group-child",
				type: "action",
				label: "Unavailable Child",
			},
		],
	},
]

const customItems: LeftMenuItem[] = [
	{
		id: "search",
		type: "custom",
		render: (
			<button type="button" className="vc-left-menu-story__custom-action">
				<Search size={16} aria-hidden="true" />
				<span>Search menu</span>
			</button>
		),
	},
	{
		id: "divider",
		type: "custom",
		render: <div className="vc-left-menu-story__divider" />,
	},
	{
		id: "knowledge",
		type: "link",
		label: "Knowledge Base",
		icon: icon(<BookOpen size={16} />),
		href: "/mock/knowledge",
		active: true,
	},
	{
		id: "support",
		type: "custom",
		render: customSupportAction,
	},
	{
		id: "hidden-custom",
		type: "custom",
		render: sectionLabel("Hidden"),
		visible: false,
	},
]

const meta = {
	title: "Components/Left Menu",
	component: LeftMenu,
	tags: ["autodocs"],
	render: (args) => <StoryShell args={args} />,
	parameters: {
		layout: "fullscreen",
		docs: {
			description: {
				component:
					"LeftMenu stories cover sidebar navigation links, actions, expandable groups, custom rows, active and disabled states, hidden items, light and dark themes, and collapsed behavior with or without labels.",
			},
		},
	},
	argTypes: {
		theme: {
			control: "inline-radio",
			options: ["light", "dark"],
		},
		sidebarCollapsed: { control: "boolean" },
		showLabelWhenCollapsed: { control: "boolean" },
		items: { control: false },
		className: { control: false },
	},
	args: {
		theme: "light",
		ariaLabel: "Story left menu",
		sidebarCollapsed: false,
		showLabelWhenCollapsed: true,
	},
} satisfies Meta<typeof LeftMenu>

export default meta

type Story = StoryObj<typeof meta>

export const FullNavigation: Story = {
	args: {
		items: fullNavigationItems,
	},
}

export const DarkTheme: Story = {
	args: {
		theme: "dark",
		items: fullNavigationItems,
	},
}

export const LinkAndActionStates: Story = {
	args: {
		items: stateItems,
	},
	parameters: {
		docs: {
			description: {
				story: "Shows link, action, active, disabled, and hidden item behavior.",
			},
		},
	},
}

export const Groups: Story = {
	args: {
		items: groupItems,
	},
	parameters: {
		docs: {
			description: {
				story:
					"Shows expanded, collapsed, empty, disabled, active child, disabled child, and hidden child group states.",
			},
		},
	},
}

export const CustomRows: Story = {
	args: {
		items: customItems,
	},
	parameters: {
		docs: {
			description: {
				story: "Shows custom render rows mixed with standard menu links, including hidden custom items.",
			},
		},
	},
}

export const CollapsedWithLabels: Story = {
	args: {
		items: fullNavigationItems,
		sidebarCollapsed: true,
		showLabelWhenCollapsed: true,
	},
	parameters: {
		docs: {
			description: {
				story: "Shows the collapsed sidebar mode that keeps labels visible.",
			},
		},
	},
}

export const CollapsedIconOnly: Story = {
	args: {
		items: fullNavigationItems,
		sidebarCollapsed: true,
		showLabelWhenCollapsed: false,
	},
	render: (args) => <StoryShell args={args} width="88px" />,
	parameters: {
		docs: {
			description: {
				story: "Shows the collapsed sidebar mode that hides labels and exposes item names through aria-label.",
			},
		},
	},
}

export const NarrowSidebar: Story = {
	args: {
		items: fullNavigationItems,
	},
	render: (args) => <StoryShell args={args} width="220px" canToggleCollapse={false} />,
	parameters: {
		docs: {
			description: {
				story: "Shows a narrower sidebar width with longer labels and expanded groups.",
			},
		},
	},
}
