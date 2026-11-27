import type { ApiResponse } from "./mapping-field.interface"

export type ConfigAuditEntityType = "SyncSystemConfig" | "MappingField" | "Option"
export type ConfigAuditAction = "CREATE" | "UPDATE" | "DELETE"

/** Row of `log_config_audit` as returned by GET /AuditLog/v1/ConfigAudit. */
export interface ConfigAuditItem {
	id: string
	entityType: ConfigAuditEntityType
	entityId: string
	action: ConfigAuditAction
	/** JSON snapshot before the change; null on CREATE. */
	oldValue: string | null
	/** JSON snapshot after the change; null on DELETE. */
	newValue: string | null
	changedBy: string
	traceId: string | null
	changedDt: string
}

export interface ConfigAuditPage {
	items: ConfigAuditItem[]
	total: number
	page: number
	pageSize: number
}

export type ConfigAuditResponse = ApiResponse<ConfigAuditPage>

export interface ConfigAuditQuery {
	entityType?: ConfigAuditEntityType | ""
	entityId?: string
	page: number
	pageSize: number
}

/** Parsed `oldValue`/`newValue` for a SyncSystemConfig row. Secrets are never logged, only the *Changed flags. */
export interface SyncSystemConfigSnapshot {
	name: string
	description: string
	type: string
	platform: string
	companyCode: string
	schedule: string
	isActive: boolean
	connectionConfigChanged?: boolean
	sendEmailChanged?: boolean
}

/** Parsed `oldValue`/`newValue` for a MappingField row. */
export interface MappingFieldSnapshot {
	syncSystemId: string
	sourceSystemField: string
	targetSystemField: string
	tableName: string
	isDeleted: boolean
}

/** One line of the Changes column: a field diff, or a secret that changed without its value being logged. */
export type ConfigAuditChange =
	| { kind: "field"; field: string; from?: string; to?: string }
	| { kind: "flag"; field: string; label: string }
