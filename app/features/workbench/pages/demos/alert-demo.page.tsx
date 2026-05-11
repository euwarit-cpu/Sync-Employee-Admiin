import { useState } from "react"
import { Alert, type AlertPlacement, type AlertVariant } from "@/features/ui"

const variants: AlertVariant[] = ["info-band", "error", "warning", "success", "info"]
const placements: Exclude<AlertPlacement, "inline">[] = [
	"top-left",
	"top-center",
	"top-right",
	"bottom-left",
	"bottom-center",
	"bottom-right",
]

function AlertMatrix({ dark = false }: { dark?: boolean }) {
	return (
		<div className={dark ? "vc-alert-demo vc-alert-demo--dark" : "vc-alert-demo"}>
			<section className="vc-alert-demo__section">
				<h3 className="vc-alert-demo__subtitle">Alert stage</h3>
				<div className="vc-alert-demo__matrix">
					{variants.map((variant) => (
						<div key={variant} className="vc-alert-demo__matrix-row">
							<span className="vc-alert-demo__matrix-label">{variant}</span>
							<Alert variant={variant} title="Title" message="Message" action={{ label: "Action" }} closable />
							<Alert variant={variant} title="Title" action={{ label: "Action" }} closable />
							<Alert variant={variant} title="Title" closable />
							<Alert variant={variant} title="Title" message="Message" closable />
							<Alert variant={variant} title="Title" message="Message" action={{ label: "Action" }} closable={false} />
							<Alert variant={variant} title="Title" message="Message" closable={false} />
							<Alert variant={variant} title="Title" closable={false} />
						</div>
					))}
				</div>
			</section>
		</div>
	)
}

export default function AlertDemoPage() {
	const [floatingKey, setFloatingKey] = useState(0)
	const [placement, setPlacement] = useState<Exclude<AlertPlacement, "inline">>("top-right")
	const [persistentKey, setPersistentKey] = useState(0)
	const [showPersistent, setShowPersistent] = useState(false)

	return (
		<div className="vc-alert-demo">
			<section className="vc-alert-demo__section">
				<h2 className="vc-alert-demo__title">Alert</h2>
				<div className="vc-alert-demo__row">
					<Alert variant="info-band" title="Title" closable={false} />
					<Alert variant="info-band" title="Title" message="Message" closable />
					<Alert variant="info-band" title="Title" message="Message" action={{ label: "Action" }} closable />
				</div>
			</section>

			<section className="vc-alert-demo__section">
				<h3 className="vc-alert-demo__subtitle">Placement and timing</h3>
				<div className="vc-alert-demo__actions">
					{placements.map((item) => (
						<button
							key={item}
							type="button"
							className="vc-alert-demo__button"
							onClick={() => {
								setPlacement(item)
								setFloatingKey((key) => key + 1)
							}}
						>
							{item}
						</button>
					))}
					<button
						type="button"
						className="vc-alert-demo__button"
						onClick={() => {
							setPersistentKey((key) => key + 1)
							setShowPersistent(true)
						}}
					>
						persistent
					</button>
				</div>

				<Alert
					key={floatingKey}
					placement={placement}
					variant="success"
					title="Saved"
					message="This alert closes after 3 seconds."
					action={{ label: "Undo" }}
					duration={3000}
				/>

				{showPersistent ? (
					<Alert
						key={persistentKey}
						placement="bottom-right"
						variant="warning"
						title="Manual close"
						message="This alert stays until the close button is clicked."
						duration={null}
						onClose={() => setShowPersistent(false)}
					/>
				) : null}
			</section>

			<section className="vc-alert-demo__section">
				<h3 className="vc-alert-demo__subtitle">Light Mode</h3>
				<AlertMatrix />
			</section>

			<section className="vc-alert-demo__section">
				<h3 className="vc-alert-demo__subtitle">Dark Mode</h3>
				<AlertMatrix dark />
			</section>
		</div>
	)
}
