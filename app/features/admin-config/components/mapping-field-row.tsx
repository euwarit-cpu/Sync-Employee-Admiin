import { useMutation, useQueryClient } from "@tanstack/react-query"
import { ArrowRight, Loader2, Pencil, Trash2 } from "lucide-react"
import { useState } from "react"
import type { MappingField } from "../interfaces"
import { deleteMappingField, getErrorMessage } from "../services"

interface MappingFieldRowProps {
	field: MappingField
	onEdit: () => void
	disabled?: boolean
	/** Viewer role: no edit / delete actions. */
	readOnly?: boolean
}

export default function MappingFieldRow({ field, onEdit, disabled, readOnly = false }: MappingFieldRowProps) {
	const queryClient = useQueryClient()
	const [confirming, setConfirming] = useState(false)

	const mutation = useMutation({
		mutationFn: () => deleteMappingField(field.sourceSystemMappingFieldId),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["getMappingFields", field.syncSystemId] }),
		onSettled: () => setConfirming(false),
	})

	return (
		<tr>
			<td>
				<code className="rl-chip">{field.sourceSystemField}</code>
			</td>
			<td className="rl-arrow-col">
				<ArrowRight size={12} />
			</td>
			<td>
				<code className="rl-chip">{field.targetSystemField}</code>
			</td>
			<td className="rl-muted">{field.tableName || "—"}</td>
			{!readOnly && (
				<td className="rl-actions-col">
					<div className="rl-row-actions">
						{mutation.isError && (
							<span className="rl-state failed" role="alert">
								{getErrorMessage(mutation.error)}
							</span>
						)}
						{confirming ? (
							<>
								<span className="rl-state muted">Delete this mapping?</span>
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
									aria-label={`Edit ${field.sourceSystemField}`}
									title="Edit"
									className="rl-button rl-button-ghost rl-button-icon"
								>
									<Pencil size={13} />
								</button>
								<button
									type="button"
									onClick={() => setConfirming(true)}
									disabled={disabled}
									aria-label={`Delete ${field.sourceSystemField}`}
									title="Delete"
									className="rl-button rl-button-ghost rl-button-icon"
								>
									<Trash2 size={13} />
								</button>
							</>
						)}
					</div>
				</td>
			)}
		</tr>
	)
}
