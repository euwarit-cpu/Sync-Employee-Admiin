import type { ApiResponse } from "./mapping-field.interface"

/** Row of `log_sync_system_data` as returned by GET /SyncLog/v1/SyncSystemLog. */
export interface SyncLog {
	id: string
	syncSystemId: string
	type: string
	platform: string
	runtime: string
	status: string
	message: string | null
	errorMessage: string | null
	createDate: string
	createBy: string
}

export interface SyncLogPage {
	items: SyncLog[]
	total: number
	page: number
	pageSize: number
}

export type SyncLogResponse = ApiResponse<SyncLogPage>

export interface SyncLogQuery {
	syncSystemId?: string
	status?: string
	from?: string
	to?: string
	page: number
	pageSize: number
}
