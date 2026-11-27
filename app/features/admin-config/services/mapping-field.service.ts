import { isAxiosError } from "axios"
import { axiosClient } from "@/lib/axios-client.lib"
import type {
	MappingFieldInput,
	MappingFieldListResponse,
	MappingFieldMutationResponse,
	MappingFieldUpdateInput,
} from "../interfaces"

const MAPPING_FIELD_URL = "/ConfigDataSourceSystemMappingField/v1/DataSourceSystemMappingField"

/**
 * The backend answers failures with 4xx/5xx (404 for a missing mapping). Older builds answered
 * 200 with `result: null`, so a null result is still treated as a failure.
 */
const ensureResult = (data: MappingFieldMutationResponse, action: string) => {
	if (!data?.result) throw new Error(data?.message ?? `Failed to ${action} mapping field`)
	return data
}

const getMappingFields = (syncSystemId: string) =>
	axiosClient.get<MappingFieldListResponse>(MAPPING_FIELD_URL, { params: { syncSystemId } }).then((r) => r.data)

const createMappingField = (input: MappingFieldInput) =>
	axiosClient.post<MappingFieldMutationResponse>(MAPPING_FIELD_URL, input).then((r) => ensureResult(r.data, "create"))

const updateMappingField = (input: MappingFieldUpdateInput) =>
	axiosClient.put<MappingFieldMutationResponse>(MAPPING_FIELD_URL, input).then((r) => ensureResult(r.data, "update"))

const deleteMappingField = (sourceSystemMappingFieldId: string) =>
	axiosClient
		.delete<MappingFieldMutationResponse>(`${MAPPING_FIELD_URL}/${sourceSystemMappingFieldId}`)
		.then((r) => ensureResult(r.data, "delete"))

/** Prefer the backend `message` from the ApiResponseBase envelope over axios' generic text. */
const getErrorMessage = (error: unknown): string => {
	if (isAxiosError(error)) {
		const message = (error.response?.data as { message?: string } | undefined)?.message
		if (message) return message
	}
	return error instanceof Error ? error.message : "Unexpected error"
}

export { createMappingField, deleteMappingField, getErrorMessage, getMappingFields, updateMappingField }
