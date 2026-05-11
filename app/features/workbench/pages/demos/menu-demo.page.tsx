import { useCallback, useMemo, useState } from "react"

import Menu, { type MenuItem } from "@/features/ui/Menu"

type DemoTab = "header-action" | "header-menu-action" | "link-submenu-action" | "full-navigation"

type DemoEvent = {
	id: number
	message: string
}

const MAX_LOGS = 12

const DemoIcon = ({ label }: { label: string }) => {
	return <span aria-hidden="true">{label}</span>
}

export default function MenuDemoPage() {
	const [theme, setTheme] = useState<"light" | "dark">("light")
	const [activeTab, setActiveTab] = useState<DemoTab>("full-navigation")
	const [logs, setLogs] = useState<DemoEvent[]>([{ id: 0, message: "Menu demo ready" }])
	const [fullMenuSidebarOpen, setFullMenuSidebarOpen] = useState(false)
	const [headerActionActiveId, setHeaderActionActiveId] = useState<string>("focus")
	const [headerMenuActiveId, setHeaderMenuActiveId] = useState<string>("selected")
	const [submenuActionActiveId, setSubmenuActionActiveId] = useState<string>("active")

	const addLog = useCallback((message: string) => {
		setLogs((prev) => [{ id: Date.now() + Math.random(), message }, ...prev].slice(0, MAX_LOGS))
	}, [])

	const headerActionItems = useMemo<MenuItem[]>(() => {
		return [
			{
				id: "default",
				type: "header-action",
				ariaLabel: "Header action default",
				icon: <DemoIcon label="□" />,
				active: headerActionActiveId === "default",
				onClick: () => {
					setHeaderActionActiveId("default")
					addLog("Header Action: Default")
				},
			},
			{
				id: "hover",
				type: "header-action",
				ariaLabel: "Header action hover",
				icon: <DemoIcon label="□" />,
				active: headerActionActiveId === "hover",
				onClick: () => {
					setHeaderActionActiveId("hover")
					addLog("Header Action: Hover")
				},
			},
			{
				id: "focus",
				type: "header-action",
				ariaLabel: "Header action focus",
				icon: <DemoIcon label="□" />,
				active: headerActionActiveId === "focus",
				onClick: () => {
					setHeaderActionActiveId("focus")
					addLog("Header Action: Focus")
				},
			},
			{
				id: "active",
				type: "header-action",
				ariaLabel: "Header action active",
				icon: <DemoIcon label="□" />,
				active: headerActionActiveId === "active",
				onClick: () => {
					setHeaderActionActiveId("active")
					addLog("Header Action: Active")
				},
			},
			{
				id: "disabled",
				type: "header-action",
				ariaLabel: "Header action disabled",
				icon: <DemoIcon label="□" />,
				disabled: true,
			},
		]
	}, [addLog, headerActionActiveId])

	const headerMenuActionItems = useMemo<MenuItem[]>(() => {
		return [
			{
				id: "default",
				type: "link",
				label: "Link",
				active: headerMenuActiveId === "default",
				onClick: () => {
					setHeaderMenuActiveId("default")
					addLog("Header Menu Action: Default")
				},
			},
			{
				id: "hover",
				type: "link",
				label: "Link",
				active: headerMenuActiveId === "hover",
				onClick: () => {
					setHeaderMenuActiveId("hover")
					addLog("Header Menu Action: Hover")
				},
			},
			{
				id: "focus",
				type: "link",
				label: "Link",
				active: headerMenuActiveId === "focus",
				onClick: () => {
					setHeaderMenuActiveId("focus")
					addLog("Header Menu Action: Focus")
				},
			},
			{
				id: "group-default",
				type: "group",
				label: "Link",
				active: headerMenuActiveId === "group-default",
				children: [
					{
						id: "group-default-1",
						type: "link",
						label: "Link",
						onClick: () => addLog("Header Menu Group: Item 1"),
					},
					{
						id: "group-default-2",
						type: "link",
						label: "Link",
						onClick: () => addLog("Header Menu Group: Item 2"),
					},
					{
						id: "group-default-3",
						type: "link",
						label: "Link",
						onClick: () => addLog("Header Menu Group: Item 3"),
					},
				],
			},
			{
				id: "disabled",
				type: "link",
				label: "Link",
				disabled: true,
			},
			{
				id: "selected",
				type: "link",
				label: "Link",
				active: headerMenuActiveId === "selected",
				onClick: () => {
					setHeaderMenuActiveId("selected")
					addLog("Header Menu Action: Selected")
				},
			},
		]
	}, [addLog, headerMenuActiveId])

	const linkSubmenuActionItems = useMemo<MenuItem[]>(() => {
		return [
			{
				id: "submenu-only",
				type: "group",
				label: "Link",
				active: true,
				children: [
					{
						id: "submenu-default",
						type: "action",
						label: "Link",
						onClick: () => {
							setSubmenuActionActiveId("default")
							addLog("Link Sub-menu Action: Default")
						},
					},
					{
						id: "submenu-hover",
						type: "action",
						label: "Link",
						onClick: () => {
							setSubmenuActionActiveId("hover")
							addLog("Link Sub-menu Action: Hover")
						},
					},
					{
						id: "submenu-focus",
						type: "action",
						label: "Label",
						onClick: () => {
							setSubmenuActionActiveId("focus")
							addLog("Link Sub-menu Action: Focus")
						},
					},
					{
						id: "submenu-active",
						type: "action",
						label: "Link",
						onClick: () => {
							setSubmenuActionActiveId("active")
							addLog("Link Sub-menu Action: Active")
						},
					},
					{
						id: "submenu-disabled",
						type: "action",
						label: "Link",
						disabled: true,
					},
				],
			},
		]
	}, [addLog])

	const fullNavigationItems = useMemo<MenuItem[]>(() => {
		return [
			{
				id: "hamburger",
				type: "hamburger",
				ariaLabel: fullMenuSidebarOpen ? "Close menu" : "Open menu",
				active: fullMenuSidebarOpen,
				onClick: () => {
					setFullMenuSidebarOpen((prev) => !prev)
					addLog(fullMenuSidebarOpen ? "Full Navigation: Close menu" : "Full Navigation: Open menu")
				},
			},
			{
				id: "home",
				type: "link",
				label: "Home",
				onClick: () => addLog("Full Navigation: Home"),
			},
			{
				id: "menu-demo",
				type: "link",
				label: "Menu Demo",
				active: true,
				onClick: () => addLog("Full Navigation: Menu Demo"),
			},
			{
				id: "reports",
				type: "group",
				label: "Reports",
				children: [
					{
						id: "daily-report",
						type: "link",
						label: "Daily Report",
						onClick: () => addLog("Full Navigation: Daily Report"),
					},
					{
						id: "weekly-report",
						type: "link",
						label: "Weekly Report",
						onClick: () => addLog("Full Navigation: Weekly Report"),
					},
					{
						id: "export-report",
						type: "action",
						label: "Export Report",
						onClick: () => addLog("Full Navigation: Export Report"),
					},
				],
			},
			{
				id: "management",
				type: "group",
				label: "Management",
				children: [
					{
						id: "users",
						type: "action",
						label: "Manage Users",
						onClick: () => addLog("Full Navigation: Manage Users"),
					},
					{
						id: "roles",
						type: "action",
						label: "Manage Roles",
						onClick: () => addLog("Full Navigation: Manage Roles"),
					},
				],
			},
			{
				id: "notify",
				type: "header-action",
				ariaLabel: "Notifications",
				icon: <DemoIcon label="🔔" />,
				onClick: () => addLog("Full Navigation: Notifications"),
			},
			{
				id: "help",
				type: "header-action",
				ariaLabel: "Help",
				icon: <DemoIcon label="?" />,
				onClick: () => addLog("Full Navigation: Help"),
			},
			{
				id: "settings",
				type: "header-action",
				ariaLabel: "Settings",
				icon: <DemoIcon label="⚙" />,
				onClick: () => addLog("Full Navigation: Settings"),
			},
			{
				id: "profile",
				type: "header-action",
				ariaLabel: "Profile",
				icon: <DemoIcon label="👤" />,
				onClick: () => addLog("Full Navigation: Profile"),
			},
		]
	}, [addLog, fullMenuSidebarOpen])

	const tabs = useMemo(
		() =>
			[
				{ id: "header-action", label: "Header Action" },
				{ id: "header-menu-action", label: "Header Menu Action" },
				{ id: "link-submenu-action", label: "Link Sub-menu Action" },
				{ id: "full-navigation", label: "Full Navigation" },
			] satisfies Array<{ id: DemoTab; label: string }>,
		[]
	)

	return (
		<div className="vc-menu-demo-page">
			<header className="vc-menu-demo-page__header">
				<div className="vc-menu-demo-page__header-content">
					<h1 className="vc-menu-demo-page__title">Menu Demo</h1>
					<p className="vc-menu-demo-page__description">
						Test each menu variation separately to match the design behavior more closely.
					</p>
				</div>

				<div className="vc-menu-demo-page__toolbar">
					<button type="button" className="vc-menu-demo-page__toolbar-button" onClick={() => setTheme("light")}>
						Light
					</button>
					<button type="button" className="vc-menu-demo-page__toolbar-button" onClick={() => setTheme("dark")}>
						Dark
					</button>
					<button
						type="button"
						className="vc-menu-demo-page__toolbar-button"
						onClick={() => setLogs([{ id: 0, message: "Logs cleared" }])}
					>
						Clear Log
					</button>
				</div>
			</header>

			<section className="vc-menu-demo-page__section">
				<div className="vc-menu-demo-page__tabs" role="tablist" aria-label="Menu demo sections">
					{tabs.map((tab) => {
						const isActive = activeTab === tab.id

						return (
							<button
								key={tab.id}
								type="button"
								role="tab"
								aria-selected={isActive}
								className={`vc-menu-demo-page__tab${isActive ? " is-active" : ""}`}
								onClick={() => setActiveTab(tab.id)}
							>
								{tab.label}
							</button>
						)
					})}
				</div>
			</section>

			{activeTab === "header-action" ? (
				<section className="vc-menu-demo-page__section">
					<h2 className="vc-menu-demo-page__section-title">Header Action</h2>
					<div className="vc-menu-demo-page__surface vc-menu-demo-page__surface--compact">
						<Menu theme={theme} ariaLabel="Header action demo" items={headerActionItems} />
					</div>
				</section>
			) : null}

			{activeTab === "header-menu-action" ? (
				<section className="vc-menu-demo-page__section">
					<h2 className="vc-menu-demo-page__section-title">Header Menu Action</h2>
					<div className="vc-menu-demo-page__surface">
						<Menu theme={theme} ariaLabel="Header menu action demo" items={headerMenuActionItems} />
					</div>
				</section>
			) : null}

			{activeTab === "link-submenu-action" ? (
				<section className="vc-menu-demo-page__section">
					<h2 className="vc-menu-demo-page__section-title">Link Sub-menu Action</h2>
					<div className="vc-menu-demo-page__surface vc-menu-demo-page__surface--narrow vc-menu-demo-page__surface--with-dropdown-space">
						<Menu theme={theme} ariaLabel="Link sub-menu action demo" items={linkSubmenuActionItems} />
					</div>
				</section>
			) : null}

			{activeTab === "full-navigation" ? (
				<section className="vc-menu-demo-page__section">
					<h2 className="vc-menu-demo-page__section-title">Full Navigation Example</h2>
					<div className="vc-menu-demo-page__surface vc-menu-demo-page__surface--with-dropdown-space">
						<Menu
							theme={theme}
							ariaLabel="Full navigation demo"
							logo={
								<div className="vc-menu-demo-page__logo">
									<span>Workbench</span>
								</div>
							}
							items={fullNavigationItems}
						/>
					</div>
				</section>
			) : null}

			<section className="vc-menu-demo-page__grid">
				<div className="vc-menu-demo-page__card">
					<h3 className="vc-menu-demo-page__card-title">Current State</h3>

					<div className="vc-menu-demo-page__state-list">
						<div className="vc-menu-demo-page__state-row">
							<span>Theme</span>
							<strong>{theme}</strong>
						</div>
						<div className="vc-menu-demo-page__state-row">
							<span>Active Section</span>
							<strong>{tabs.find((tab) => tab.id === activeTab)?.label}</strong>
						</div>
						<div className="vc-menu-demo-page__state-row">
							<span>Sidebar</span>
							<strong>{fullMenuSidebarOpen ? "Open" : "Closed"}</strong>
						</div>
						<div className="vc-menu-demo-page__state-row">
							<span>Submenu State</span>
							<strong>{submenuActionActiveId}</strong>
						</div>
					</div>
				</div>

				<div className="vc-menu-demo-page__card">
					<h3 className="vc-menu-demo-page__card-title">Event Log</h3>

					<div className="vc-menu-demo-page__log-list">
						{logs.map((log) => (
							<div key={log.id} className="vc-menu-demo-page__log-item">
								{log.message}
							</div>
						))}
					</div>
				</div>
			</section>

			<style>{`
				.vc-menu-demo-page {
					position: relative;
					display: flex;
					flex-direction: column;
					gap: 1rem;
					width: 100%;
					overflow: visible;
				}

				.vc-menu-demo-page__header {
					display: flex;
					align-items: flex-start;
					justify-content: space-between;
					gap: 1rem;
					flex-wrap: wrap;
					overflow: visible;
				}

				.vc-menu-demo-page__header-content {
					display: flex;
					flex-direction: column;
					gap: 0.25rem;
				}

				.vc-menu-demo-page__title {
					margin: 0;
					font-size: 1.75rem;
					line-height: 1.2;
					font-weight: 600;
				}

				.vc-menu-demo-page__description {
					margin: 0;
					max-width: 48rem;
					font-size: 0.95rem;
					line-height: 1.5;
					opacity: 0.8;
				}

				.vc-menu-demo-page__toolbar {
					display: inline-flex;
					align-items: center;
					gap: 0.5rem;
					flex-wrap: wrap;
				}

				.vc-menu-demo-page__toolbar-button,
				.vc-menu-demo-page__tab {
					display: inline-flex;
					align-items: center;
					justify-content: center;
					height: 2.25rem;
					padding: 0 0.875rem;
					border: 1px solid rgba(0, 0, 0, 0.12);
					border-radius: 0.5rem;
					background: #ffffff;
					color: inherit;
					font: inherit;
					cursor: pointer;
					transition:
						background-color 140ms ease,
						border-color 140ms ease,
						color 140ms ease;
				}

				.vc-menu-demo-page__toolbar-button:hover,
				.vc-menu-demo-page__tab:hover {
					background: rgba(0, 0, 0, 0.03);
				}

				.vc-menu-demo-page__tab.is-active {
					border-color: #2563eb;
					color: #2563eb;
					background: rgba(37, 99, 235, 0.05);
				}

				.vc-menu-demo-page__section {
					position: relative;
					display: flex;
					flex-direction: column;
					gap: 0.5rem;
					overflow: visible;
					z-index: 2;
				}

				.vc-menu-demo-page__section-title,
				.vc-menu-demo-page__card-title {
					margin: 0;
					font-size: 1rem;
					line-height: 1.3;
					font-weight: 600;
				}

				.vc-menu-demo-page__tabs {
					display: flex;
					flex-wrap: wrap;
					gap: 0.5rem;
				}

				.vc-menu-demo-page__surface,
				.vc-menu-demo-page__card {
					padding: 1rem;
					border: 1px solid rgba(0, 0, 0, 0.08);
					border-radius: 0.875rem;
					background: rgba(0, 0, 0, 0.02);
					position: relative;
				}

				.vc-menu-demo-page__surface {
					overflow: visible;
					z-index: 20;
				}

				.vc-menu-demo-page__surface--compact {
					max-width: 20rem;
				}

				.vc-menu-demo-page__surface--narrow {
					max-width: 14rem;
				}

				.vc-menu-demo-page__surface--with-dropdown-space {
					padding-bottom: 5.5rem;
				}

				.vc-menu-demo-page__grid {
					position: relative;
					display: grid;
					grid-template-columns: repeat(2, minmax(0, 1fr));
					gap: 1rem;
					overflow: visible;
					z-index: 1;
				}

				.vc-menu-demo-page__card {
					z-index: 1;
				}

				.vc-menu-demo-page__state-list {
					display: flex;
					flex-direction: column;
					gap: 0.5rem;
				}

				.vc-menu-demo-page__state-row {
					display: flex;
					align-items: center;
					justify-content: space-between;
					gap: 1rem;
					padding-bottom: 0.5rem;
					border-bottom: 1px solid rgba(0, 0, 0, 0.08);
				}

				.vc-menu-demo-page__log-list {
					display: flex;
					flex-direction: column;
					gap: 0.5rem;
					max-height: 18rem;
					overflow: auto;
				}

				.vc-menu-demo-page__log-item {
					padding: 0.625rem 0.75rem;
					border: 1px solid rgba(0, 0, 0, 0.08);
					border-radius: 0.5rem;
					background: rgba(255, 255, 255, 0.8);
					font-size: 0.875rem;
					line-height: 1.4;
				}

				.vc-menu-demo-page__logo {
					display: inline-flex;
					align-items: center;
					gap: 0.5rem;
					font-weight: 600;
					white-space: nowrap;
				}

				@media (max-width: 960px) {
					.vc-menu-demo-page__grid {
						grid-template-columns: 1fr;
					}
				}
			`}</style>
		</div>
	)
}
