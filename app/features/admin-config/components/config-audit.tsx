import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { isAxiosError } from "axios"
import { AlertTriangle, ChevronLeft, ChevronRight, Inbox, Loader2, RefreshCw, X } from "lucide-react"
import { useState } from "react"
import type {
	ConfigAuditAction,
	ConfigAuditChange,
	ConfigAuditEntityType,
	ConfigAuditItem,
	MappingFieldSnapshot,
	MasOptionSnapshot,
	SyncSystemConfig,
	SyncSystemConfigSnapshot,
} from "../interfaces"
import { getConfigAudit, getErrorMessage } from "../services"
import { auditIdToOptionId } from "../utils"

const PAGE_SIZE = 50

/** Changes longer than this collapse into an expandable list. */
const INLINE_CHANGES = 3

const entityTypeOptions: { value: ConfigAuditEntityType; label: string }[] = [
	{ value: "SyncSystemConfig", label: "Sync system" },
	{ value: "MappingField", label: "Mapping field" },
	{ value: "Option", label: "Option" },
]

const entityTypeLabel = (type: string) => entityTypeOptions.find((o) => o.value === type)?.label ?? type

/** Booleans the backend sets on UPDATE when a secret changed; the secret itself is never logged. */
const flagLabels: Record<string, string> = {
	connectionConfigChanged: "connection config changed",
	sendEmailChanged: "send email changed",
}

export function auditActionTone(action: ConfigAuditAction | string): "success" | "failed" | "running" | "" {
	if (action === "CREATE") return "success"
	if (action === "UPDATE") return "running"
	if (action === "DELETE") return "failed"
	return ""
}

/** Parses an oldValue/newValue snapshot; anything that is not a JSON object is treated as missing. */
export function parseAuditSnapshot<T = Record<string, unknown>>(value: string | null | undefined): T | null {
	if (!value) return null
	try {
		const parsed: unknown = JSON.parse(value)
		return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? (parsed as T) : null
	} catch {
		return null
	}
}

export function formatAuditValue(value: unknown): string {
	if (value === null || value === undefined) return "∅"
	if (value === "") return '""'
	if (typeof value === "object") return JSON.stringify(value)
	return String(value)
}

/**
 * Field-by-field diff of two audit snapshots (JSON strings).
 * UPDATE lists only fields whose value changed; CREATE lists the created values (`to` only);
 * DELETE lists what was deleted (`from` only). The *Changed flags become "flag" entries.
 */
export function diffAuditValues(oldValue: string | null, newValue: string | null): ConfigAuditChange[] {
	const before = parseAuditSnapshot(oldValue)
	const after = parseAuditSnapshot(newValue)
	const changes: ConfigAuditChange[] = []
	const flags: ConfigAuditChange[] = []

	const keys = [...new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])]
	for (const field of keys) {
		if (Object.hasOwn(flagLabels, field)) {
			if (after?.[field] === true) flags.push({ kind: "flag", field, label: flagLabels[field] })
			continue
		}
		if (before && after) {
			if (JSON.stringify(before[field]) === JSON.stringify(after[field])) continue
			changes.push({ kind: "field", field, from: formatAuditValue(before[field]), to: formatAuditValue(after[field]) })
		} else if (after) {
			changes.push({ kind: "field", field, to: formatAuditValue(after[field]) })
		} else if (before) {
			changes.push({ kind: "field", field, from: formatAuditValue(before[field]) })
		}
	}
	return [...changes, ...flags]
}

const formatDate = (value: string) => (value ? value.replace("T", " ").slice(0, 19) : "")

const sameId = (a: string | undefined, b: string) => !!a && a.toLowerCase() === b.toLowerCase()

/** The sync system a row belongs to: the entity itself, or the mapping field's / option's parent system. */
function auditSyncSystemId(item: ConfigAuditItem): string | undefined {
	if (item.entityType === "SyncSystemConfig") return item.entityId
	if (item.entityType === "Option") {
		const option =
			parseAuditSnapshot<MasOptionSnapshot>(item.newValue) ?? parseAuditSnapshot<MasOptionSnapshot>(item.oldValue)
		return option?.systemId ?? undefined
	}
	const snap =
		parseAuditSnapshot<MappingFieldSnapshot>(item.newValue) ?? parseAuditSnapshot<MappingFieldSnapshot>(item.oldValue)
	return snap?.syncSystemId
}

function ChangeLine({ change }: { change: ConfigAuditChange }) {
	if (change.kind === "flag") return <li className="rl-muted">{change.label}</li>
	return (
		<li>
			<code className="mr-1.5">{change.field}</code>
			{change.from !== undefined && <span className={change.to !== undefined ? "rl-muted" : ""}>{change.from}</span>}
			{change.from !== undefined && change.to !== undefined && " → "}
			{change.to !== undefined && <span>{change.to}</span>}
		</li>
	)
}

function Changes({ item }: { item: ConfigAuditItem }) {
	const changes = diffAuditValues(item.oldValue, item.newValue)
	if (changes.length === 0) return <span className="rl-muted">No field changes</span>

	const lines = changes.map((c) => <ChangeLine key={c.field} change={c} />)
	const collapse = item.action !== "UPDATE" || changes.length > INLINE_CHANGES
	if (!collapse) return <ul className="m-0 list-none p-0 break-all">{lines}</ul>

	const summary =
		item.action === "CREATE"
			? `Created with ${changes.length} fields`
			: item.action === "DELETE"
				? `Deleted ${changes.length} fields`
				: `${changes.length} fields changed`
	return (
		<details className="rl-details">
			<summary>{summary}</summary>
			<ul className="break-all">{lines}</ul>
		</details>
	)
}

interface ConfigAuditProps {
	systems: SyncSystemConfig[]
}

export default function ConfigAudit({ systems }: ConfigAuditProps) {
	const [entityType, setEntityType] = useState<ConfigAuditEntityType | "">("")
	const [syncSystemId, setSyncSystemId] = useState("")
	const [page, setPage] = useState(1)

	/**
	 * The API filters only by entityId. For sync-system rows that *is* the syncSystemId, so the filter goes
	 * to the server; mapping-field rows carry the system inside their JSON, so those are filtered on this page.
	 */
	const serverEntityId = entityType === "SyncSystemConfig" ? syncSystemId : ""
	const clientSideSystem = syncSystemId !== "" && serverEntityId === ""

	const { data, isLoading, isError, error, isFetching, refetch } = useQuery({
		queryKey: ["getConfigAudit", entityType, serverEntityId, page],
		queryFn: () => getConfigAudit({ entityType, entityId: serverEntityId, page, pageSize: PAGE_SIZE }),
		placeholderData: keepPreviousData,
	})

	const pageItems = data?.result?.items ?? []
	const items = clientSideSystem ? pageItems.filter((i) => sameId(auditSyncSystemId(i), syncSystemId)) : pageItems
	const total = data?.result?.total ?? 0
	const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE))
	const isFiltered = entityType !== "" || syncSystemId !== ""
	const notDeployed = isAxiosError(error) && error.response?.status === 404

	const systemLabel = (id: string | undefined) => {
		if (!id) return ""
		const s = systems.find((x) => sameId(id, x.syncSystemId))
		return s ? `${s.name} [${s.companyCode}]` : id
	}

	const entityLabel = (item: ConfigAuditItem) => {
		if (item.entityType === "SyncSystemConfig") {
			const snap =
				parseAuditSnapshot<SyncSystemConfigSnapshot>(item.newValue) ??
				parseAuditSnapshot<SyncSystemConfigSnapshot>(item.oldValue)
			return { title: snap ? `${snap.name} [${snap.companyCode}]` : systemLabel(item.entityId), sub: "" }
		}
		if (item.entityType === "Option") {
			const optionId = auditIdToOptionId(item.entityId)
			const snap =
				parseAuditSnapshot<MasOptionSnapshot>(item.newValue) ?? parseAuditSnapshot<MasOptionSnapshot>(item.oldValue)
			const idText = optionId === null ? item.entityId : `#${optionId}`
			if (!snap) return { title: idText, sub: "" }
			return {
				title: `${snap.optionName} = ${snap.optionValue} (${idText})`,
				sub: snap.systemId?.trim() ? systemLabel(snap.systemId) : "Global",
			}
		}
		const snap =
			parseAuditSnapshot<MappingFieldSnapshot>(item.newValue) ?? parseAuditSnapshot<MappingFieldSnapshot>(item.oldValue)
		if (!snap) return { title: item.entityId, sub: "" }
		return {
			title: `${snap.sourceSystemField} → ${snap.targetSystemField} (${snap.tableName})`,
			sub: systemLabel(snap.syncSystemId),
		}
	}

	/** Every filter change goes back to page 1. */
	const update =
		<T,>(set: (v: T) => void) =>
		(v: T) => {
			set(v)
			setPage(1)
		}

	const clear = () => {
		setEntityType("")
		setSyncSystemId("")
		setPage(1)
	}

	return (
		<section className="rl-panel">
			<div className="rl-panel-heading">
				Config audit
				{data?.result && <span className="rl-meta">{total}</span>}
				<span className="rl-spacer" />
				<button
					type="button"
					className="rl-button rl-button-ghost rl-button-icon"
					aria-label="Refresh audit"
					onClick={() => refetch()}
					disabled={isFetching}
				>
					<RefreshCw size={13} className={isFetching ? "rl-spin" : ""} />
				</button>
			</div>

			<div className="rl-toolbar">
				<label className="rl-toolbar-field">
					<span>Entity</span>
					<select
						className="rl-select"
						value={entityType}
						onChange={(e) => update(setEntityType)(e.target.value as ConfigAuditEntityType | "")}
					>
						<option value="">All</option>
						{entityTypeOptions.map((o) => (
							<option key={o.value} value={o.value}>
								{o.label}
							</option>
						))}
					</select>
				</label>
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
				{isFiltered && (
					<button type="button" className="rl-button rl-button-ghost rl-button-small" onClick={clear}>
						<X size={12} />
						Clear
					</button>
				)}
				{clientSideSystem && data?.result && (
					<span className="rl-muted">
						Sync system filter applies to this page ({items.length} of {pageItems.length})
					</span>
				)}
			</div>

			{isLoading && (
				<div className="rl-empty">
					<Loader2 size={18} className="rl-spin" />
					Loading audit…
				</div>
			)}
			{isError && notDeployed && (
				<div className="rl-empty">
					<Inbox size={18} />
					The backend has no audit API yet (GET /AuditLog/v1/ConfigAudit).
				</div>
			)}
			{isError && !notDeployed && (
				<div className="rl-empty failed" role="alert">
					<AlertTriangle size={18} />
					Failed to load audit: {getErrorMessage(error)}
				</div>
			)}
			{data?.result && items.length === 0 && (
				<div className="rl-empty">
					<Inbox size={18} />
					{isFiltered ? "No changes match these filters." : "No config changes recorded yet."}
				</div>
			)}

			{items.length > 0 && (
				<div className="rl-scroll">
					<table className="rl-table">
						<thead>
							<tr>
								<th>Time</th>
								<th>Action</th>
								<th>Entity</th>
								<th>Changes</th>
								<th>By</th>
							</tr>
						</thead>
						<tbody>
							{items.map((item) => {
								const label = entityLabel(item)
								return (
									<tr key={item.id}>
										<td className="rl-muted whitespace-nowrap">{formatDate(item.changedDt)}</td>
										<td>
											<span className={`rl-pill ${auditActionTone(item.action)}`}>{item.action}</span>
										</td>
										<td>
											<code className="rl-chip">{entityTypeLabel(item.entityType)}</code>
											<div>{label.title}</div>
											{label.sub && <div className="rl-muted">{label.sub}</div>}
										</td>
										<td>
											<Changes item={item} />
										</td>
										<td className="rl-muted">{item.changedBy}</td>
									</tr>
								)
							})}
						</tbody>
					</table>
				</div>
			)}

			{data?.result && total > 0 && (
				<div className="rl-toolbar rl-toolbar-footer">
					<span className="rl-muted">
						Page {page} of {pageCount} · {total} changes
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
			)}
		</section>
	)
}
