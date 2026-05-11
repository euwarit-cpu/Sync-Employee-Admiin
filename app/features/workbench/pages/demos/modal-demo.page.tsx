import { useState } from "react"
import { Button, Modal, type ModalType } from "@/features/ui"

const modalTypes: ModalType[] = ["default", "info", "warning", "success", "error"]

const longMessage =
	"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."

function ModalMatrix({ dark = false }: { dark?: boolean }) {
	return (
		<div className={dark ? "vc-modal-demo vc-modal-demo--dark" : "vc-modal-demo"}>
			<section className="vc-modal-demo__section">
				<h3 className="vc-modal-demo__subtitle">{dark ? "Dark Mode" : "Light Mode"}</h3>
				<div className="vc-modal-demo__matrix">
					{modalTypes.map((type) => (
						<div key={type} className="vc-modal-demo__matrix-row">
							<span className="vc-modal-demo__matrix-label">{type}</span>
							<Modal inline type={type} title="Modal Title" message={longMessage} />
						</div>
					))}
				</div>
			</section>
		</div>
	)
}

export default function ModalDemoPage() {
	const [openType, setOpenType] = useState<ModalType | null>(null)
	const [actionLogs, setActionLogs] = useState<string[]>([])

	const addActionLog = (label: string) => {
		const nextLog = `${new Date().toLocaleTimeString()} - ${label}`

		console.log(nextLog)
		setActionLogs((logs) => [nextLog, ...logs].slice(0, 5))
	}

	return (
		<div className="vc-modal-demo">
			<section className="vc-modal-demo__section">
				<h2 className="vc-modal-demo__title">Modal</h2>
				<div className="vc-modal-demo__actions">
					{modalTypes.map((type) => (
						<Button key={type} variant={type === "default" ? "primary" : "secondary"} onClick={() => setOpenType(type)}>
							Open {type}
						</Button>
					))}
				</div>
				{openType ? (
					<Modal
						type={openType}
						title="Modal Title"
						message={longMessage}
						onClose={() => {
							addActionLog("Close button")
							setOpenType(null)
						}}
						onSubmit={() => {
							addActionLog("Submit button")
							setOpenType(null)
						}}
						onReject={() => {
							addActionLog("Reject button")
							setOpenType(null)
						}}
					/>
				) : null}
				<div className="vc-modal-demo__log-panel" aria-live="polite">
					{actionLogs.length ? (
						actionLogs.map((log) => (
							<div key={log} className="vc-modal-demo__log-item">
								{log}
							</div>
						))
					) : (
						<div className="vc-modal-demo__log-empty">No action log yet</div>
					)}
				</div>
			</section>

			<section className="vc-modal-demo__section">
				<h3 className="vc-modal-demo__subtitle">Footer Container</h3>
				<div className="vc-modal-demo__matrix">
					<Modal
						inline
						title="Modal Title"
						message={longMessage}
						showClose={false}
						showReject={false}
						closable={false}
					/>
					<Modal inline title="Modal Title" message={longMessage} showClose={false} closable={false} />
					<Modal inline title="Modal Title" message={longMessage} closable={false} />
				</div>
			</section>

			<ModalMatrix />
			<ModalMatrix dark />
		</div>
	)
}
