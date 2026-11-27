import type { AdminTab, StatusFilter } from "../interfaces"
import StatusFilterBar from "./status-filter"

const tabs: { id: AdminTab; label: string }[] = [
	{ id: "execute", label: "API Run" },
	{ id: "config", label: "API Config" },
	{ id: "options", label: "Options" },
	{ id: "logs", label: "API Logs" },
	{ id: "audit", label: "Config Audit" },
]

interface AdminHeaderProps {
	activeTab: AdminTab
	onTabChange: (tab: AdminTab) => void
	statusFilter: StatusFilter
	onStatusFilterChange: (value: StatusFilter) => void
}

export default function AdminHeader({ activeTab, onTabChange, statusFilter, onStatusFilterChange }: AdminHeaderProps) {
	return (
		<div className="rl-page-heading">
			<div>
				<h1>API Management</h1>
				<p>Configure and execute API endpoints</p>
			</div>
			<div className="rl-page-actions">
				{activeTab === "execute" && <StatusFilterBar value={statusFilter} onChange={onStatusFilterChange} />}
				<nav className="rl-view-nav" aria-label="Admin sections">
					{tabs.map((tab) => (
						<button
							key={tab.id}
							type="button"
							aria-current={activeTab === tab.id ? "page" : undefined}
							onClick={() => onTabChange(tab.id)}
							className={`rl-view-tab ${activeTab === tab.id ? "active" : ""}`}
						>
							{tab.label}
						</button>
					))}
				</nav>
			</div>
		</div>
	)
}
