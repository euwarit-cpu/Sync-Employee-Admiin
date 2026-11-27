import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Check, Loader2, Power, PowerOff, ShieldCheck, X } from "lucide-react"
import { useState } from "react"
import type { ManagedUser } from "../interfaces"
import { getErrorMessage, setUserActive, updateUserRoles, usersQueryKey } from "../services"
import RolePicker from "./role-picker"
import RolePills from "./role-pills"

const formatDate = (value?: string | null) =>
	value ? new Date(value).toLocaleString("sv-SE").replace("T", " ").slice(0, 16) : "—"

interface UserRowProps {
	user: ManagedUser
	assignableRoles: string[]
	/** The signed-in admin: cannot drop their own admin role or deactivate themselves. */
	isSelf: boolean
}

export default function UserRow({ user, assignableRoles, isSelf }: UserRowProps) {
	const queryClient = useQueryClient()
	const [editing, setEditing] = useState(false)
	const [roles, setRoles] = useState<string[]>(user.roles)
	const [confirmingDeactivate, setConfirmingDeactivate] = useState(false)

	const refresh = () => queryClient.invalidateQueries({ queryKey: usersQueryKey })

	const rolesMutation = useMutation({
		mutationFn: () => updateUserRoles(user.userId, roles),
		onSuccess: async () => {
			await refresh()
			setEditing(false)
		},
	})

	const activeMutation = useMutation({
		mutationFn: (isActive: boolean) => setUserActive(user.userId, isActive),
		onSuccess: refresh,
		onSettled: () => setConfirmingDeactivate(false),
	})

	const startEditing = () => {
		setRoles(user.roles)
		rolesMutation.reset()
		setEditing(true)
	}

	const error = rolesMutation.error ?? activeMutation.error
	const busy = rolesMutation.isPending || activeMutation.isPending
	const rowClass = !user.isActive ? "inactive" : editing ? "editing" : ""

	return (
		<tr className={rowClass}>
			<td>
				<div className="rl-name">
					{user.username}
					{isSelf && <span className="rl-meta">you</span>}
				</div>
				<div className="rl-muted">{user.email}</div>
			</td>
			<td>
				{editing ? (
					<RolePicker
						label={`Roles for ${user.email}`}
						options={assignableRoles}
						value={roles}
						onChange={setRoles}
						locked={isSelf ? ["admin"] : []}
						disabled={busy}
					/>
				) : (
					<RolePills roles={user.roles} />
				)}
			</td>
			<td className="rl-status-col">
				<span className="rl-pill-list">
					<span className={`rl-pill ${user.isActive ? "success" : "failed"}`}>
						<span className={`rl-dot ${user.isActive ? "success" : ""}`} />
						{user.isActive ? "Active" : "Inactive"}
					</span>
					{user.isLocked && <span className="rl-pill failed">Locked</span>}
				</span>
			</td>
			<td className="rl-muted">{formatDate(user.lastLoginDt)}</td>
			<td className="rl-actions-col">
				<div className="rl-row-actions">
					{error && (
						<span className="rl-state failed" role="alert">
							{getErrorMessage(error)}
						</span>
					)}
					{editing && (
						<>
							<button
								type="button"
								onClick={() => rolesMutation.mutate()}
								disabled={busy || roles.length === 0}
								className="rl-button rl-button-primary rl-button-small"
							>
								{rolesMutation.isPending ? <Loader2 size={12} className="rl-spin" /> : <Check size={12} />}
								Save
							</button>
							<button
								type="button"
								onClick={() => setEditing(false)}
								disabled={busy}
								className="rl-button rl-button-ghost rl-button-small"
							>
								<X size={12} />
								Cancel
							</button>
						</>
					)}
					{!editing && confirmingDeactivate && (
						<>
							<span className="rl-state muted">Deactivate and sign out?</span>
							<button
								type="button"
								onClick={() => activeMutation.mutate(false)}
								disabled={busy}
								className="rl-button rl-button-danger rl-button-small"
							>
								{activeMutation.isPending ? <Loader2 size={12} className="rl-spin" /> : <PowerOff size={12} />}
								Confirm
							</button>
							<button
								type="button"
								onClick={() => setConfirmingDeactivate(false)}
								disabled={busy}
								className="rl-button rl-button-ghost rl-button-small"
							>
								Cancel
							</button>
						</>
					)}
					{!editing && !confirmingDeactivate && (
						<>
							<button
								type="button"
								onClick={startEditing}
								disabled={busy}
								aria-label={`Edit roles for ${user.email}`}
								className="rl-button rl-button-default rl-button-small"
							>
								<ShieldCheck size={12} />
								Edit roles
							</button>
							{user.isActive ? (
								<button
									type="button"
									onClick={() => setConfirmingDeactivate(true)}
									disabled={busy || isSelf}
									title={isSelf ? "You cannot deactivate your own account" : undefined}
									aria-label={`Deactivate ${user.email}`}
									className="rl-button rl-button-ghost rl-button-small"
								>
									<PowerOff size={12} />
									Deactivate
								</button>
							) : (
								<button
									type="button"
									onClick={() => activeMutation.mutate(true)}
									disabled={busy}
									aria-label={`Activate ${user.email}`}
									className="rl-button rl-button-ghost rl-button-small"
								>
									{activeMutation.isPending ? <Loader2 size={12} className="rl-spin" /> : <Power size={12} />}
									Activate
								</button>
							)}
						</>
					)}
				</div>
			</td>
		</tr>
	)
}
