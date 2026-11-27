import { useMutation, useQueryClient } from "@tanstack/react-query"
import { AlertTriangle, Check, Loader2, X } from "lucide-react"
import { type ChangeEvent, type FormEvent, useState } from "react"
import type { CreateUserInput } from "../interfaces"
import { createUser, getErrorMessage, usersQueryKey } from "../services"
import RolePicker from "./role-picker"

/** Same rules as the backend (UserInput in UserManagementCommands.cs). */
export const MIN_PASSWORD_LENGTH = 12
const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

type Errors = Partial<Record<keyof CreateUserInput, string>>

export function validateNewUser(values: CreateUserInput): Errors {
	const errors: Errors = {}
	const email = values.email.trim()
	if (!email || email.length > 255 || !EMAIL_PATTERN.test(email)) errors.email = "Enter a valid email"
	const username = values.username.trim()
	if (!username) errors.username = "Display name is required"
	else if (username.length > 100) errors.username = "Max 100 characters"
	if (values.password.length < MIN_PASSWORD_LENGTH) errors.password = `At least ${MIN_PASSWORD_LENGTH} characters`
	else if (values.password.length > 256) errors.password = "Max 256 characters"
	if (values.roles.length === 0) errors.roles = "Pick at least one role"
	return errors
}

interface AddUserFormProps {
	assignableRoles: string[]
	onDone: () => void
}

export default function AddUserForm({ assignableRoles, onDone }: AddUserFormProps) {
	const queryClient = useQueryClient()
	const [values, setValues] = useState<CreateUserInput>({ email: "", username: "", password: "", roles: ["viewer"] })
	const [errors, setErrors] = useState<Errors>({})

	const mutation = useMutation({
		mutationFn: createUser,
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: usersQueryKey })
			onDone()
		},
	})

	const submit = (e: FormEvent) => {
		e.preventDefault()
		const nextErrors = validateNewUser(values)
		setErrors(nextErrors)
		if (Object.keys(nextErrors).length > 0) return
		mutation.mutate({ ...values, email: values.email.trim(), username: values.username.trim() })
	}

	const bind = (key: "email" | "username" | "password") => ({
		value: values[key],
		disabled: mutation.isPending,
		"aria-invalid": errors[key] ? true : undefined,
		onChange: (e: ChangeEvent<HTMLInputElement>) => setValues((prev) => ({ ...prev, [key]: e.target.value })),
	})

	return (
		<form className="rl-panel rl-user-form" onSubmit={submit} noValidate aria-label="Add user">
			<div className="rl-panel-heading">Add user</div>
			{mutation.isError && (
				<div className="rl-alert" role="alert">
					<AlertTriangle size={12} />
					{getErrorMessage(mutation.error)}
				</div>
			)}
			<div className="rl-form-grid">
				<div className="rl-field">
					<label htmlFor="new-user-email">Email</label>
					<input
						id="new-user-email"
						type="email"
						autoComplete="off"
						placeholder="name@company.com"
						{...bind("email")}
					/>
					{errors.email && <span className="rl-field-error">{errors.email}</span>}
				</div>
				<div className="rl-field">
					<label htmlFor="new-user-name">Display name</label>
					<input id="new-user-name" autoComplete="off" maxLength={100} {...bind("username")} />
					{errors.username && <span className="rl-field-error">{errors.username}</span>}
				</div>
				<div className="rl-field">
					<label htmlFor="new-user-password">Initial password</label>
					<input
						id="new-user-password"
						type="password"
						autoComplete="new-password"
						placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
						{...bind("password")}
					/>
					{errors.password && <span className="rl-field-error">{errors.password}</span>}
				</div>
				<div className="rl-field">
					<span className="rl-field-label">Roles</span>
					<RolePicker
						options={assignableRoles}
						value={values.roles}
						onChange={(roles) => setValues((prev) => ({ ...prev, roles }))}
						disabled={mutation.isPending}
					/>
					{errors.roles && <span className="rl-field-error">{errors.roles}</span>}
				</div>
			</div>
			<div className="rl-form-actions">
				<button type="button" onClick={onDone} disabled={mutation.isPending} className="rl-button rl-button-ghost">
					<X size={12} />
					Cancel
				</button>
				<button type="submit" disabled={mutation.isPending} className="rl-button rl-button-primary">
					{mutation.isPending ? <Loader2 size={12} className="rl-spin" /> : <Check size={12} />}
					Create user
				</button>
			</div>
		</form>
	)
}
