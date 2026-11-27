import { axiosClient } from "@/lib/axios-client.lib"
import type { MasOptionInput, MasOptionListResponse, MasOptionMutationResponse, MasOptionQuery } from "../interfaces"

const MAS_OPTION_URL = "/ConfigOption/v1/Options"

/** `systemId` filter value for options that belong to no sync system. */
const GLOBAL_SYSTEM_FILTER = "global"

/** Column limits of public.mas_option (DDL.sql); the backend enforces the same. */
const MAS_OPTION_LIMITS = { optionName: 500, optionValue: 500, remark: 500 } as const

const ensureResult = (data: MasOptionMutationResponse, action: string) => {
	if (!data?.result) throw new Error(data?.message ?? `Failed to ${action} option`)
	return data
}

/** Empty filters are dropped so the backend treats them as "all". */
const getMasOptions = ({ systemId, optionName, isActive, includeDeleted, page, pageSize }: MasOptionQuery) =>
	axiosClient
		.get<MasOptionListResponse>(MAS_OPTION_URL, {
			params: {
				systemId: systemId || undefined,
				optionName: optionName?.trim() || undefined,
				isActive,
				includeDeleted: includeDeleted || undefined,
				page,
				pageSize,
			},
		})
		.then((r) => r.data)

const createMasOption = (input: MasOptionInput) =>
	axiosClient.post<MasOptionMutationResponse>(MAS_OPTION_URL, input).then((r) => ensureResult(r.data, "create"))

const updateMasOption = (optionId: number, input: MasOptionInput) =>
	axiosClient
		.put<MasOptionMutationResponse>(`${MAS_OPTION_URL}/${optionId}`, input)
		.then((r) => ensureResult(r.data, "update"))

/** Soft delete: the backend sets deleted_by/deleted_dt and is_active = false. */
const deleteMasOption = (optionId: number) =>
	axiosClient
		.delete<MasOptionMutationResponse>(`${MAS_OPTION_URL}/${optionId}`)
		.then((r) => ensureResult(r.data, "delete"))

export { createMasOption, deleteMasOption, GLOBAL_SYSTEM_FILTER, getMasOptions, MAS_OPTION_LIMITS, updateMasOption }
