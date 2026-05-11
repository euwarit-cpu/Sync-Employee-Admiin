import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"
import { Alert, type AlertPlacement, type AlertVariant } from "../app/features/ui/Alert"

const variants: AlertVariant[] = ["info-band", "error", "warning", "success", "info"]
const placements: Exclude<AlertPlacement, "inline">[] = [
	"top-left",
	"top-center",
	"top-right",
	"bottom-left",
	"bottom-center",
	"bottom-right",
]

const meta = {
	title: "Components/Alert",
	component: Alert,
	tags: ["autodocs"],
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"Alert supports five Figma variants, required title, optional message/action/close controls, timed dismissal, and fixed screen placement.",
			},
		},
	},
	argTypes: {
		variant: {
			control: "select",
			options: variants,
		},
		placement: {
			control: "select",
			options: ["inline", ...placements],
		},
		title: { control: "text" },
		message: { control: "text" },
		closable: { control: "boolean" },
		duration: { control: "number" },
		defaultOpen: { control: "boolean" },
		open: { control: false },
		action: { control: false },
		onClose: { action: "onClose" },
		onOpenChange: { action: "onOpenChange" },
	},
	args: {
		variant: "info-band",
		title: "Title",
		message: "Message",
		closable: true,
		placement: "inline",
		defaultOpen: true,
	},
} satisfies Meta<typeof Alert>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
	args: {
		action: { label: "Action" },
	},
}

export const TitleOnly: Story = {
	args: {
		message: undefined,
		closable: false,
	},
}

export const WithoutMessage: Story = {
	args: {
		message: undefined,
		action: { label: "Action" },
	},
}

export const WithoutClose: Story = {
	args: {
		action: { label: "Action" },
		closable: false,
	},
}

export const Variants: Story = {
	render: () => (
		<div style={{ display: "grid", gap: "12px" }}>
			{variants.map((variant) => (
				<Alert key={variant} variant={variant} title="Title" message="Message" action={{ label: "Action" }} />
			))}
		</div>
	),
}

export const StateMatrix: Story = {
	render: () => (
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
	),
	parameters: {
		layout: "fullscreen",
	},
	decorators: [
		(StoryComponent) => (
			<div style={{ padding: "32px", overflowX: "auto" }}>
				<StoryComponent />
			</div>
		),
	],
}

export const DarkModeMatrix: Story = {
	render: () => (
		<div className="vc-alert-demo vc-alert-demo--dark">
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
		</div>
	),
	parameters: {
		layout: "fullscreen",
	},
}

export const TimedPlacement: Story = {
	render: () => {
		const [key, setKey] = useState(0)

		return (
			<div style={{ display: "grid", gap: "16px", minWidth: "360px" }}>
				<button type="button" className="vc-alert-demo__button" onClick={() => setKey((value) => value + 1)}>
					Show top-right alert
				</button>
				<Alert
					key={key}
					variant="success"
					placement="top-right"
					title="Saved"
					message="This alert closes after 3 seconds."
					action={{ label: "Undo" }}
					duration={3000}
				/>
			</div>
		)
	},
	parameters: {
		layout: "centered",
	},
}
