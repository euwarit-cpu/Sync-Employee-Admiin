import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { isAxiosError } from "axios"
import { AlertTriangle, ChevronLeft, ChevronRight, Inbox, Loader2, RefreshCw, X } from "lucide-react"
import { useState } from "react"
import type { SyncSystemConfig } from "../interfaces"
import { getErrorMessage, getSyncLogs } from "../services"

const PAGE_SIZE = 50

/** Values the sync job handlers write to `status_sync_data`. */
const statusOptions = ["Success", "Error", "InProgress"]

/** Maps free-text `status_sync_data` values onto the pill colours. */
export function logStatusTone(status: string): "success" | "failed" | "running" | "" {
	const s = status.toLowerCase()
	if (/success|complete|done/.test(s)) return "success"
	if (/fail|error/.test(s)) return "failed"
	if (/progress|process|running|start|pending/.test(s)) return "running"
	return ""
}

/** Job handlers store per-employee errors as a JSON object ({ empId: reason }); anything else is shown as text. */
export function parseRowErrors(errorMessage: string): [string, string][] | null {
	try {
		const parsed: unknown = JSON.parse(errorMessage)
		if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
			return Object.entries(parsed as Record<string, unknown>).map(([k, v]) => [k, String(v)])
		}
	} catch {
		/* plain text */
	}
	return null
}

function ErrorDetails({ errorMessage }: { errorMessage: string }) {
	const rows = parseRowErrors(errorMessage)
	if (!rows) return <div className="rl-state failed">{errorMessage}</div>
	return (
		<details className="rl-details">
			<summary className="rl-state failed">{rows.length} row errors</summary>
			<ul>
				{rows.map(([id, reason]) => (
					<li key={id}>
						<code>{id}</code> {reason}
					</li>
				))}
			</ul>
		</details>
	)
}

const formatDate = (value: string) => (value ? value.replace("T", " ").slice(0, 19) : "")

interface ApiLogsProps {
	systems: SyncSystemConfig[]
}

export default function ApiLogs({ systems }: ApiLogsProps) {
	const [syncSystemId, setSyncSystemId] = useState("")
	const [status, setStatus] = useState("")
	const [from, setFrom] = useState("")
	const [to, setTo] = useState("")
	const [page, setPage] = useState(1)

	const { data, isLoading, isError, error, isFetching, refetch } = useQuery({
		queryKey: ["getSyncLogs", syncSystemId, status, from, to, page],
		queryFn: () => getSyncLogs({ syncSystemId, status, from, to, page, pageSize: PAGE_SIZE }),
		placeholderData: keepPreviousData,
	})

	const items = data?.result?.items ?? []
	const total = data?.result?.total ?? 0
	const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE))
	const isFiltered = syncSystemId !== "" || status !== "" || from !== "" || to !== ""
	const notDeployed = isAxiosError(error) && error.response?.status === 404
	const systemName = (id: string) => {
		const s = systems.find((x) => x.syncSystemId.toLowerCase() === id.toLowerCase())
		return s ? `${s.name} [${s.companyCode}]` : id
	}

	/** Every filter change goes back to page 1. */
	const update = (set: (v: string) => void) => (v: string) => {
		set(v)
		setPage(1)
	}

	const clear = () => {
		setSyncSystemId("")
		setStatus("")
		setFrom("")
		setTo("")
		setPage(1)
	}

	return (
		<section className="rl-panel">
			<div className="rl-panel-heading">
				Sync logs
				{data?.result && <span className="rl-meta">{total}</span>}
				<span className="rl-spacer" />
				<button
					type="button"
					className="rl-button rl-button-ghost rl-button-icon"
					aria-label="Refresh logs"
					onClick={() => refetch()}
					disabled={isFetching}
				>
					<RefreshCw size={13} className={isFetching ? "rl-spin" : ""} />
				</button>
			</div>

			<div className="rl-toolbar">
				<label className="rl-toolbar-field">
					<span>Sync system</span>
					<select className="rl-select" value={syncSystemId} onChange={(e) => update(setSyncSystemId)(e.target.value)}>
						<option value="">All</option>
						{systems.map((s) => (
							<option key={s.syncSystemId} value={s.syncSystemId}>
								{s.name} [{s.companyCode}] · {s.type}
							</option>
						))}
					</select>
				</label>
				<label className="rl-toolbar-field">
					<span>Status</span>
					<select className="rl-select" value={status} onChange={(e) => update(setStatus)(e.target.value)}>
						<option value="">All</option>
						{statusOptions.map((s) => (
							<option key={s} value={s}>
								{s}
							</option>
						))}
					</select>
				</label>
				<label className="rl-toolbar-field">
					<span>From</span>
					<input
						className="rl-input"
						type="date"
						value={from}
						max={to || undefined}
						onChange={(e) => update(setFrom)(e.target.value)}
					/>
				</label>
				<label className="rl-toolbar-field">
					<span>To</span>
					<input
						className="rl-input"
						type="date"
						value={to}
						min={from || undefined}
						onChange={(e) => update(setTo)(e.target.value)}
					/>
				</label>
				{isFiltered && (
					<button type="button" className="rl-button rl-button-ghost rl-button-small" onClick={clear}>
						<X size={12} />
						Clear
					</button>
				)}
			</div>

			{isLoading && (
				<div className="rl-empty">
					<Loader2 size={18} className="rl-spin" />
					Loading logs…
				</div>
			)}
			{isError && notDeployed && (
				<div className="rl-empty">
					<Inbox size={18} />
					The backend has no log API yet (GET /SyncLog/v1/SyncSystemLog).
				</div>
			)}
			{isError && !notDeployed && (
				<div className="rl-empty failed" role="alert">
					<AlertTriangle size={18} />
					Failed to load logs: {getErrorMessage(error)}
				</div>
			)}
			{data?.result && items.length === 0 && (
				<div className="rl-empty">
					<Inbox size={18} />
					{isFiltered ? "No logs match these filters." : "No sync logs yet."}
				</div>
			)}

			{items.length > 0 && (
				<>
					<div className="rl-scroll">
						<table className="rl-table">
							<thead>
								<tr>
									<th>Time</th>
									<th>Sync system</th>
									<th>Endpoint</th>
									<th>Status</th>
									<th>Message</th>
									<th>By</th>
								</tr>
							</thead>
							<tbody>
								{items.map((log) => (
									<tr key={log.id}>
										<td className="rl-muted whitespace-nowrap">{formatDate(log.createDate)}</td>
										<td>{systemName(log.syncSystemId)}</td>
										<td>
											<code className="rl-chip">
												{log.type} [{log.platform}]
											</code>
										</td>
										<td>
											<span className={`rl-pill ${logStatusTone(log.status)}`}>{log.status}</span>
										</td>
										<td>
											{log.message && <div className="whitespace-pre-line">{log.message}</div>}
											{log.errorMessage && <ErrorDetails errorMessage={log.errorMessage} />}
										</td>
										<td className="rl-muted">{log.createBy}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
					<div className="rl-toolbar rl-toolbar-footer">
						<span className="rl-muted">
							Page {page} of {pageCount} · {total} logs
						</span>
						<span className="rl-spacer" />
						<button
							type="button"
							className="rl-button rl-button-default rl-button-small"
							onClick={() => setPage((p) => p - 1)}
							disabled={page <= 1 || isFetching}
						>
							<ChevronLeft size={12} />
							Prev
						</button>
						<button
							type="button"
							className="rl-button rl-button-default rl-button-small"
							onClick={() => setPage((p) => p + 1)}
							disabled={page >= pageCount || isFetching}
						>
							Next
							<ChevronRight size={12} />
						</button>
					</div>
				</>
			)}
		</section>
	)
}
