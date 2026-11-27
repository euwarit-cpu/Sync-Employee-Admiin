import { useMutation, useQueryClient } from "@tanstack/react-query"
import { ArrowRight, Check, Loader2, X } from "lucide-react"
import { type KeyboardEvent, useState } from "react"
import type { MappingField, MappingFieldInput } from "../interfaces"
import { createMappingField, getErrorMessage, updateMappingField } from "../services"

type FieldKey = "sourceSystemField" | "targetSystemField" | "tableName"

/** Column limits from mas_source_system_mapping_field (DDL.sql). */
const fieldRules: { key: FieldKey; label: string; placeholder: string; max: number }[] = [
	{ key: "sourceSystemField", label: "Source field", placeholder: "e.g. EmployeeID", max: 50 },
	{ key: "targetSystemField", label: "Target field", placeholder: "e.g. emp_id", max: 100 },
	{ key: "tableName", label: "Table", placeholder: "e.g. pck_employee", max: 100 },
]

type Values = Record<FieldKey, string>
type Errors = Partial<Record<FieldKey, string>>

function validate(values: Values): Errors {
	const errors: Errors = {}
	for (const rule of fieldRules) {
		const value = values[rule.key].trim()
		if (!value) errors[rule.key] = `${rule.label} is required`
		else if (value.length > rule.max) errors[rule.key] = `Max ${rule.max} characters`
	}
	return errors
}

interface MappingFieldFormRowProps {
	syncSystemId: string
	/** When set the row edits this mapping, otherwise it creates a new one. */
	field?: MappingField
	onDone: () => void
}

export default function MappingFieldFormRow({ syncSystemId, field, onDone }: MappingFieldFormRowProps) {
	const queryClient = useQueryClient()
	const [values, setValues] = useState<Values>({
		sourceSystemField: field?.sourceSystemField ?? "",
		targetSystemField: field?.targetSystemField ?? "",
		tableName: field?.tableName ?? "",
	})
	const [errors, setErrors] = useState<Errors>({})

	const mutation = useMutation({
		mutationFn: (input: MappingFieldInput) =>
			field
				? updateMappingField({ ...input, sourceSystemMappingFieldId: field.sourceSystemMappingFieldId })
				: createMappingField(input),
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: ["getMappingFields", syncSystemId] })
			onDone()
		},
	})

	const submit = () => {
		const nextErrors = validate(values)
		setErrors(nextErrors)
		if (Object.keys(nextErrors).length > 0) return
		mutation.mutate({
			syncSystemId,
			sourceSystemField: values.sourceSystemField.trim(),
			targetSystemField: values.targetSystemField.trim(),
			tableName: values.tableName.trim(),
		})
	}

	const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
		if (e.key === "Enter") submit()
		if (e.key === "Escape") onDone()
	}

	const renderInput = (key: FieldKey) => {
		const rule = fieldRules.find((r) => r.key === key)
		if (!rule) return null
		return (
			<div className="rl-cell-field">
				<input
					className={`rl-input ${errors[key] ? "invalid" : ""}`}
					aria-label={rule.label}
					aria-invalid={errors[key] ? true : undefined}
					placeholder={rule.placeholder}
					value={values[key]}
					maxLength={rule.max}
					disabled={mutation.isPending}
					onChange={(e) => setValues((prev) => ({ ...prev, [key]: e.target.value }))}
					onKeyDown={handleKeyDown}
				/>
				{errors[key] && <span className="rl-field-error">{errors[key]}</span>}
			</div>
		)
	}

	return (
		<tr className="editing">
			<td>{renderInput("sourceSystemField")}</td>
			<td className="rl-arrow-col">
				<ArrowRight size={12} />
			</td>
			<td>{renderInput("targetSystemField")}</td>
			<td>{renderInput("tableName")}</td>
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
						{field ? "Save" : "Add"}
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
