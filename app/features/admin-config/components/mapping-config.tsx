import { useQuery } from "@tanstack/react-query"
import { AlertTriangle, Inbox, Loader2, Plus, Search, X } from "lucide-react"
import { useState } from "react"
import type { SyncSystemConfig } from "../interfaces"
import { getMappingFields } from "../services"
import MappingFieldFormRow from "./mapping-field-form-row"
import MappingFieldRow from "./mapping-field-row"

interface MappingConfigProps {
	systems: SyncSystemConfig[]
	/** Viewer role: browse mappings only, no add / edit / delete. */
	readOnly?: boolean
}

export default function MappingConfig({ systems, readOnly = false }: MappingConfigProps) {
	const [selectedId, setSelectedId] = useState<string>()
	const [search, setSearch] = useState("")
	const [tableName, setTableName] = useState("")
	const [creating, setCreating] = useState(false)
	const [editingId, setEditingId] = useState<string>()

	const syncSystemId = selectedId ?? systems[0]?.syncSystemId ?? ""
	const selected = systems.find((s) => s.syncSystemId === syncSystemId)

	const { data, isLoading, isError } = useQuery({
		queryKey: ["getMappingFields", syncSystemId],
		queryFn: () => getMappingFields(syncSystemId),
		enabled: Boolean(syncSystemId),
	})

	const fields = data?.result ?? []
	const term = search.trim().toLowerCase()
	const tables = [...new Set(fields.map((f) => f.tableName).filter(Boolean))].sort()
	const filtered = fields.filter(
		(f) =>
			(!tableName || f.tableName === tableName) &&
			(!term || [f.sourceSystemField, f.targetSystemField, f.tableName].some((v) => v?.toLowerCase().includes(term)))
	)
	const isFiltered = term !== "" || tableName !== ""

	const changeSystem = (id: string) => {
		setSelectedId(id)
		setTableName("")
		setCreating(false)
		setEditingId(undefined)
	}

	const busy = creating || editingId !== undefined

	return (
		<section className="rl-panel">
			<div className="rl-panel-heading">
				Field mappings
				{data?.result && <span className="rl-meta">{fields.length}</span>}
				{selected && (
					<span className="rl-meta">
						{selected.description} · {selected.type} [{selected.platform}]
					</span>
				)}
			</div>

			<div className="rl-toolbar">
				<label className="rl-toolbar-field">
					<span>Sync system</span>
					<select
						className="rl-select"
						value={syncSystemId}
						onChange={(e) => changeSystem(e.target.value)}
						disabled={systems.length === 0}
					>
						{systems.length === 0 && <option value="">No sync systems</option>}
						{systems.map((s) => (
							<option key={s.syncSystemId} value={s.syncSystemId}>
								{s.name} [{s.companyCode}] · {s.type}
							</option>
						))}
					</select>
				</label>
				<div className="rl-search">
					<Search size={12} />
					<input
						className="rl-input"
						type="search"
						aria-label="Search mappings"
						placeholder="Search fields or table"
						value={search}
						onChange={(e) => setSearch(e.target.value)}
					/>
				</div>
				<label className="rl-toolbar-field">
					<span>Table</span>
					<select
						aria-label="Filter by table"
						className="rl-select"
						value={tableName}
						onChange={(e) => setTableName(e.target.value)}
						disabled={tables.length === 0}
					>
						<option value="">All</option>
						{tables.map((t) => (
							<option key={t} value={t}>
								{t}
							</option>
						))}
					</select>
				</label>
				{isFiltered && (
					<button
						type="button"
						className="rl-button rl-button-ghost rl-button-small"
						onClick={() => {
							setSearch("")
							setTableName("")
						}}
					>
						<X size={12} />
						Clear
					</button>
				)}
				<span className="rl-spacer" />
				{data?.result && (
					<span className="rl-muted">
						{filtered.length} of {fields.length}
					</span>
				)}
				{!readOnly && (
					<button
						type="button"
						onClick={() => {
							setEditingId(undefined)
							setCreating(true)
						}}
						disabled={!syncSystemId || busy}
						className="rl-button rl-button-primary"
					>
						<Plus size={13} />
						Add mapping
					</button>
				)}
			</div>

			{isLoading && (
				<div className="rl-empty">
					<Loader2 size={18} className="rl-spin" />
					Loading mappings…
				</div>
			)}
			{isError && (
				<div className="rl-empty failed" role="alert">
					<AlertTriangle size={18} />
					Failed to load mappings.
				</div>
			)}
			{!syncSystemId && (
				<div className="rl-empty">
					<Inbox size={18} />
					Select a sync system to view its field mappings.
				</div>
			)}

			{data?.result && (filtered.length > 0 || creating) && (
				<div className="rl-scroll">
					<table className="rl-table">
						<thead>
							<tr>
								<th>Source field</th>
								<th className="rl-arrow-col" aria-label="maps to" />
								<th>Target field</th>
								<th>Table</th>
								{!readOnly && <th className="rl-actions-col">Actions</th>}
							</tr>
						</thead>
						<tbody>
							{creating && <MappingFieldFormRow syncSystemId={syncSystemId} onDone={() => setCreating(false)} />}
							{filtered.map((field) =>
								field.sourceSystemMappingFieldId === editingId ? (
									<MappingFieldFormRow
										key={field.sourceSystemMappingFieldId}
										syncSystemId={syncSystemId}
										field={field}
										onDone={() => setEditingId(undefined)}
									/>
								) : (
									<MappingFieldRow
										key={field.sourceSystemMappingFieldId}
										field={field}
										disabled={busy}
										readOnly={readOnly}
										onEdit={() => setEditingId(field.sourceSystemMappingFieldId)}
									/>
								)
							)}
						</tbody>
					</table>
				</div>
			)}

			{data?.result && filtered.length === 0 && !creating && (
				<div className="rl-empty">
					<Inbox size={18} />
					{isFiltered ? "No mappings match these filters." : "No field mappings for this sync system yet."}
				</div>
			)}
		</section>
	)
}
