/** ApiResponseBase envelope used by every backend endpoint. */
export interface ApiEnvelope<T> {
	status: string
	timestamp: string
	traceIdentifier: string
	messageCode?: string
	message?: string | null
	result: T | null
}

/** One row from GET /api/admin/v1/users. Never carries password data. */
export interface ManagedUser {
	userId: string
	email: string
	username: string
	roles: string[]
	isActive: boolean
	isLocked: boolean
	lastLoginDt?: string | null
	createdDt: string
	createdBy?: string | null
	updatedDt?: string | null
	updatedBy?: string | null
}

export interface ManagedUserList {
	items: ManagedUser[]
	total: number
	assignableRoles: string[]
}

export interface CreateUserInput {
	email: string
	username: string
	password: string
	roles: string[]
}

export type UserListResponse = ApiEnvelope<ManagedUserList>
export type UserMutationResponse = ApiEnvelope<ManagedUser>
