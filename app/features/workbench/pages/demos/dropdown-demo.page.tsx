import { useMemo, useState } from "react"
import {
	Dropdown,
	type DropdownCheckMode,
	type DropdownOption,
	type DropdownTheme,
	type DropdownValue,
} from "@/features/ui"

const baseOptions: DropdownOption[] = [
	{ value: "option-1", label: "Option 1" },
	{ value: "option-2", label: "Option 2" },
	{ value: "option-3", label: "Option 3" },
	{ value: "option-4", label: "Option 4" },
	{ value: "option-5", label: "Option 5" },
]

const stateColumns: Array<{
	label: string
	state?: DropdownOption["state"]
	value?: DropdownValue
}> = [
	{ label: "Default" },
	{ label: "Hover", state: "hover" },
	{ label: "Active", value: "option-1" },
	{ label: "Disable", state: "disabled" },
]

const previewModes: Array<{ label: string; checkMode: DropdownCheckMode; value: DropdownValue; multiple?: boolean }> = [
	{ label: "Checkmark", checkMode: "checkmark", value: "option-1" },
	{ label: "Checkbox start", checkMode: "checkbox-start", value: ["option-1"], multiple: true },
	{ label: "Checkbox end", checkMode: "checkbox-end", value: ["option-1"], multiple: true },
]

function getStateOptions(state?: DropdownOption["state"]) {
	return baseOptions.map((option, index) => ({
		...option,
		state: index === 0 ? state : undefined,
	}))
}

function StateMatrix({ theme }: { theme: DropdownTheme }) {
	return (
		<section className={`vc-dropdown-demo__state-surface vc-dropdown-demo__state-surface--${theme}`}>
			<h3 className="vc-dropdown-demo__subtitle">{theme === "dark" ? "Dark Mode" : "Light Mode"}</h3>
			<div className="vc-dropdown-demo__matrix">
				{stateColumns.map((column) => (
					<div key={column.label} className="vc-dropdown-demo__matrix-column">
						<div className="vc-dropdown-demo__matrix-title">{column.label}</div>
						{previewModes.map((mode) => (
							<Dropdown
								key={`${column.label}-${mode.checkMode}`}
								panelOnly
								theme={theme}
								checkMode={mode.checkMode}
								multiple={mode.multiple}
								value={column.value ?? (mode.multiple ? [] : "")}
								options={getStateOptions(column.state)}
								ariaLabel={`${column.label} ${mode.label}`}
							/>
						))}
					</div>
				))}
			</div>
		</section>
	)
}

export default function DropdownDemoPage() {
	const [singleValue, setSingleValue] = useState<DropdownValue>("option-1")
	const [multiValue, setMultiValue] = useState<DropdownValue>(["option-1", "option-3"])
	const selectedLabels = useMemo(() => {
		const values = Array.isArray(multiValue) ? multiValue : [multiValue]

		return baseOptions
			.filter((option) => values.includes(option.value))
			.map((option) => option.label)
			.join(", ")
	}, [multiValue])

	return (
		<div className="vc-dropdown-demo">
			<section className="vc-dropdown-demo__section">
				<h2 className="vc-dropdown-demo__title">Dropdown</h2>
				<div className="vc-dropdown-demo__preview">
					{previewModes.map((mode) => (
						<Dropdown
							key={mode.checkMode}
							panelOnly
							checkMode={mode.checkMode}
							multiple={mode.multiple}
							value={mode.value}
							options={baseOptions}
							ariaLabel={mode.label}
						/>
					))}
				</div>
			</section>

			<section className="vc-dropdown-demo__section">
				<h3 className="vc-dropdown-demo__subtitle">Interactive</h3>
				<div className="vc-dropdown-demo__interactive">
					<Dropdown
						checkMode="checkmark"
						value={singleValue}
						options={baseOptions}
						placeholder="Select option"
						onValueChange={setSingleValue}
					/>
					<Dropdown
						checkMode="checkbox-start"
						multiple
						value={multiValue}
						options={baseOptions}
						placeholder="Select options"
						onValueChange={setMultiValue}
					/>
					<div className="vc-dropdown-demo__value">Selected: {selectedLabels || "None"}</div>
				</div>
			</section>

			<StateMatrix theme="light" />
			<StateMatrix theme="dark" />
		</div>
	)
}
