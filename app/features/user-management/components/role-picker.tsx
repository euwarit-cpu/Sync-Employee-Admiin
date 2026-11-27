const roleHints: Record<string, string> = {
	admin: "Full access, including user management",
	viewer: "Read-only access to admin config",
	user: "No admin access",
}

interface RolePickerProps {
	options: string[]
	value: string[]
	onChange: (roles: string[]) => void
	/** Roles that cannot be unticked (e.g. an admin's own admin role). */
	locked?: string[]
	disabled?: boolean
	label?: string
}

export default function RolePicker({
	options,
	value,
	onChange,
	locked = [],
	disabled,
	label = "Roles",
}: RolePickerProps) {
	const toggle = (role: string, checked: boolean) => {
		const next = checked ? [...value, role] : value.filter((r) => r !== role)
		onChange(options.filter((r) => next.includes(r)))
	}

	return (
		<fieldset className="rl-role-picker" aria-label={label} disabled={disabled}>
			{options.map((role) => (
				<label key={role} className="rl-role-option" title={roleHints[role]}>
					<input
						type="checkbox"
						checked={value.includes(role)}
						disabled={locked.includes(role)}
						onChange={(e) => toggle(role, e.target.checked)}
					/>
					<span>{role}</span>
				</label>
			))}
		</fieldset>
	)
}
