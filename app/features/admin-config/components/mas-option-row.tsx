import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Loader2, Pencil, Trash2 } from "lucide-react"
import { useState } from "react"
import type { MasOption, SyncSystemConfig } from "../interfaces"
import { deleteMasOption, getErrorMessage } from "../services"

/** Option values are often comma-separated lists (split with SplitCsv() in the sync jobs). */
export function splitOptionValues(value: string | null | undefined): string[] {
	return (value ?? "")
		.split(",")
		.map((v) => v.trim())
		.filter(Boolean)
}

/** "name [companyCode]" for a known sync system, "Global" for no system, otherwise the raw value (e.g. "ALL"). */
export function optionSystemLabel(systemId: string | null | undefined, systems: SyncSystemConfig[]): string {
	if (!systemId?.trim()) return "Global"
	const s = systems.find((x) => x.syncSystemId.toLowerCase() === systemId.trim().toLowerCase())
	return s ? `${s.name} [${s.companyCode}]` : systemId
}

const formatDate = (value: string | null | undefined) => (value ? value.replace("T", " ").slice(0, 16) : "")

interface MasOptionRowProps {
	option: MasOption
	systems: SyncSystemConfig[]
	onEdit: () => void
	disabled?: boolean
	/** Viewer role: no edit / delete actions. */
	readOnly?: boolean
}

export default function MasOptionRow({ option, systems, onEdit, disabled, readOnly = false }: MasOptionRowProps) {
	const queryClient = useQueryClient()
	const [confirming, setConfirming] = useState(false)
	const deleted = Boolean(option.deletedDt)
	const values = splitOptionValues(option.optionValue)
	const global = !option.systemId?.trim()
	const changedAt = option.deletedDt ?? option.updatedDt ?? option.createdDt
	const changedBy = deleted ? option.deletedBy : (option.updatedBy ?? option.createdBy)

	const mutation = useMutation({
		mutationFn: () => deleteMasOption(option.optionId),
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: ["getMasOptions"] })
			await queryClient.invalidateQueries({ queryKey: ["getConfigAudit"] })
		},
		onSettled: () => setConfirming(false),
	})

	return (
		<tr className={deleted ? "rl-muted" : undefined}>
			<td className={global ? "rl-muted" : undefined}>{optionSystemLabel(option.systemId, systems)}</td>
			<td>
				<code className="rl-chip">{option.optionName}</code>
			</td>
			<td>
				<span className="rl-pill-list">
					{values.map((v, i) => (
						<code key={`${i}-${v}`} className="rl-chip">
							{v}
						</code>
					))}
				</span>
			</td>
			<td className="rl-muted">{option.remark || "—"}</td>
			<td>
				{deleted ? (
					<span className="rl-pill failed">Deleted</span>
				) : (
					<span className={`rl-pill ${option.isActive ? "success" : ""}`}>
						{option.isActive ? "Active" : "Inactive"}
					</span>
				)}
			</td>
			<td className="rl-muted whitespace-nowrap">
				<div>{formatDate(changedAt)}</div>
				{changedBy && <div>{changedBy}</div>}
			</td>
			{!readOnly && (
				<td className="rl-actions-col">
					{!deleted && (
						<div className="rl-row-actions">
							{mutation.isError && (
								<span className="rl-state failed" role="alert">
									{getErrorMessage(mutation.error)}
								</span>
							)}
							{confirming ? (
								<>
									<span className="rl-state muted">Delete this option?</span>
									<button
										type="button"
										onClick={() => mutation.mutate()}
										disabled={mutation.isPending}
										className="rl-button rl-button-danger rl-button-small"
									>
										{mutation.isPending ? <Loader2 size={12} className="rl-spin" /> : <Trash2 size={12} />}
										Delete
									</button>
									<button
										type="button"
										onClick={() => setConfirming(false)}
										disabled={mutation.isPending}
										className="rl-button rl-button-ghost rl-button-small"
									>
										Cancel
									</button>
								</>
							) : (
								<>
									<button
										type="button"
										onClick={onEdit}
										disabled={disabled}
										aria-label={`Edit ${option.optionName} ${option.optionValue}`}
										title="Edit"
										className="rl-button rl-button-ghost rl-button-icon"
									>
										<Pencil size={13} />
									</button>
									<button
										type="button"
										onClick={() => setConfirming(true)}
										disabled={disabled}
										aria-label={`Delete ${option.optionName} ${option.optionValue}`}
										title="Delete"
										className="rl-button rl-button-ghost rl-button-icon"
									>
										<Trash2 size={13} />
									</button>
								</>
							)}
						</div>
					)}
				</td>
			)}
		</tr>
	)
}
