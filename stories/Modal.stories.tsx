import type { Meta, StoryObj } from "@storybook/react-vite"
import { fn } from "storybook/test"
import { Modal, type ModalType } from "../app/features/ui/Modal"

const modalTypes: ModalType[] = ["default", "info", "warning", "success", "error"]

const longMessage =
	"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."

const meta = {
	title: "Components/Modal",
	component: Modal,
	tags: ["autodocs"],
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"Modal supports default, info, warning, success, and error types, long message content, required submit action, optional reject/close footer actions, and a header close control.",
			},
		},
	},
	argTypes: {
		type: {
			control: "select",
			options: modalTypes,
		},
		title: { control: "text" },
		message: { control: "text" },
		closable: { control: "boolean" },
		showReject: { control: "boolean" },
		showClose: { control: "boolean" },
		inline: { control: "boolean" },
		open: { control: false },
		onSubmit: { action: "onSubmit" },
		onReject: { action: "onReject" },
		onClose: { action: "onClose" },
		onOpenChange: { action: "onOpenChange" },
	},
	args: {
		inline: true,
		type: "default",
		title: "Modal Title",
		message: longMessage,
		closable: true,
		showReject: true,
		showClose: true,
		onSubmit: fn(),
		onReject: fn(),
		onClose: fn(),
		onOpenChange: fn(),
	},
} satisfies Meta<typeof Modal>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Info: Story = {
	args: {
		type: "info",
	},
}

export const Warning: Story = {
	args: {
		type: "warning",
	},
}

export const Success: Story = {
	args: {
		type: "success",
	},
}

export const ErrorType: Story = {
	args: {
		type: "error",
	},
}

export const SubmitOnly: Story = {
	args: {
		showReject: false,
		showClose: false,
	},
}

export const SubmitAndReject: Story = {
	args: {
		showClose: false,
	},
}

export const TypeMatrix: Story = {
	render: () => (
		<div className="vc-modal-demo__matrix">
			{modalTypes.map((type) => (
				<div key={type} className="vc-modal-demo__matrix-row">
					<span className="vc-modal-demo__matrix-label">{type}</span>
					<Modal inline type={type} title="Modal Title" message={longMessage} />
				</div>
			))}
		</div>
	),
	parameters: {
		layout: "fullscreen",
	},
	decorators: [
		(StoryComponent) => (
			<div className="vc-modal-demo">
				<StoryComponent />
			</div>
		),
	],
}

export const DarkModeMatrix: Story = {
	render: () => (
		<div className="vc-modal-demo vc-modal-demo--dark">
			<div className="vc-modal-demo__matrix">
				{modalTypes.map((type) => (
					<div key={type} className="vc-modal-demo__matrix-row">
						<span className="vc-modal-demo__matrix-label">{type}</span>
						<Modal inline type={type} title="Modal Title" message={longMessage} />
					</div>
				))}
			</div>
		</div>
	),
	parameters: {
		layout: "fullscreen",
	},
}
