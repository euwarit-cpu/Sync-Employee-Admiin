import { Search, X } from "lucide-react"
import type { ApiRunFilterValues, SyncSystemConfig } from "../interfaces"

export const emptyApiRunFilters: ApiRunFilterValues = { search: "", type: "", platform: "", companyCode: "" }

/** Applies the toolbar filters (status is handled separately by the page heading). */
export function applyApiRunFilters(configs: SyncSystemConfig[], f: ApiRunFilterValues): SyncSystemConfig[] {
	const q = f.search.trim().toLowerCase()
	return configs.filter(
		(c) =>
			(!f.type || c.type === f.type) &&
			(!f.platform || c.platform === f.platform) &&
			(!f.companyCode || c.companyCode === f.companyCode) &&
			(!q || [c.name, c.description, c.companyCode, c.platform].some((v) => v?.toLowerCase().includes(q)))
	)
}

const uniqueSorted = (values: string[]) => [...new Set(values.filter(Boolean))].sort()

interface ApiRunFiltersProps {
	configs: SyncSystemConfig[]
	value: ApiRunFilterValues
	onChange: (value: ApiRunFilterValues) => void
	shown: number
}

export default function ApiRunFilters({ configs, value, onChange, shown }: ApiRunFiltersProps) {
	const platforms = uniqueSorted(configs.map((c) => c.platform))
	const companies = uniqueSorted(configs.map((c) => c.companyCode))
	const isFiltered = value.search !== "" || value.type !== "" || value.platform !== "" || value.companyCode !== ""
	const set = (patch: Partial<ApiRunFilterValues>) => onChange({ ...value, ...patch })

	return (
		<div className="rl-toolbar">
			<div className="rl-search">
				<Search size={12} />
				<input
					className="rl-input"
					type="search"
					aria-label="Search APIs"
					placeholder="Search name, description"
					value={value.search}
					onChange={(e) => set({ search: e.target.value })}
				/>
			</div>
			<label className="rl-toolbar-field">
				<span>Type</span>
				<select
					className="rl-select"
					value={value.type}
					onChange={(e) => set({ type: e.target.value as ApiRunFilterValues["type"] })}
				>
					<option value="">All</option>
					<option value="source">source</option>
					<option value="target">target</option>
				</select>
			</label>
			<label className="rl-toolbar-field">
				<span>Platform</span>
				<select className="rl-select" value={value.platform} onChange={(e) => set({ platform: e.target.value })}>
					<option value="">All</option>
					{platforms.map((p) => (
						<option key={p} value={p}>
							{p}
						</option>
					))}
				</select>
			</label>
			<label className="rl-toolbar-field">
				<span>Company</span>
				<select className="rl-select" value={value.companyCode} onChange={(e) => set({ companyCode: e.target.value })}>
					<option value="">All</option>
					{companies.map((c) => (
						<option key={c} value={c}>
							{c}
						</option>
					))}
				</select>
			</label>
			{isFiltered && (
				<button
					type="button"
					className="rl-button rl-button-ghost rl-button-small"
					onClick={() => onChange(emptyApiRunFilters)}
				>
					<X size={12} />
					Clear
				</button>
			)}
			<span className="rl-spacer" />
			<span className="rl-muted">
				{shown} of {configs.length}
			</span>
		</div>
	)
}
