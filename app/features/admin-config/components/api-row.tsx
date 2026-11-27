import { useMutation } from "@tanstack/react-query"
import { Loader2, Play } from "lucide-react"
import type { ExecutionRecord, SyncSystemConfig } from "../interfaces"
import { syncSourceJob, syncTargetJob } from "../services"

function parseCronSchedule(cron: string): string {
	const parts = cron.trim().split(/\s+/)
	if (parts.length < 6) return cron
	const [, minutes, hours] = parts
	if (hours === "*" && minutes.includes("/")) return `Every ${minutes.split("/")[1]} minutes`
	if (minutes === "0" && hours.includes("/")) return `Every ${hours.split("/")[1]} hours`
	return cron
}

interface ApiRowProps {
	config: SyncSystemConfig
	onExecute: (record: ExecutionRecord) => void
	/** Viewer role: show the row but no Execute button (the backend refuses the run anyway). */
	readOnly?: boolean
}

export default function ApiRow({ config, onExecute, readOnly = false }: ApiRowProps) {
	const mutation = useMutation({
		mutationFn: () =>
			config.type === "source" ? syncSourceJob(config.syncSystemId) : syncTargetJob(config.syncSystemId),
		onSettled: (_data, error) => {
			const now = new Date()
			onExecute({
				id: crypto.randomUUID(),
				name: `${config.name} [${config.companyCode}]`,
				status: error ? "error" : "success",
				timestamp: now.toLocaleString("sv-SE").replace("T", " ").slice(0, 19),
			})
		},
	})

	return (
		<tr className={config.isActive ? "" : "inactive"}>
			<td>
				<span className="rl-method">POST</span>
			</td>
			<td>
				<div className="rl-name">
					{config.name} [{config.companyCode}]
				</div>
				<div className="rl-muted">{config.description}</div>
			</td>
			<td>
				<code className="rl-chip">
					{config.type} [{config.platform}]
				</code>
			</td>
			<td>{parseCronSchedule(config.schedule)}</td>
			<td className="rl-status-col">
				<span className={`rl-pill ${config.isActive ? "success" : ""}`}>
					<span className={`rl-dot ${config.isActive ? "success" : ""}`} />
					{config.isActive ? "Active" : "Inactive"}
				</span>
			</td>
			<td className="rl-actions-col">
				{mutation.isSuccess && <span className="rl-pill success mr-3">Completed</span>}
				{mutation.isError && <span className="rl-pill failed mr-3">Failed</span>}
				{readOnly ? (
					<span className="rl-muted">View only</span>
				) : (
					<button
						type="button"
						onClick={() => mutation.mutate()}
						disabled={mutation.isPending}
						className="rl-button rl-button-default rl-button-small"
					>
						{mutation.isPending ? <Loader2 size={12} className="rl-spin" /> : <Play size={12} />}
						{mutation.isPending ? "Running…" : "Execute"}
					</button>
				)}
			</td>
		</tr>
	)
}
