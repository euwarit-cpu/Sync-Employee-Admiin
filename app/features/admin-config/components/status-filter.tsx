import type { StatusFilter } from "../interfaces"

const filterButtons: { id: StatusFilter; label: string; dot?: string }[] = [
	{ id: "all", label: "All" },
	{ id: "active", label: "Active", dot: "success" },
	{ id: "inactive", label: "Inactive", dot: "muted" },
]

interface StatusFilterBarProps {
	value: StatusFilter
	onChange: (value: StatusFilter) => void
}

export default function StatusFilterBar({ value, onChange }: StatusFilterBarProps) {
	return (
		<fieldset className="rl-view-nav m-0" aria-label="Filter by status">
			{filterButtons.map((btn) => (
				<button
					key={btn.id}
					type="button"
					aria-pressed={value === btn.id}
					onClick={() => onChange(btn.id)}
					className={`rl-view-tab inline-flex items-center gap-1.5 ${value === btn.id ? "active" : ""}`}
				>
					{btn.dot && <span className={`rl-dot ${btn.dot}`} />}
					{btn.label}
				</button>
			))}
		</fieldset>
	)
}
