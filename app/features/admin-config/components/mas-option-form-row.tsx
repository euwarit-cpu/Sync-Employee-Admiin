import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Check, Loader2, X } from "lucide-react"
import { type KeyboardEvent, useState } from "react"
import type { MasOption, MasOptionInput, SyncSystemConfig } from "../interfaces"
import { createMasOption, getErrorMessage, MAS_OPTION_LIMITS, updateMasOption } from "../services"

interface Values {
	systemId: string
	optionName: string
	optionValue: string
	remark: string
	isActive: boolean
}

type Errors = Partial<Record<"optionName" | "optionValue" | "remark", string>>

function validate(values: Values): Errors {
	const errors: Errors = {}
	const name = values.optionName.trim()
	const value = values.optionValue.trim()
	if (!name) errors.optionName = "Option name is required"
	else if (name.length > MAS_OPTION_LIMITS.optionName)
		errors.optionName = `Max ${MAS_OPTION_LIMITS.optionName} characters`
	if (!value) errors.optionValue = "Value is required"
	else if (value.length > MAS_OPTION_LIMITS.optionValue)
		errors.optionValue = `Max ${MAS_OPTION_LIMITS.optionValue} characters`
	if (values.remark.trim().length > MAS_OPTION_LIMITS.remark)
		errors.remark = `Max ${MAS_OPTION_LIMITS.remark} characters`
	return errors
}

interface MasOptionFormRowProps {
	systems: SyncSystemConfig[]
	/** When set the row edits this option, otherwise it creates a new one. */
	option?: MasOption
	/** Pre-selected system for a new option ("" = global). */
	defaultSystemId?: string
	/** id of the <datalist> with the known option names. */
	namesListId: string
	onDone: () => void
}

export default function MasOptionFormRow({
	systems,
	option,
	defaultSystemId = "",
	namesListId,
	onDone,
}: MasOptionFormRowProps) {
	const queryClient = useQueryClient()
	// Stored systemids are lowercase; match them to the <option> value of the sync system case-insensitively.
	const initialSystemId = option ? (option.systemId?.trim() ?? "") : defaultSystemId
	const [values, setValues] = useState<Values>({
		systemId:
			systems.find((s) => s.syncSystemId.toLowerCase() === initialSystemId.toLowerCase())?.syncSystemId ??
			initialSystemId,
		optionName: option?.optionName ?? "",
		optionValue: option?.optionValue ?? "",
		remark: option?.remark ?? "",
		isActive: option?.isActive ?? true,
	})
	const [errors, setErrors] = useState<Errors>({})

	// Keep a legacy / unknown systemid (e.g. "ALL") selectable when editing such a row.
	const legacySystem =
		values.systemId && !systems.some((s) => s.syncSystemId.toLowerCase() === values.systemId.toLowerCase())
			? values.systemId
			: ""

	const mutation = useMutation({
		mutationFn: (input: MasOptionInput) => (option ? updateMasOption(option.optionId, input) : createMasOption(input)),
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: ["getMasOptions"] })
			await queryClient.invalidateQueries({ queryKey: ["getConfigAudit"] })
			onDone()
		},
	})

	const submit = () => {
		const nextErrors = validate(values)
		setErrors(nextErrors)
		if (Object.keys(nextErrors).length > 0) return
		mutation.mutate({
			systemId: values.systemId || null,
			optionName: values.optionName.trim().toUpperCase(),
			optionValue: values.optionValue.trim(),
			remark: values.remark.trim() || null,
			isActive: values.isActive,
		})
	}

	const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
		if (e.key === "Enter") submit()
		if (e.key === "Escape") onDone()
	}

	const set = <K extends keyof Values>(key: K, value: Values[K]) => setValues((prev) => ({ ...prev, [key]: value }))

	return (
		<tr className="editing">
			<td>
				<select
					className="rl-select"
					aria-label="Option sync system"
					value={values.systemId}
					disabled={mutation.isPending}
					onChange={(e) => set("systemId", e.target.value)}
				>
					<option value="">Global (no system)</option>
					{legacySystem && <option value={legacySystem}>{legacySystem}</option>}
					{systems.map((s) => (
						<option key={s.syncSystemId} value={s.syncSystemId}>
							{s.name} [{s.companyCode}] · {s.type}
						</option>
					))}
				</select>
			</td>
			<td>
				<div className="rl-cell-field">
					<input
						className={`rl-input ${errors.optionName ? "invalid" : ""}`}
						aria-label="Option name"
						aria-invalid={errors.optionName ? true : undefined}
						placeholder="e.g. CONFIGSKIPROLE"
						list={namesListId}
						value={values.optionName}
						maxLength={MAS_OPTION_LIMITS.optionName}
						disabled={mutation.isPending}
						onChange={(e) => set("optionName", e.target.value)}
						onKeyDown={handleKeyDown}
					/>
					{errors.optionName && <span className="rl-field-error">{errors.optionName}</span>}
				</div>
			</td>
			<td>
				<div className="rl-cell-field">
					<input
						className={`rl-input ${errors.optionValue ? "invalid" : ""}`}
						aria-label="Option value"
						aria-invalid={errors.optionValue ? true : undefined}
						placeholder="Value, or a,b,c"
						value={values.optionValue}
						maxLength={MAS_OPTION_LIMITS.optionValue}
						disabled={mutation.isPending}
						onChange={(e) => set("optionValue", e.target.value)}
						onKeyDown={handleKeyDown}
					/>
					<span className="rl-muted" aria-live="polite">
						{values.optionValue.length}/{MAS_OPTION_LIMITS.optionValue}
					</span>
					{errors.optionValue && <span className="rl-field-error">{errors.optionValue}</span>}
				</div>
			</td>
			<td>
				<div className="rl-cell-field">
					<input
						className={`rl-input ${errors.remark ? "invalid" : ""}`}
						aria-label="Remark"
						aria-invalid={errors.remark ? true : undefined}
						placeholder="Optional"
						value={values.remark}
						maxLength={MAS_OPTION_LIMITS.remark}
						disabled={mutation.isPending}
						onChange={(e) => set("remark", e.target.value)}
						onKeyDown={handleKeyDown}
					/>
					{errors.remark && <span className="rl-field-error">{errors.remark}</span>}
				</div>
			</td>
			<td>
				<label className="rl-role-option">
					<input
						type="checkbox"
						checked={values.isActive}
						disabled={mutation.isPending}
						onChange={(e) => set("isActive", e.target.checked)}
					/>
					<span>Active</span>
				</label>
			</td>
			<td />
			<td className="rl-actions-col">
				<div className="rl-row-actions">
					{mutation.isError && (
						<span className="rl-state failed" role="alert">
							{getErrorMessage(mutation.error)}
						</span>
					)}
					<button
						type="button"
						onClick={submit}
						disabled={mutation.isPending}
						className="rl-button rl-button-primary rl-button-small"
					>
						{mutation.isPending ? <Loader2 size={12} className="rl-spin" /> : <Check size={12} />}
						{option ? "Save" : "Add"}
					</button>
					<button
						type="button"
						onClick={onDone}
						disabled={mutation.isPending}
						className="rl-button rl-button-ghost rl-button-small"
					>
						<X size={12} />
						Cancel
					</button>
				</div>
			</td>
		</tr>
	)
}
