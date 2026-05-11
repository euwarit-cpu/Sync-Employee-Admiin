import type { Meta, StoryObj } from "@storybook/react-vite"
import { Bell, CircleHelp, LayoutDashboard, Search, Settings, UserRound } from "lucide-react"
import { useMemo, useState } from "react"
import type { MenuItem, MenuProps } from "../app/features/ui/Menu"
import { Menu } from "../app/features/ui/Menu"

function StoryShell({
	args,
	width = "100%",
	withDropdownSpace = false,
}: {
	args: MenuProps
	width?: string
	withDropdownSpace?: boolean
}) {
	const [lastAction, setLastAction] = useState("No interaction yet")
	const [sidebarOpen, setSidebarOpen] = useState(false)

	const items = useMemo<MenuItem[]>(() => {
		return args.items.map((item) => {
			if (item.type === "hamburger") {
				return {
					...item,
					active: sidebarOpen,
					ariaLabel: sidebarOpen ? "Close menu" : (item.ariaLabel ?? "Open menu"),
					onClick: () => {
						setSidebarOpen((prev) => !prev)
						setLastAction(sidebarOpen ? "Close menu" : "Open menu")
						item.onClick?.()
					},
				}
			}

			if (item.type === "link" || item.type === "action" || item.type === "header-action") {
				return {
					...item,
					onClick: () => {
						setLastAction(item.type === "header-action" ? item.ariaLabel : item.label)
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
	}, [args.items, sidebarOpen])

	return (
		<div
			style={{
				display: "grid",
				gap: "12px",
				width,
				maxWidth: "1040px",
				padding: "20px",
				paddingBottom: withDropdownSpace ? "112px" : "20px",
				border: "1px solid var(--vc-color-border, #e5e7eb)",
				borderRadius: "8px",
				background: "var(--vc-color-background-primary, #ffffff)",
				overflow: "visible",
			}}
		>
			<Menu {...args} items={items} />
			<div
				style={{
					fontSize: "13px",
					color: "var(--vc-text-subtle, #6b7280)",
				}}
			>
				{lastAction}
			</div>
		</div>
	)
}

const logo = (
	<div style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontWeight: 700 }}>
		<LayoutDashboard size={18} aria-hidden="true" />
		<span>Workbench</span>
	</div>
)

const searchControl = (
	<label
		style={{
			display: "inline-flex",
			alignItems: "center",
			gap: "6px",
			height: "32px",
			paddingInline: "10px",
			border: "1px solid var(--vc-color-border, #d1d5db)",
			background: "var(--vc-color-surface, #ffffff)",
			color: "var(--vc-text-subtle, #6b7280)",
			fontSize: "12px",
		}}
	>
		<Search size={14} aria-hidden="true" />
		<input
			aria-label="Search"
			placeholder="Search"
			style={{
				width: "120px",
				border: 0,
				outline: 0,
				background: "transparent",
				color: "inherit",
				font: "inherit",
			}}
		/>
	</label>
)

const fullNavigationItems: MenuItem[] = [
	{
		id: "hamburger",
		type: "hamburger",
		ariaLabel: "Open menu",
	},
	{
		id: "dashboard",
		type: "link",
		label: "Dashboard",
		href: "/mock/dashboard",
	},
	{
		id: "projects",
		type: "link",
		label: "Projects",
		active: true,
		href: "/mock/projects",
	},
	{
		id: "reports",
		type: "group",
		label: "Reports",
		children: [
			{
				id: "daily",
				type: "link",
				label: "Daily Report",
				href: "/mock/reports/daily",
			},
			{
				id: "weekly",
				type: "link",
				label: "Weekly Report",
				href: "/mock/reports/weekly",
			},
			{
				id: "export",
				type: "action",
				label: "Export Report",
			},
			{
				id: "draft",
				type: "action",
				label: "Draft Report",
				disabled: true,
			},
		],
	},
	{
		id: "admin",
		type: "group",
		label: "Admin",
		children: [
			{
				id: "users",
				type: "action",
				label: "Users",
			},
			{
				id: "roles",
				type: "action",
				label: "Roles",
			},
		],
	},
	{
		id: "notifications",
		type: "header-action",
		ariaLabel: "Notifications",
		icon: <Bell size={16} />,
	},
	{
		id: "help",
		type: "header-action",
		ariaLabel: "Help",
		icon: <CircleHelp size={16} />,
		href: "/mock/help",
	},
	{
		id: "settings",
		type: "header-action",
		ariaLabel: "Settings",
		icon: <Settings size={16} />,
		active: true,
	},
	{
		id: "profile",
		type: "header-action",
		ariaLabel: "Profile",
		icon: <UserRound size={16} />,
	},
]

const headerActionItems: MenuItem[] = [
	{
		id: "bell",
		type: "header-action",
		ariaLabel: "Notifications",
		icon: <Bell size={16} />,
	},
	{
		id: "help",
		type: "header-action",
		ariaLabel: "Help",
		icon: <CircleHelp size={16} />,
		href: "/mock/help",
	},
	{
		id: "settings-active",
		type: "header-action",
		ariaLabel: "Settings active",
		icon: <Settings size={16} />,
		active: true,
	},
	{
		id: "profile-disabled",
		type: "header-action",
		ariaLabel: "Profile disabled",
		icon: <UserRound size={16} />,
		disabled: true,
	},
]

const linkStateItems: MenuItem[] = [
	{
		id: "link",
		type: "link",
		label: "Link",
		href: "/mock/link",
	},
	{
		id: "action",
		type: "action",
		label: "Action",
	},
	{
		id: "selected",
		type: "link",
		label: "Selected",
		active: true,
		href: "/mock/selected",
	},
	{
		id: "disabled-link",
		type: "link",
		label: "Disabled",
		disabled: true,
		href: "/mock/disabled",
	},
	{
		id: "hidden-link",
		type: "link",
		label: "Hidden",
		visible: false,
	},
]

const submenuItems: MenuItem[] = [
	{
		id: "reports",
		type: "group",
		label: "Reports",
		active: true,
		children: [
			{
				id: "daily",
				type: "link",
				label: "Daily Report",
				href: "/mock/reports/daily",
			},
			{
				id: "weekly",
				type: "link",
				label: "Weekly Report",
				href: "/mock/reports/weekly",
			},
			{
				id: "export",
				type: "action",
				label: "Export Report",
			},
			{
				id: "disabled",
				type: "action",
				label: "Disabled Item",
				disabled: true,
			},
			{
				id: "hidden",
				type: "action",
				label: "Hidden Item",
				visible: false,
			},
		],
	},
	{
		id: "empty-group",
		type: "group",
		label: "Empty Group",
		children: [],
	},
	{
		id: "disabled-group",
		type: "group",
		label: "Disabled Group",
		disabled: true,
		children: [
			{
				id: "disabled-child",
				type: "action",
				label: "Disabled child",
			},
		],
	},
]

const customPlacementItems: MenuItem[] = [
	{
		id: "left-custom",
		type: "custom",
		placement: "left",
		render: searchControl,
	},
	{
		id: "overview",
		type: "link",
		label: "Overview",
		active: true,
	},
	{
		id: "center-custom",
		type: "custom",
		placement: "center",
		render: (
			<span style={{ paddingInline: "8px", fontSize: "12px", color: "var(--vc-text-subtle, #6b7280)" }}>
				Custom center
			</span>
		),
	},
	{
		id: "right-custom",
		type: "custom",
		placement: "right",
		render: (
			<button type="button" className="vc-menu__item vc-menu__item--link">
				<span className="vc-menu__item-label">Invite</span>
			</button>
		),
	},
]

const meta = {
	title: "Components/Menu",
	component: Menu,
	tags: ["autodocs"],
	render: (args) => <StoryShell args={args} withDropdownSpace />,
	parameters: {
		layout: "fullscreen",
		docs: {
			description: {
				component:
					"Menu component stories cover navigation links, actions, header icons, hamburger state, grouped submenus, custom slots, visibility, disabled states, themes, and narrow layout behavior.",
			},
		},
	},
	argTypes: {
		theme: {
			control: "inline-radio",
			options: ["light", "dark"],
		},
		logo: { control: false },
		items: { control: false },
		className: { control: false },
	},
	args: {
		theme: "light",
		ariaLabel: "Story menu",
	},
} satisfies Meta<typeof Menu>

export default meta

type Story = StoryObj<typeof meta>

export const FullNavigation: Story = {
	args: {
		logo,
		items: fullNavigationItems,
	},
}

export const DarkTheme: Story = {
	args: {
		logo,
		theme: "dark",
		items: fullNavigationItems,
	},
}

export const HeaderActions: Story = {
	args: {
		items: headerActionItems,
	},
	parameters: {
		docs: {
			description: {
				story: "Shows header action buttons and links with default, active, and disabled states.",
			},
		},
	},
}

export const LinkAndActionStates: Story = {
	args: {
		items: linkStateItems,
	},
	parameters: {
		docs: {
			description: {
				story: "Shows link, action, selected, disabled, and hidden item behavior.",
			},
		},
	},
}

export const Submenus: Story = {
	args: {
		items: submenuItems,
	},
	parameters: {
		docs: {
			description: {
				story:
					"Open a group to inspect submenu links, actions, disabled children, hidden children, empty groups, and disabled groups.",
			},
		},
	},
}

export const CustomPlacements: Story = {
	args: {
		logo,
		items: customPlacementItems,
	},
	parameters: {
		docs: {
			description: {
				story: "Shows custom render content placed in the left, center, and right menu regions.",
			},
		},
	},
}

export const NarrowLayout: Story = {
	args: {
		logo,
		items: fullNavigationItems,
	},
	render: (args) => <StoryShell args={args} width="360px" withDropdownSpace />,
	parameters: {
		docs: {
			description: {
				story: "Shows the responsive stacked layout used below the menu breakpoint.",
			},
		},
	},
}
