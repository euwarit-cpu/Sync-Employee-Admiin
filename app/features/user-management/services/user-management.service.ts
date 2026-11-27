import { isAxiosError } from "axios"
import { axiosClient } from "@/lib/axios-client.lib"
import type { CreateUserInput, ManagedUser, UserListResponse, UserMutationResponse } from "../interfaces"

const USERS_URL = "/api/admin/v1/users"

export const usersQueryKey = ["getUsers"] as const

const ensureResult = (data: UserMutationResponse, action: string): ManagedUser => {
	if (!data?.result) throw new Error(data?.message ?? `Failed to ${action}`)
	return data.result
}

const getUsers = () => axiosClient.get<UserListResponse>(USERS_URL).then((r) => r.data)

const createUser = (input: CreateUserInput) =>
	axiosClient.post<UserMutationResponse>(USERS_URL, input).then((r) => ensureResult(r.data, "create user"))

const updateUserRoles = (userId: string, roles: string[]) =>
	axiosClient
		.put<UserMutationResponse>(`${USERS_URL}/${userId}/roles`, { roles })
		.then((r) => ensureResult(r.data, "update roles"))

const setUserActive = (userId: string, isActive: boolean) =>
	axiosClient
		.put<UserMutationResponse>(`${USERS_URL}/${userId}/active`, { isActive })
		.then((r) => ensureResult(r.data, isActive ? "activate user" : "deactivate user"))

/** 401/403 from the users API means the signed-in user is not an admin (or the token was revoked). */
const isForbidden = (error: unknown) =>
	isAxiosError(error) && (error.response?.status === 403 || error.response?.status === 401)

/** Prefer the backend `message` from the ApiResponseBase envelope over axios' generic text. */
const getErrorMessage = (error: unknown): string => {
	if (isAxiosError(error)) {
		const message = (error.response?.data as { message?: string } | undefined)?.message
		if (message) return message
		if (error.response?.status === 403) return "You do not have permission to do this."
	}
	return error instanceof Error ? error.message : "Unexpected error"
}

export { createUser, getErrorMessage, getUsers, isForbidden, setUserActive, updateUserRoles }
