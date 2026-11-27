import { Lock } from "lucide-react"
import { Link } from "react-router"

interface NoPermissionProps {
	message?: string
}

export default function NoPermission({ message = "Only administrators can manage users." }: NoPermissionProps) {
	return (
		<section className="rl-panel">
			<div className="rl-empty rl-no-permission" role="alert">
				<Lock size={18} />
				<strong>No permission</strong>
				<span>{message}</span>
				<Link to="/admin-config" className="rl-button rl-button-default rl-button-small">
					Back to admin config
				</Link>
			</div>
		</section>
	)
}
