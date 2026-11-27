import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { isAxiosError } from "axios"
import { AlertTriangle, ChevronLeft, ChevronRight, Inbox, Loader2, Plus, RefreshCw, Search, X } from "lucide-react"
import { useId, useState } from "react"
import type { SyncSystemConfig } from "../interfaces"
import { GLOBAL_SYSTEM_FILTER, getErrorMessage, getMasOptions } from "../services"
import MasOptionFormRow from "./mas-option-form-row"
import MasOptionRow from "./mas-option-row"

const PAGE_SIZE = 50

/** Option names the sync jobs read, suggested even before a row with that name exists. */
export const KNOWN_OPTION_NAMES = [
	"CONFIGSKIPEMPLOYEE", // emp_ids to skip: on a source = not imported, on a target = not sent (CSV or one per row)
	"CONFIGSKIPROLE",
	"CONFIGEXCLUDESTATUS",
	"CONFIGCOMPANYFILTER",
	"CONFIGDISPLAY",
	"CONFGETCOLUMN",
	"CONFIGVALIDSYNCSYSTEM",
]

type ActiveFilter = "" | "active" | "inactive"

interface MasOptionsProps {
	systems: SyncSystemConfig[]
	/** Viewer role: browse options only, no add / edit / delete. */
	readOnly?: boolean
}

/** Options tab: manages public.mas_option (the key/value settings the sync jobs read). */
export default function MasOptions({ systems, readOnly = false }: MasOptionsProps) {
	const namesListId = useId()
	const [systemId, setSystemId] = useState("")
	const [optionName, setOptionName] = useState("")
	const [active, setActive] = useState<ActiveFilter>("")
	const [showDeleted, setShowDeleted] = useState(false)
	const [page, setPage] = useState(1)
	const [creating, setCreating] = useState(false)
	const [editingId, setEditingId] = useState<number>()

	const { data, isLoading, isError, error, isFetching, refetch } = useQuery({
		queryKey: ["getMasOptions", systemId, optionName.trim(), active, showDeleted, page],
		queryFn: () =>
			getMasOptions({
				systemId,
				optionName,
				isActive: active === "" ? undefined : active === "active",
				includeDeleted: showDeleted,
				page,
				pageSize: PAGE_SIZE,
			}),
		placeholderData: keepPreviousData,
	})

	const items = data?.result?.items ?? []
	const total = data?.result?.total ?? 0
	const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE))
	const optionNames = [...new Set([...KNOWN_OPTION_NAMES, ...(data?.result?.optionNames ?? [])])].sort()
	const knownSystem = (id: string) => systems.some((s) => s.syncSystemId.toLowerCase() === id.toLowerCase())
	// systemid values in the table that are not a sync system (legacy, e.g. "ALL") stay filterable.
	const legacySystemIds = (data?.result?.systemIds ?? []).filter((id) => !knownSystem(id))
	const isFiltered = systemId !== "" || optionName !== "" || active !== "" || showDeleted
	const notDeployed = isAxiosError(error) && error.response?.status === 404
	const busy = creating || editingId !== undefined

	/** Every filter change goes back to page 1. */
	const update =
		<T,>(set: (v: T) => void) =>
		(v: T) => {
			set(v)
			setPage(1)
		}

	const clear = () => {
		setSystemId("")
		setOptionName("")
		setActive("")
		setShowDeleted(false)
		setPage(1)
	}

	return (
		<section className="rl-panel">
			<div className="rl-panel-heading">
				Options
				{data?.result && <span className="rl-meta">{total}</span>}
				<span className="rl-meta">mas_option · values the sync jobs read by name</span>
				<span className="rl-spacer" />
				<button
					type="button"
					className="rl-button rl-button-ghost rl-button-icon"
					aria-label="Refresh options"
					onClick={() => refetch()}
					disabled={isFetching}
				>
					<RefreshCw size={13} className={isFetching ? "rl-spin" : ""} />
				</button>
			</div>

			<datalist id={namesListId}>
				{optionNames.map((n) => (
					<option key={n} value={n} />
				))}
			</datalist>

			<div className="rl-toolbar">
				<label className="rl-toolbar-field">
					<span>Sync system</span>
					<select className="rl-select" value={systemId} onChange={(e) => update(setSystemId)(e.target.value)}>
						<option value="">All</option>
						<option value={GLOBAL_SYSTEM_FILTER}>Global (no system)</option>
						{legacySystemIds.map((id) => (
							<option key={id} value={id}>
								{id}
							</option>
						))}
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
						aria-label="Filter by option name"
						placeholder="Option name"
						list={namesListId}
						value={optionName}
						onChange={(e) => update(setOptionName)(e.target.value)}
					/>
				</div>
				<label className="rl-toolbar-field">
					<span>State</span>
					<select
						aria-label="Filter by active state"
						className="rl-select"
						value={active}
						onChange={(e) => update(setActive)(e.target.value as ActiveFilter)}
					>
						<option value="">All</option>
						<option value="active">Active</option>
						<option value="inactive">Inactive</option>
					</select>
				</label>
				<label className="rl-role-option">
					<input type="checkbox" checked={showDeleted} onChange={(e) => update(setShowDeleted)(e.target.checked)} />
					<span>Show deleted</span>
				</label>
				{isFiltered && (
					<button type="button" className="rl-button rl-button-ghost rl-button-small" onClick={clear}>
						<X size={12} />
						Clear
					</button>
				)}
				<span className="rl-spacer" />
				{!readOnly && (
					<button
						type="button"
						onClick={() => {
							setEditingId(undefined)
							setCreating(true)
						}}
						disabled={busy}
						className="rl-button rl-button-primary"
					>
						<Plus size={13} />
						Add option
					</button>
				)}
			</div>

			{isLoading && (
				<div className="rl-empty">
					<Loader2 size={18} className="rl-spin" />
					Loading options…
				</div>
			)}
			{isError && notDeployed && (
				<div className="rl-empty">
					<Inbox size={18} />
					The backend has no option API yet (GET /ConfigOption/v1/Options).
				</div>
			)}
			{isError && !notDeployed && (
				<div className="rl-empty failed" role="alert">
					<AlertTriangle size={18} />
					Failed to load options: {getErrorMessage(error)}
				</div>
			)}

			{(items.length > 0 || creating) && (
				<div className="rl-scroll">
					<table className="rl-table">
						<thead>
							<tr>
								<th>Sync system</th>
								<th>Option name</th>
								<th>Value</th>
								<th>Remark</th>
								<th>Active</th>
								<th>Updated</th>
								{!readOnly && <th className="rl-actions-col">Actions</th>}
							</tr>
						</thead>
						<tbody>
							{creating && (
								<MasOptionFormRow
									systems={systems}
									defaultSystemId={systemId === GLOBAL_SYSTEM_FILTER ? "" : systemId}
									namesListId={namesListId}
									onDone={() => setCreating(false)}
								/>
							)}
							{items.map((option) =>
								option.optionId === editingId ? (
									<MasOptionFormRow
										key={option.optionId}
										systems={systems}
										option={option}
										namesListId={namesListId}
										onDone={() => setEditingId(undefined)}
									/>
								) : (
									<MasOptionRow
										key={`${option.optionId}-${option.deletedDt ?? ""}`}
										option={option}
										systems={systems}
										disabled={busy}
										readOnly={readOnly}
										onEdit={() => {
											setCreating(false)
											setEditingId(option.optionId)
										}}
									/>
								)
							)}
						</tbody>
					</table>
				</div>
			)}

			{data?.result && items.length === 0 && !creating && (
				<div className="rl-empty">
					<Inbox size={18} />
					{isFiltered ? "No options match these filters." : "No options yet."}
				</div>
			)}

			{data?.result && total > 0 && (
				<div className="rl-toolbar rl-toolbar-footer">
					<span className="rl-muted">
						Page {page} of {pageCount} · {total} options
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
