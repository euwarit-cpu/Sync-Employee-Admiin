/**
 * `log_config_audit.entity_id` is a uuid but `mas_option.option_id` is a bigint. The backend
 * (MasOptionAuditId in Infrastructure/Database/Models/MasOption.cs) stores the bigint as 16 zero-padded
 * hex digits in the last two uuid groups:
 *   option_id 5  -> 00000000-0000-0000-0000-000000000005
 *   option_id 26 -> 00000000-0000-0000-0000-00000000001a
 */
const PREFIX = "00000000-0000-0000-"

export function optionIdToAuditId(optionId: number | bigint): string {
	const hex = BigInt(optionId).toString(16).padStart(16, "0")
	return `${PREFIX}${hex.slice(0, 4)}-${hex.slice(4)}`
}

/** The option_id encoded in an audit entity id, or null when the id is not an option audit id. */
export function auditIdToOptionId(entityId: string): number | null {
	const id = entityId.toLowerCase()
	if (!id.startsWith(PREFIX)) return null
	const hex = id.slice(PREFIX.length).replace("-", "")
	if (!/^[0-9a-f]{16}$/.test(hex)) return null
	const value = BigInt(`0x${hex}`)
	return value <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(value) : null
}
