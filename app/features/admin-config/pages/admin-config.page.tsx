import { useQuery } from "@tanstack/react-query"
import { AlertTriangle, Eye, Inbox, Loader2 } from "lucide-react"
import { useState } from "react"
import { usePermissions } from "@/shared/hooks/use-permissions"
import {
	AdminHeader,
	ApiLogs,
	ApiRow,
	ApiRunFilters,
	applyApiRunFilters,
	ConfigAudit,
	emptyApiRunFilters,
	MappingConfig,
	MasOptions,
	RecentExecutions,
} from "../components"
import type { AdminTab, ApiRunFilterValues, ExecutionRecord, StatusFilter } from "../interfaces"
import { getSyncSystemConfigs } from "../services"

const syncConfigQuery = {
	queryKey: ["getSyncSystemConfigs"],
	queryFn: getSyncSystemConfigs,
}

export default function AdminConfigPage() {
	const [activeTab, setActiveTab] = useState<AdminTab>("execute")
	const [statusFilter, setStatusFilter] = useState<StatusFilter>("all")
	const [filters, setFilters] = useState<ApiRunFilterValues>(emptyApiRunFilters)
	const [executions, setExecutions] = useState<ExecutionRecord[]>([])
	const { data, isLoading, isError } = useQuery(syncConfigQuery)
	const { ready, canWrite } = usePermissions()
	// Hide write actions until the role is known, and for anyone who is not an admin (viewer).
	const readOnly = !ready || !canWrite

	const statusConfigs =
		data?.result?.filter((c) => {
			if (statusFilter === "active") return c.isActive
			if (statusFilter === "inactive") return !c.isActive
			return true
		}) ?? []
	const filteredConfigs = applyApiRunFilters(statusConfigs, filters)

	const handleExecute = (record: ExecutionRecord) => {
		setExecutions((prev) => [record, ...prev])
	}

	return (
		<>
			<AdminHeader
				activeTab={activeTab}
				onTabChange={setActiveTab}
				statusFilter={statusFilter}
				onStatusFilterChange={setStatusFilter}
			/>

			{ready && !canWrite && (
				<output className="rl-notice">
					<Eye size={12} />
					Read-only access: you can view configuration and logs, but not run jobs or change mappings or options.
				</output>
			)}

			{/* API Run Tab */}
			{activeTab === "execute" && (
				<>
					<section className="rl-panel">
						{isLoading && (
							<div className="rl-empty">
								<Loader2 size={18} className="rl-spin" />
								Loading configuration…
							</div>
						)}
						{isError && (
							<div className="rl-empty failed" role="alert">
								<AlertTriangle size={18} />
								Failed to load configuration.
							</div>
						)}
						{data?.result && (
							<ApiRunFilters
								configs={data.result}
								value={filters}
								onChange={setFilters}
								shown={filteredConfigs.length}
							/>
						)}
						{data?.result && filteredConfigs.length === 0 && (
							<div className="rl-empty">
								<Inbox size={18} />
								No APIs match this filter.
							</div>
						)}
						{filteredConfigs.length > 0 && (
							<div className="rl-scroll">
								<table className="rl-table">
									<thead>
										<tr>
											<th>Method</th>
											<th>Name</th>
											<th>Endpoint</th>
											<th>Schedule</th>
											<th>Status</th>
											<th className="rl-actions-col">Actions</th>
										</tr>
									</thead>
									<tbody>
										{filteredConfigs.map((config) => (
											<ApiRow key={config.syncSystemId} config={config} onExecute={handleExecute} readOnly={readOnly} />
										))}
									</tbody>
								</table>
							</div>
						)}
					</section>
					<RecentExecutions records={executions} />
				</>
			)}

			{/* API Config Tab — field mappings per sync system (mas_source_system_mapping_field) */}
			{activeTab === "config" &&
				(isLoading || isError ? (
					<section className="rl-panel">
						{isLoading ? (
							<div className="rl-empty">
								<Loader2 size={18} className="rl-spin" />
								Loading sync systems…
							</div>
						) : (
							<div className="rl-empty failed" role="alert">
								<AlertTriangle size={18} />
								Failed to load sync systems.
							</div>
						)}
					</section>
				) : (
					<MappingConfig systems={data?.result ?? []} readOnly={readOnly} />
				))}

			{/* Options Tab — key/value settings the sync jobs read (mas_option) */}
			{activeTab === "options" && <MasOptions systems={data?.result ?? []} readOnly={readOnly} />}

			{/* API Logs Tab */}
			{activeTab === "logs" && <ApiLogs systems={data?.result ?? []} />}

			{/* Config Audit Tab — who changed sync config / mapping fields (log_config_audit) */}
			{activeTab === "audit" && <ConfigAudit systems={data?.result ?? []} />}
		</>
	)
}
