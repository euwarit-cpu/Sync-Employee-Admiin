import type { ApiResponse } from "./mapping-field.interface"

/** Row of `public.mas_option` as returned by /ConfigOption/v1/Options. */
export interface MasOption {
	optionId: number
	/** mst_sync_system_config.id (lowercase GUID), null for a global option, or a legacy value such as "ALL". */
	systemId: string | null
	optionName: string
	/** Often a comma-separated list; the column holds at most 500 characters. */
	optionValue: string
	remark: string | null
	isActive: boolean
	createdBy: string | null
	createdDt: string | null
	updatedBy: string | null
	updatedDt: string | null
	deletedBy: string | null
	deletedDt: string | null
	/** `log_config_audit.entity_id` of this row (see utils/option-audit-id.util.ts). */
	auditEntityId: string
}

export interface MasOptionPage {
	items: MasOption[]
	total: number
	page: number
	pageSize: number
	/** Distinct option names of all non-deleted rows. */
	optionNames: string[]
	/** Distinct non-empty systemid values of all non-deleted rows. */
	systemIds: string[]
}

export type MasOptionListResponse = ApiResponse<MasOptionPage>
export type MasOptionMutationResponse = ApiResponse<MasOption | null>

/** `systemId` filter: "" = all, "global" = rows without a system, otherwise a systemid value. */
export interface MasOptionQuery {
	systemId?: string
	optionName?: string
	isActive?: boolean
	includeDeleted?: boolean
	page: number
	pageSize: number
}

export interface MasOptionInput {
	/** null / "" = global option. */
	systemId: string | null
	optionName: string
	optionValue: string
	remark: string | null
	isActive: boolean
}

/** Parsed `oldValue`/`newValue` of an "Option" audit row. */
export interface MasOptionSnapshot {
	systemId: string | null
	optionName: string
	optionValue: string
	remark: string | null
	isActive: boolean
}
