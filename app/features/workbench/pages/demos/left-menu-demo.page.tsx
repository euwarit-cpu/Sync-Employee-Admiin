import { useCallback, useMemo, useState } from "react"

import LeftMenu, { type LeftMenuItem } from "@/features/ui/Left-Menu"

type DemoEvent = {
	id: number
	message: string
}

const DemoIcon = ({ label }: { label: string }) => {
	return <span aria-hidden="true">{label}</span>
}

const MAX_LOGS = 12

export default function LeftMenuDemoPage() {
	const [theme, setTheme] = useState<"light" | "dark">("light")
	const [collapsedWithLabel, setCollapsedWithLabel] = useState(false)
	const [collapsedWithoutLabel, setCollapsedWithoutLabel] = useState(false)
	const [logs, setLogs] = useState<DemoEvent[]>([{ id: 0, message: "Left menu demo ready" }])

	const addLog = useCallback((message: string) => {
		setLogs((prev) => [{ id: Date.now() + Math.random(), message }, ...prev].slice(0, MAX_LOGS))
	}, [])

	const items = useMemo<LeftMenuItem[]>(() => {
		return [
			{
				id: "dashboard",
				type: "link",
				label: "Dashboard",
				icon: <DemoIcon label="□" />,
				active: true,
				onClick: () => addLog("Left Menu: Dashboard"),
			},
			{
				id: "simple-1",
				type: "action",
				label: "Action 1",
				icon: <DemoIcon label="□" />,
				onClick: () => addLog("Left Menu: Action 1"),
			},
			{
				id: "simple-2",
				type: "action",
				label: "Action 2",
				icon: <DemoIcon label="□" />,
				onClick: () => addLog("Left Menu: Action 2"),
			},
			{
				id: "reports",
				type: "group",
				label: "Reports",
				icon: <DemoIcon label="□" />,
				defaultExpanded: true,
				children: [
					{
						id: "daily",
						type: "action",
						label: "Daily",
						onClick: () => addLog("Left Menu: Daily"),
					},
					{
						id: "weekly",
						type: "action",
						label: "Weekly",
						onClick: () => addLog("Left Menu: Weekly"),
					},
					{
						id: "monthly",
						type: "action",
						label: "Monthly",
						onClick: () => addLog("Left Menu: Monthly"),
					},
				],
			},
			{
				id: "settings",
				type: "group",
				label: "Settings",
				icon: <DemoIcon label="□" />,
				children: [
					{
						id: "profile",
						type: "action",
						label: "Profile",
						onClick: () => addLog("Left Menu: Profile"),
					},
					{
						id: "security",
						type: "action",
						label: "Security",
						active: true,
						onClick: () => addLog("Left Menu: Security"),
					},
					{
						id: "disabled-child",
						type: "action",
						label: "Disabled Child",
						disabled: true,
					},
				],
			},
			{
				id: "disabled",
				type: "action",
				label: "Disabled",
				icon: <DemoIcon label="□" />,
				disabled: true,
			},
		]
	}, [addLog])

	return (
		<div className={`vc-left-menu-demo-page${theme === "dark" ? " is-dark" : " is-light"}`}>
			<header className="vc-left-menu-demo-page__header">
				<div>
					<h1 className="vc-left-menu-demo-page__title">Left Menu Demo</h1>
					<p className="vc-left-menu-demo-page__description">
						Vertical menu for sidebar usage with icon, label, and expandable sub-items. Includes collapsed behavior with
						and without labels.
					</p>
				</div>

				<div className="vc-left-menu-demo-page__toolbar">
					<button type="button" className="vc-left-menu-demo-page__toolbar-button" onClick={() => setTheme("light")}>
						Light
					</button>
					<button type="button" className="vc-left-menu-demo-page__toolbar-button" onClick={() => setTheme("dark")}>
						Dark
					</button>
					<button
						type="button"
						className="vc-left-menu-demo-page__toolbar-button"
						onClick={() => setLogs([{ id: 0, message: "Logs cleared" }])}
					>
						Clear Log
					</button>
				</div>
			</header>

			<section className="vc-left-menu-demo-page__examples">
				<div className="vc-left-menu-demo-page__example">
					<h2 className="vc-left-menu-demo-page__example-title">Collapsed with label</h2>

					<div className="vc-left-menu-demo-page__example-layout">
						<div
							className={`vc-left-menu-demo-page__sidebar${collapsedWithLabel ? " is-collapsed" : ""}`}
							data-theme={theme}
						>
							<div className="vc-left-menu-demo-page__sidebar-header">
								<button
									type="button"
									className="vc-left-menu-demo-page__sidebar-toggle"
									aria-label={collapsedWithLabel ? "Expand sidebar with label" : "Collapse sidebar with label"}
									onClick={() => setCollapsedWithLabel((prev) => !prev)}
								>
									☰
								</button>
								<span className="vc-left-menu-demo-page__sidebar-header-label">Sidebar</span>
							</div>

							<LeftMenu
								theme={theme}
								sidebarCollapsed={collapsedWithLabel}
								showLabelWhenCollapsed={true}
								items={items}
							/>
						</div>

						<div className="vc-left-menu-demo-page__note">When collapsed, labels are still visible.</div>
					</div>
				</div>

				<div className="vc-left-menu-demo-page__example">
					<h2 className="vc-left-menu-demo-page__example-title">Collapsed without label</h2>

					<div className="vc-left-menu-demo-page__example-layout">
						<div
							className={`vc-left-menu-demo-page__sidebar${collapsedWithoutLabel ? " is-collapsed" : ""}`}
							data-theme={theme}
						>
							<div className="vc-left-menu-demo-page__sidebar-header">
								<button
									type="button"
									className="vc-left-menu-demo-page__sidebar-toggle"
									aria-label={collapsedWithoutLabel ? "Expand sidebar without label" : "Collapse sidebar without label"}
									onClick={() => setCollapsedWithoutLabel((prev) => !prev)}
								>
									☰
								</button>
								<span className="vc-left-menu-demo-page__sidebar-header-label">Sidebar</span>
							</div>

							<LeftMenu
								theme={theme}
								sidebarCollapsed={collapsedWithoutLabel}
								showLabelWhenCollapsed={false}
								items={items}
							/>
						</div>

						<div className="vc-left-menu-demo-page__note">When collapsed, only icons remain.</div>
					</div>
				</div>
			</section>

			<section className="vc-left-menu-demo-page__layout">
				<div className="vc-left-menu-demo-page__content">
					<div className="vc-left-menu-demo-page__card">
						<h2 className="vc-left-menu-demo-page__card-title">Current State</h2>

						<div className="vc-left-menu-demo-page__state-list">
							<div className="vc-left-menu-demo-page__state-row">
								<span>Theme</span>
								<strong>{theme}</strong>
							</div>
							<div className="vc-left-menu-demo-page__state-row">
								<span>With Label Sidebar</span>
								<strong>{collapsedWithLabel ? "Collapsed" : "Expanded"}</strong>
							</div>
							<div className="vc-left-menu-demo-page__state-row">
								<span>Without Label Sidebar</span>
								<strong>{collapsedWithoutLabel ? "Collapsed" : "Expanded"}</strong>
							</div>
							<div className="vc-left-menu-demo-page__state-row">
								<span>Collapsed Mode A</span>
								<strong>Show Label</strong>
							</div>
							<div className="vc-left-menu-demo-page__state-row">
								<span>Collapsed Mode B</span>
								<strong>Hide Label</strong>
							</div>
						</div>
					</div>

					<div className="vc-left-menu-demo-page__card">
						<h2 className="vc-left-menu-demo-page__card-title">Event Log</h2>

						<div className="vc-left-menu-demo-page__log-list">
							{logs.map((log) => (
								<div key={log.id} className="vc-left-menu-demo-page__log-item">
									{log.message}
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			<style>{`
				.vc-left-menu-demo-page {
					--vc-left-menu-demo-page-bg: transparent;
					--vc-left-menu-demo-surface: #ffffff;
					--vc-left-menu-demo-border: rgba(15, 23, 42, 0.08);
					--vc-left-menu-demo-text: #111827;
					--vc-left-menu-demo-muted: rgba(17, 24, 39, 0.72);
					--vc-left-menu-demo-log-bg: #ffffff;
					--vc-left-menu-demo-button-bg: #ffffff;
					--vc-left-menu-demo-button-border: rgba(15, 23, 42, 0.12);

					display: flex;
					flex-direction: column;
					gap: 1rem;
					width: 100%;
					color: var(--vc-left-menu-demo-text);
					background: var(--vc-left-menu-demo-page-bg);
				}

				.vc-left-menu-demo-page.is-dark {
					--vc-left-menu-demo-page-bg: #111315;
					--vc-left-menu-demo-surface: #171a1d;
					--vc-left-menu-demo-border: rgba(255, 255, 255, 0.12);
					--vc-left-menu-demo-text: #f5f7fa;
					--vc-left-menu-demo-muted: rgba(245, 247, 250, 0.72);
					--vc-left-menu-demo-log-bg: #1b1f24;
					--vc-left-menu-demo-button-bg: #1b1f24;
					--vc-left-menu-demo-button-border: rgba(255, 255, 255, 0.16);
				}

				.vc-left-menu-demo-page__header {
					display: flex;
					align-items: flex-start;
					justify-content: space-between;
					gap: 1rem;
					flex-wrap: wrap;
				}

				.vc-left-menu-demo-page__title {
					margin: 0;
					font-size: 1.75rem;
					line-height: 1.2;
					font-weight: 600;
				}

				.vc-left-menu-demo-page__description {
					margin: 0.25rem 0 0;
					max-width: 48rem;
					color: var(--vc-left-menu-demo-muted);
				}

				.vc-left-menu-demo-page__toolbar {
					display: inline-flex;
					gap: 0.5rem;
					flex-wrap: wrap;
				}

				.vc-left-menu-demo-page__toolbar-button {
					display: inline-flex;
					align-items: center;
					justify-content: center;
					height: 2.25rem;
					padding: 0 0.875rem;
					border: 1px solid var(--vc-left-menu-demo-button-border);
					border-radius: 0.5rem;
					background: var(--vc-left-menu-demo-button-bg);
					color: var(--vc-left-menu-demo-text);
					cursor: pointer;
				}

				.vc-left-menu-demo-page__examples {
					display: grid;
					grid-template-columns: repeat(2, minmax(0, 1fr));
					gap: 1rem;
				}

				.vc-left-menu-demo-page__example {
					padding: 1rem;
					border: 1px solid var(--vc-left-menu-demo-border);
					border-radius: 0.875rem;
					background: var(--vc-left-menu-demo-surface);
				}

				.vc-left-menu-demo-page__example-title {
					margin: 0 0 0.75rem;
					font-size: 1rem;
					font-weight: 600;
				}

				.vc-left-menu-demo-page__example-layout {
					display: flex;
					flex-direction: column;
					gap: 0.75rem;
				}

				.vc-left-menu-demo-page__layout {
					display: grid;
					grid-template-columns: minmax(0, 1fr);
					gap: 1rem;
				}

				.vc-left-menu-demo-page__sidebar {
					display: flex;
					flex-direction: column;
					gap: 0.75rem;
					width: 18rem;
					padding: 1rem 0.5rem;
					border: 1px solid var(--vc-left-menu-demo-border);
					border-radius: 0.875rem;
					background: var(--vc-left-menu-demo-surface);
					transition: width 180ms ease;
				}

				.vc-left-menu-demo-page__sidebar.is-collapsed {
					width: 12rem;
				}

				.vc-left-menu-demo-page__sidebar-header {
					display: inline-flex;
					align-items: center;
					gap: 0.5rem;
					padding: 0 0.75rem;
					font-weight: 600;
					white-space: nowrap;
				}

				.vc-left-menu-demo-page__sidebar-toggle {
					display: inline-flex;
					align-items: center;
					justify-content: center;
					width: 1.5rem;
					height: 1.5rem;
					border: 0;
					background: transparent;
					color: var(--vc-left-menu-demo-text);
					cursor: pointer;
					padding: 0;
					font: inherit;
				}

				.vc-left-menu-demo-page__sidebar-header-label {
					display: inline-flex;
					align-items: center;
					white-space: nowrap;
				}

				.vc-left-menu-demo-page__note {
					font-size: 0.875rem;
					color: var(--vc-left-menu-demo-muted);
				}

				.vc-left-menu-demo-page__content {
					display: flex;
					flex-direction: column;
					gap: 1rem;
				}

				.vc-left-menu-demo-page__card {
					padding: 1rem;
					border: 1px solid var(--vc-left-menu-demo-border);
					border-radius: 0.875rem;
					background: var(--vc-left-menu-demo-surface);
				}

				.vc-left-menu-demo-page__card-title {
					margin: 0 0 0.75rem;
					font-size: 1rem;
					font-weight: 600;
				}

				.vc-left-menu-demo-page__state-list {
					display: flex;
					flex-direction: column;
					gap: 0.5rem;
				}

				.vc-left-menu-demo-page__state-row {
					display: flex;
					align-items: center;
					justify-content: space-between;
					gap: 1rem;
					padding-bottom: 0.5rem;
					border-bottom: 1px solid var(--vc-left-menu-demo-border);
				}

				.vc-left-menu-demo-page__log-list {
					display: flex;
					flex-direction: column;
					gap: 0.5rem;
					max-height: 20rem;
					overflow: auto;
				}

				.vc-left-menu-demo-page__log-item {
					padding: 0.625rem 0.75rem;
					border: 1px solid var(--vc-left-menu-demo-border);
					border-radius: 0.5rem;
					background: var(--vc-left-menu-demo-log-bg);
					font-size: 0.875rem;
				}

				@media (max-width: 960px) {
					.vc-left-menu-demo-page__examples {
						grid-template-columns: 1fr;
					}

					.vc-left-menu-demo-page__sidebar,
					.vc-left-menu-demo-page__sidebar.is-collapsed {
						width: 100%;
					}
				}
			`}</style>
		</div>
	)
}
