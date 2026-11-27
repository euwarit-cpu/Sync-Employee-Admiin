const roleTone: Record<string, string> = {
	admin: "running",
	viewer: "success",
}

interface RolePillsProps {
	roles: string[]
}

export default function RolePills({ roles }: RolePillsProps) {
	if (roles.length === 0) return <span className="rl-muted">No roles</span>
	return (
		<span className="rl-pill-list">
			{roles.map((role) => (
				<span key={role} className={`rl-pill ${roleTone[role] ?? ""}`}>
					{role}
				</span>
			))}
		</span>
	)
}
