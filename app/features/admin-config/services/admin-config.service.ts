import { axiosClient } from "@/lib/axios-client.lib"
import type { SyncSystemConfigResponse } from "../interfaces"

const getSyncSystemConfigs = () =>
	axiosClient.get<SyncSystemConfigResponse>("/SystemConfig/v1/SyncSystemConfigData").then((r) => r.data)

const syncSourceJob = (syncSystemId: string) =>
	axiosClient.post("/SyncEmployeeData/v1/SyncEmployeeCenterDataJob", { syncSystemId }).then((r) => r.data)

const syncTargetJob = (syncSystemId: string) =>
	axiosClient.post("/SyncEmployeeData/v1/SyncEmployeeTargetDataJob", { syncSystemId }).then((r) => r.data)

export { getSyncSystemConfigs, syncSourceJob, syncTargetJob }
