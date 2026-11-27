import { axiosClient } from "@/lib/axios-client.lib"
import type { SyncLogQuery, SyncLogResponse } from "../interfaces"

const SYNC_LOG_URL = "/SyncLog/v1/SyncSystemLog"

/** Empty filters are dropped so the backend treats them as "all". */
const getSyncLogs = ({ syncSystemId, status, from, to, page, pageSize }: SyncLogQuery) =>
	axiosClient
		.get<SyncLogResponse>(SYNC_LOG_URL, {
			params: {
				syncSystemId: syncSystemId || undefined,
				status: status || undefined,
				from: from || undefined,
				to: to || undefined,
				page,
				pageSize,
			},
		})
		.then((r) => r.data)

export { getSyncLogs }
