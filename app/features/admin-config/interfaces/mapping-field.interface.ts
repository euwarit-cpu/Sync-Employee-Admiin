/** Row of `mas_source_system_mapping_field` as returned by GET DataSourceSystemMappingField. */
export interface MappingField {
	sourceSystemMappingFieldId: string
	syncSystemId: string
	sourceSystemField: string
	targetSystemField: string
	tableName: string
}

/** Envelope shared by every backend response (`ApiResponseBase<T>`). */
export interface ApiResponse<T> {
	status: string
	timestamp?: string
	traceIdentifier?: string
	messageCode?: string
	message?: string | null
	result: T
}

export type MappingFieldListResponse = ApiResponse<MappingField[]>

/** POST/PUT/DELETE only echo the id back; `result` is null when the backend swallowed an error. */
export type MappingFieldMutationResponse = ApiResponse<{ sourceSystemMappingFieldId: string } | null>

export interface MappingFieldInput {
	syncSystemId: string
	sourceSystemField: string
	targetSystemField: string
	tableName: string
}

export interface MappingFieldUpdateInput extends MappingFieldInput {
	sourceSystemMappingFieldId: string
}
