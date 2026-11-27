import { useQuery } from "@tanstack/react-query"
import { AlertTriangle, Inbox, Loader2, Search, UserPlus } from "lucide-react"
import { useState } from "react"
import { usePermissions } from "@/shared/hooks/use-permissions"
import { AddUserForm, NoPermission, UserRow } from "../components"
import { getErrorMessage, getUsers, isForbidden, usersQueryKey } from "../services"

const FALLBACK_ROLES = ["admin", "viewer", "user"]

export default function UsersPage() {
	const { ready, isAdmin, userId } = usePermissions()
	const [adding, setAdding] = useState(false)
	const [search, setSearch] = useState("")

	const { data, isLoading, isError, error } = useQuery({
		queryKey: usersQueryKey,
		queryFn: getUsers,
		enabled: ready && isAdmin,
		retry: (count, err) => !isForbidden(err) && count < 2,
	})

	if (!ready) {
		return (
			<section className="rl-panel">
				<div className="rl-empty">
					<Loader2 size={18} className="rl-spin" />
					Checking permissions…
				</div>
			</section>
		)
	}

	if (!isAdmin || (isError && isForbidden(error))) return <NoPermission />

	const users = data?.result?.items ?? []
	const assignableRoles = data?.result?.assignableRoles?.length ? data.result.assignableRoles : FALLBACK_ROLES
	const term = search.trim().toLowerCase()
	const filtered = users.filter(
		(u) => !term || [u.email, u.username, ...u.roles].some((v) => v?.toLowerCase().includes(term))
	)

	return (
		<>
			<div className="rl-page-heading">
				<div>
					<h1>Users</h1>
					<p>Who can sign in, and what they can do</p>
				</div>
				<div className="rl-page-actions">
					<button
						type="button"
						className="rl-button rl-button-primary"
						onClick={() => setAdding(true)}
						disabled={adding}
					>
						<UserPlus size={13} />
						Add user
					</button>
				</div>
			</div>

			{adding && <AddUserForm assignableRoles={assignableRoles} onDone={() => setAdding(false)} />}

			<section className="rl-panel">
				<div className="rl-toolbar">
					<div className="rl-search">
						<Search size={12} />
						<input
							className="rl-input"
							type="search"
							aria-label="Search users"
							placeholder="Search email, name or role"
							value={search}
							onChange={(e) => setSearch(e.target.value)}
						/>
					</div>
					<span className="rl-spacer" />
					{data?.result && (
						<span className="rl-muted">
							{filtered.length} of {users.length}
						</span>
					)}
				</div>

				{isLoading && (
					<div className="rl-empty">
						<Loader2 size={18} className="rl-spin" />
						Loading users…
					</div>
				)}
				{isError && (
					<div className="rl-empty failed" role="alert">
						<AlertTriangle size={18} />
						Failed to load users. {getErrorMessage(error)}
					</div>
				)}
				{data?.result && filtered.length === 0 && (
					<div className="rl-empty">
						<Inbox size={18} />
						{term ? "No users match this search." : "No users yet."}
					</div>
				)}
				{filtered.length > 0 && (
					<div className="rl-scroll">
						<table className="rl-table">
							<thead>
								<tr>
									<th>User</th>
									<th>Roles</th>
									<th>Status</th>
									<th>Last login</th>
									<th className="rl-actions-col">Actions</th>
								</tr>
							</thead>
							<tbody>
								{filtered.map((user) => (
									<UserRow
										key={user.userId}
										user={user}
										assignableRoles={assignableRoles}
										isSelf={user.userId === userId}
									/>
								))}
							</tbody>
						</table>
					</div>
				)}
			</section>
		</>
	)
}
