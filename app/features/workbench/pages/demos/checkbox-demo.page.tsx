import { Fragment, useMemo, useState } from "react"
import { Checkbox, type CheckboxState } from "@/features/ui/Checkbox"
import { Table, type VcTableColumn } from "@/features/ui/table"

type DemoRow = {
	id: string
	name: string
	role: string
	status: string
}

const rows: DemoRow[] = [
	{ id: "1", name: "John Carter", role: "Frontend Developer", status: "Ready" },
	{ id: "2", name: "Emily Stone", role: "UI Designer", status: "Review" },
	{ id: "3", name: "Michael Lee", role: "Business Analyst", status: "Pending" },
	{ id: "4", name: "Sophia Turner", role: "QA Engineer", status: "Ready" },
]

const columns: VcTableColumn<DemoRow>[] = [
	{ key: "name", title: "Name", dataIndex: "name" },
	{ key: "role", title: "Role", dataIndex: "role" },
	{ key: "status", title: "Status", dataIndex: "status", align: "center" },
]

const stateLabels: Array<{ label: string; props: { checked?: boolean; indeterminate?: boolean } }> = [
	{ label: "Unselected", props: { checked: false } },
	{ label: "Selected", props: { checked: true } },
	{ label: "Indeterminate", props: { checked: false, indeterminate: true } },
]

const interactionLabels = ["Default", "Hover", "Focus", "Disable"]

export default function CheckboxDemoPage() {
	const [checked, setChecked] = useState(true)
	const [labelChecked, setLabelChecked] = useState(true)
	const [triState, setTriState] = useState<CheckboxState>("indeterminate")
	const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>(["1", "3"])

	const selectedSummary = useMemo(() => {
		if (selectedRowKeys.length === 0) return "No Check"
		if (selectedRowKeys.length === rows.length) return "Check All"
		return "Check Some"
	}, [selectedRowKeys])

	const cycleTriState = () => {
		setTriState((current) => {
			if (current === false) return true
			if (current === true) return "indeterminate"
			return false
		})
	}

	return (
		<div className="vc-checkbox-demo">
			<section className="vc-checkbox-demo__section">
				<h2 className="vc-checkbox-demo__title">Checkbox</h2>
				<div className="vc-checkbox-demo__preview">
					<div className="vc-checkbox-demo__group">
						<h3 className="vc-checkbox-demo__subtitle">Without Label</h3>
						<Checkbox checked={checked} onCheckedChange={setChecked} aria-label="Without label checkbox" />
					</div>
					<div className="vc-checkbox-demo__group">
						<h3 className="vc-checkbox-demo__subtitle">With Label</h3>
						<Checkbox label="Label" checked={labelChecked} onCheckedChange={setLabelChecked} />
					</div>
					<div className="vc-checkbox-demo__group">
						<h3 className="vc-checkbox-demo__subtitle">Tri-state</h3>
						<Checkbox
							label={triState === "indeterminate" ? "Indeterminate" : triState ? "Selected" : "Unselected"}
							checked={triState === true}
							indeterminate={triState === "indeterminate"}
							onCheckedChange={(nextChecked) => setTriState(nextChecked)}
						/>
						<button type="button" className="vc-checkbox-demo__button" onClick={cycleTriState}>
							Cycle
						</button>
					</div>
				</div>
			</section>

			<section className="vc-checkbox-demo__section">
				<h3 className="vc-checkbox-demo__title">State Matrix</h3>
				<div className="vc-checkbox-demo__matrix">
					<div />
					{interactionLabels.map((label) => (
						<div key={label} className="vc-checkbox-demo__matrix-head">
							{label}
						</div>
					))}
					{stateLabels.map((state) => (
						<Fragment key={state.label}>
							<div key={`${state.label}-label`} className="vc-checkbox-demo__matrix-row-label">
								{state.label}
							</div>
							{interactionLabels.map((mode) => (
								<Checkbox
									key={`${state.label}-${mode}`}
									{...state.props}
									disabled={mode === "Disable"}
									onCheckedChange={() => undefined}
									aria-label={`${state.label} ${mode}`}
								/>
							))}
						</Fragment>
					))}
				</div>
			</section>

			<section className="vc-checkbox-demo__section">
				<h3 className="vc-checkbox-demo__title">With Label</h3>
				<div className="vc-checkbox-demo__matrix vc-checkbox-demo__matrix--with-label">
					<div />
					{interactionLabels.map((label) => (
						<div key={label} className="vc-checkbox-demo__matrix-head">
							{label}
						</div>
					))}
					{stateLabels.map((state) => (
						<Fragment key={state.label}>
							<div key={`${state.label}-with-label`} className="vc-checkbox-demo__matrix-row-label">
								{state.label}
							</div>
							{interactionLabels.map((mode) => (
								<Checkbox
									key={`${state.label}-with-${mode}`}
									{...state.props}
									label="Label"
									disabled={mode === "Disable"}
									onCheckedChange={() => undefined}
								/>
							))}
						</Fragment>
					))}
				</div>
			</section>

			<section className="vc-checkbox-demo__section">
				<div className="vc-checkbox-demo__section-heading">
					<h3 className="vc-checkbox-demo__title">Table Selection</h3>
					<span className="vc-checkbox-demo__status">{selectedSummary}</span>
				</div>
				<Table
					rowKey="id"
					columns={columns}
					dataSource={rows}
					selectable
					bordered
					selectedRowKeys={selectedRowKeys}
					onSelectedRowKeysChange={setSelectedRowKeys}
				/>
			</section>
		</div>
	)
}
