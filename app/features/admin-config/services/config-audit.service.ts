import { axiosClient } from "@/lib/axios-client.lib"
import type { ConfigAuditQuery, ConfigAuditResponse } from "../interfaces"

const CONFIG_AUDIT_URL = "/AuditLog/v1/ConfigAudit"

/** Empty filters are dropped so the backend treats them as "all". */
const getConfigAudit = ({ entityType, entityId, page, pageSize }: ConfigAuditQuery) =>
	axiosClient
		.get<ConfigAuditResponse>(CONFIG_AUDIT_URL, {
			params: {
				entityType: entityType || undefined,
				entityId: entityId || undefined,
				page,
				pageSize,
			},
		})
		.then((r) => r.data)

export { getConfigAudit }
