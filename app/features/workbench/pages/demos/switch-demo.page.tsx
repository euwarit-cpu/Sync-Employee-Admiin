import { useState } from "react"
import { Switch } from "@/features/ui"

type ChangeLog = {
	name: string
	value: boolean
	time: string
}

export default function SwitchDemoPage() {
	const [smallValue, setSmallValue] = useState(false)
	const [mediumValue, setMediumValue] = useState(true)
	const [largeValue, setLargeValue] = useState(false)
	const [eventValue, setEventValue] = useState(false)

	const [lastChanged, setLastChanged] = useState<ChangeLog | null>(null)

	const updateChangeLog = (name: string, value: boolean) => {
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

	const handleEventOnlyChange = (checked: boolean) => {
		setEventValue(checked)
		updateChangeLog("Event Only", checked)
		console.log("Switch onChange:", checked)
	}

	return (
		<div className="space-y-6">
			<div>
				<h2 className="text-lg font-semibold">Switch Demo</h2>
				<p className="text-sm text-gray-500">Example binding value & event onChange</p>
			</div>

			<div className="space-y-4 rounded-lg border p-4">
				<h3 className="font-medium">1. Controlled: checked + onChange</h3>

				<div className="flex items-center gap-4">
					<span className="w-36 text-sm">Small</span>
					<Switch
						size="sm"
						checked={smallValue}
						onCheckedChange={handleControlledChange("Small", setSmallValue)}
						aria-label="Small Switch"
					/>
					<span className="text-sm font-medium">{smallValue ? "ON" : "OFF"}</span>
					<span className="text-xs text-gray-500">bind: {String(smallValue)}</span>
				</div>

				<div className="flex items-center gap-4">
					<span className="w-36 text-sm">Medium</span>
					<Switch
						size="md"
						checked={mediumValue}
						onCheckedChange={handleControlledChange("Medium", setMediumValue)}
						aria-label="Medium Switch"
					/>
					<span className="text-sm font-medium">{mediumValue ? "ON" : "OFF"}</span>
					<span className="text-xs text-gray-500">bind: {String(mediumValue)}</span>
				</div>

				<div className="flex items-center gap-4">
					<span className="w-36 text-sm">Large</span>
					<Switch
						size="lg"
						checked={largeValue}
						onCheckedChange={handleControlledChange("Large", setLargeValue)}
						aria-label="Large Switch"
					/>
					<span className="text-sm font-medium">{largeValue ? "ON" : "OFF"}</span>
					<span className="text-xs text-gray-500">bind: {String(largeValue)}</span>
				</div>
			</div>

			<div className="space-y-4 rounded-lg border p-4">
				<h3 className="font-medium">2. Event onChange Demo</h3>
				<p className="text-sm text-gray-500">
					Example of handling events from the switch and updating state / triggering logic
				</p>

				<div className="flex items-center gap-4">
					<span className="w-36 text-sm">Event Only</span>
					<Switch
						size="md"
						checked={eventValue}
						onCheckedChange={handleEventOnlyChange}
						aria-label="Event Only Switch"
					/>
					<span className="text-sm font-medium">{eventValue ? "ON" : "OFF"}</span>
				</div>
			</div>

			<div className="space-y-4 rounded-lg border p-4">
				<h3 className="font-medium">3. Uncontrolled: defaultChecked</h3>
				<p className="text-sm text-gray-500">In this case, the component manages its own state internally.</p>

				<div className="flex items-center gap-4">
					<span className="w-36 text-sm">Default Off</span>
					<Switch size="md" defaultChecked={false} aria-label="Default Off" />
				</div>

				<div className="flex items-center gap-4">
					<span className="w-36 text-sm">Default On</span>
					<Switch size="md" defaultChecked aria-label="Default On" />
				</div>
			</div>

			<div className="space-y-4 rounded-lg border p-4">
				<h3 className="font-medium">4. Disabled</h3>

				<div className="flex items-center gap-4">
					<span className="w-36 text-sm">Disabled Off</span>
					<Switch size="md" checked={false} disabled aria-label="Disabled Off" />
					<span className="text-sm text-gray-500">OFF</span>
				</div>

				<div className="flex items-center gap-4">
					<span className="w-36 text-sm">Disabled On</span>
					<Switch size="md" checked disabled aria-label="Disabled On" />
					<span className="text-sm text-gray-500">ON</span>
				</div>
			</div>

			<div className="space-y-3 rounded-lg border p-4">
				<h3 className="font-medium">5. Current Binding Values</h3>
				<div className="text-sm">smallValue: {String(smallValue)}</div>
				<div className="text-sm">mediumValue: {String(mediumValue)}</div>
				<div className="text-sm">largeValue: {String(largeValue)}</div>
				<div className="text-sm">eventValue: {String(eventValue)}</div>
			</div>

			<div className="space-y-3 rounded-lg border p-4">
				<h3 className="font-medium">6. Last onChange Event</h3>

				{lastChanged ? (
					<div className="space-y-1 text-sm">
						<div>
							<span className="font-medium">Name:</span> {lastChanged.name}
						</div>
						<div>
							<span className="font-medium">Value:</span> {String(lastChanged.value)}
						</div>
						<div>
							<span className="font-medium">Time:</span> {lastChanged.time}
						</div>
					</div>
				) : (
					<div className="text-sm text-gray-500">No changes yet</div>
				)}
			</div>
		</div>
	)
}
