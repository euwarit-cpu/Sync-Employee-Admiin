import { Activity } from "lucide-react"

export default function Brand({ name = "sync" }: { name?: string }) {
	return (
		<span className="rl-brand">
			<span className="rl-brand-icon">
				<Activity size={18} />
			</span>
			<span>
				{name}
				<span className="rl-brand-period">.</span>
			</span>
		</span>
	)
}
