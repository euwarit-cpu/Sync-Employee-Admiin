import { Fragment, useState } from "react"
import { Radio } from "@/features/ui"

type ChangeLog = {
	name: string
	value: boolean | string
	time: string
}

type RadioOption = {
	label: string
	value: string
}

const stateLabels: Array<{ label: string; checked: boolean }> = [
	{ label: "Unselected", checked: false },
	{ label: "Selected", checked: true },
]

const interactionLabels = ["Default", "Hover", "Focus", "Disable"]

const groupOptions: RadioOption[] = [
	{ label: "Option 1", value: "option-1" },
	{ label: "Option 2", value: "option-2" },
	{ label: "Option 3", value: "option-3" },
	{ label: "Option 4", value: "option-4" },
]

function MatrixRadio({ checked, label, mode }: { checked: boolean; label?: string; mode: string }) {
	return (
		<Radio
			checked={checked}
			label={label}
			disabled={mode === "Disable"}
			className={mode === "Focus" ? "vc-radio--demo-focus" : undefined}
			onCheckedChange={() => undefined}
			aria-label={label ? `${label} ${mode}` : `${checked ? "Selected" : "Unselected"} ${mode}`}
		/>
	)
}

function RadioMatrix({ withLabel }: { withLabel?: boolean }) {
	return (
		<div className={`vc-radio-demo__matrix${withLabel ? " vc-radio-demo__matrix--with-label" : ""}`}>
			<div />
			{interactionLabels.map((label) => (
				<div key={label} className="vc-radio-demo__matrix-head">
					{label}
				</div>
			))}
			{stateLabels.map((state) => (
				<Fragment key={state.label}>
					<div className="vc-radio-demo__matrix-row-label">{state.label}</div>
					{interactionLabels.map((mode) => (
						<MatrixRadio
							key={`${state.label}-${mode}`}
							checked={state.checked}
							label={withLabel ? "Label" : undefined}
							mode={mode}
						/>
					))}
				</Fragment>
			))}
		</div>
	)
}

function RadioOptionGroup({
	name,
	title,
	value,
	onChange,
}: {
	name: string
	title: string
	value: string
	onChange: (value: string) => void
}) {
	return (
		<div className="vc-radio-demo__option-group">
			<div className="vc-radio-demo__option-group-title">{title}</div>
			<div className="vc-radio-demo__option-list">
				{groupOptions.map((option) => (
					<Radio
						key={option.value}
						name={name}
						value={option.value}
						label={option.label}
						checked={value === option.value}
						onCheckedChange={(checked) => {
							if (checked) {
								onChange(option.value)
							}
						}}
					/>
				))}
			</div>
		</div>
	)
}

export default function RadioDemoPage() {
	const [withoutLabel, setWithoutLabel] = useState(true)
	const [withLabel, setWithLabel] = useState(true)
	const [defaultSelected] = useState(true)
	const [groupOne, setGroupOne] = useState("option-1")
	const [groupTwo, setGroupTwo] = useState("option-3")
	const [lastChanged, setLastChanged] = useState<ChangeLog | null>(null)

	const updateChangeLog = (name: string, value: boolean | string) => {
		setLastChanged({
			name,
			value,
			time: new Date().toLocaleTimeString(),
		})
	}

	const handleControlledChange = (name: string, setter: (value: boolean) => void) => (checked: boolean) => {
		setter(checked)
		updateChangeLog(name, checked)
	}

	const handleGroupChange = (name: string, setter: (value: string) => void) => (value: string) => {
		setter(value)
		updateChangeLog(name, value)
	}

	return (
		<div className="vc-radio-demo">
			<section className="vc-radio-demo__hero">
				<div>
					<h2 className="vc-radio-demo__title">Radio</h2>
					<p className="vc-radio-demo__description">
						Standalone radios can be clicked again to clear when allowDeselect is enabled. Radio groups use separate
						names and allow one selected option per group.
					</p>
				</div>
				{lastChanged ? (
					<span className="vc-radio-demo__status">
						{lastChanged.name}: {String(lastChanged.value)} at {lastChanged.time}
					</span>
				) : null}
			</section>

			<section className="vc-radio-demo__section">
				<div className="vc-radio-demo__preview">
					<div className="vc-radio-demo__group">
						<h3 className="vc-radio-demo__subtitle">Without Label</h3>
						<Radio
							allowDeselect
							checked={withoutLabel}
							onCheckedChange={handleControlledChange("Without Label", setWithoutLabel)}
							aria-label="Radio without label"
						/>
					</div>
					<div className="vc-radio-demo__group">
						<h3 className="vc-radio-demo__subtitle">With Label</h3>
						<Radio
							allowDeselect
							label="Label"
							checked={withLabel}
							onCheckedChange={handleControlledChange("With Label", setWithLabel)}
						/>
					</div>
					<div className="vc-radio-demo__group">
						<h3 className="vc-radio-demo__subtitle">Default Selected</h3>
						<Radio
							allowDeselect
							label={`Default is ${String(defaultSelected)}`}
							defaultChecked={defaultSelected}
							onCheckedChange={(checked) => updateChangeLog("Default Selected", checked)}
						/>
					</div>
				</div>
			</section>

			<section className="vc-radio-demo__section">
				<div className="vc-radio-demo__section-heading">
					<div>
						<h3 className="vc-radio-demo__title">Radio Groups</h3>
						<p className="vc-radio-demo__description">Each group has its own name and selected value.</p>
					</div>
				</div>
				<div className="vc-radio-demo__groups-grid">
					<RadioOptionGroup
						name="radio-demo-group-1"
						title="Group 1"
						value={groupOne}
						onChange={handleGroupChange("Group 1", setGroupOne)}
					/>
					<RadioOptionGroup
						name="radio-demo-group-2"
						title="Group 2"
						value={groupTwo}
						onChange={handleGroupChange("Group 2", setGroupTwo)}
					/>
				</div>
			</section>

			<section className="vc-radio-demo__mode-grid">
				<div className="vc-radio-demo__mode-panel" data-theme="light">
					<h3 className="vc-radio-demo__title">Light Mode</h3>
					<div className="vc-radio-demo__matrix-wrap">
						<h4 className="vc-radio-demo__subtitle">Without Label</h4>
						<RadioMatrix />
					</div>
					<div className="vc-radio-demo__matrix-wrap">
						<h4 className="vc-radio-demo__subtitle">With Label</h4>
						<RadioMatrix withLabel />
					</div>
				</div>

				<div className="vc-radio-demo__mode-panel" data-theme="dark">
					<h3 className="vc-radio-demo__title">Dark Mode</h3>
					<div className="vc-radio-demo__matrix-wrap">
						<h4 className="vc-radio-demo__subtitle">Without Label</h4>
						<RadioMatrix />
					</div>
					<div className="vc-radio-demo__matrix-wrap">
						<h4 className="vc-radio-demo__subtitle">With Label</h4>
						<RadioMatrix withLabel />
					</div>
				</div>
			</section>
		</div>
	)
}
