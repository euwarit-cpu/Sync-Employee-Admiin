import { ChevronLeft, ChevronRight } from "lucide-react"
import { Fragment, useMemo, useState } from "react"
import { Button, type ButtonSize, type ButtonVariant } from "@/features/ui/Button"
import { Table, type VcTableAction, type VcTableColumn } from "@/features/ui/table"

type DemoRow = {
	id: string
	name: string
	status: string
}

const variants: ButtonVariant[] = ["primary", "secondary", "tertiary"]
const sizes: ButtonSize[] = ["xs", "sm", "md", "lg"]
const states = ["default", "hover", "active", "focus", "disable"] as const

const rows: DemoRow[] = [
	{ id: "1", name: "Customer onboarding", status: "Ready" },
	{ id: "2", name: "Monthly report", status: "Review" },
	{ id: "3", name: "Release checklist", status: "Pending" },
]

const columns: VcTableColumn<DemoRow>[] = [
	{ key: "name", title: "Name", dataIndex: "name" },
	{ key: "status", title: "Status", dataIndex: "status", align: "center" },
]

const leftIcon = <ChevronLeft aria-hidden="true" />
const rightIcon = <ChevronRight aria-hidden="true" />

export default function ButtonDemoPage() {
	const [clickCount, setClickCount] = useState(0)

	const actions: VcTableAction<DemoRow>[] = useMemo(
		() => [
			{
				key: "open",
				label: "Open",
				icon: <ChevronRight aria-hidden="true" />,
				onClick: () => setClickCount((current) => current + 1),
			},
		],
		[]
	)

	return (
		<div className="vc-button-demo">
			<section className="vc-button-demo__section">
				<h2 className="vc-button-demo__title">Button</h2>
				<div className="vc-button-demo__preview">
					{variants.map((variant) => (
						<div key={variant} className="vc-button-demo__variant">
							<span className="vc-button-demo__variant-label">{variant}</span>
							<Button
								variant={variant}
								leftIcon={leftIcon}
								rightIcon={rightIcon}
								onClick={() => setClickCount((current) => current + 1)}
							>
								Button
							</Button>
						</div>
					))}
				</div>
				<span className="vc-button-demo__status">Clicked {clickCount} time(s)</span>
			</section>

			<section className="vc-button-demo__section">
				<h3 className="vc-button-demo__title">Sizes</h3>
				<div className="vc-button-demo__group">
					{sizes.map((size) => (
						<Button key={size} size={size} leftIcon={leftIcon} rightIcon={rightIcon}>
							{size.toUpperCase()}
						</Button>
					))}
				</div>
			</section>

			<section className="vc-button-demo__section">
				<h3 className="vc-button-demo__title">State Matrix</h3>
				{variants.map((variant) => (
					<div key={variant} className="vc-button-demo__matrix-card">
						<div className="vc-button-demo__matrix-card-head">
							<span className="vc-button-demo__matrix-title">{variant}</span>
							<span className="vc-button-demo__matrix-meta">5 states / 4 sizes</span>
						</div>
						<div className="vc-button-demo__matrix">
							<div className="vc-button-demo__matrix-corner">State</div>
							{sizes.map((size) => (
								<div key={`${variant}-${size}`} className="vc-button-demo__matrix-head">
									{size}
								</div>
							))}

							{states.map((state) => (
								<Fragment key={`${variant}-${state}`}>
									<div className="vc-button-demo__matrix-row-label">{state}</div>
									{sizes.map((size) => (
										<div key={`${variant}-${state}-${size}`} className="vc-button-demo__matrix-cell">
											<Button
												variant={variant}
												size={size}
												disabled={state === "disable"}
												data-state={state === "default" || state === "disable" ? undefined : state}
												leftIcon={leftIcon}
												rightIcon={rightIcon}
											>
												Button
											</Button>
										</div>
									))}
								</Fragment>
							))}
						</div>
					</div>
				))}
			</section>

			<section className="vc-button-demo__section">
				<h3 className="vc-button-demo__title">Inside Table</h3>
				<div className="vc-button-demo__panel">
					<Table
						rowKey="id"
						columns={columns}
						dataSource={rows}
						bordered
						actionsColumnTitle="Action"
						actions={actions}
					/>
				</div>
			</section>
		</div>
	)
}
