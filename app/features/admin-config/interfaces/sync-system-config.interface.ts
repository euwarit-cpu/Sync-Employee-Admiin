export interface SyncSystemConfig {
	syncSystemId: string
	name: string
	description: string
	companyCode: string
	type: "source" | "target"
	platform: string
	schedule: string
	isActive: boolean
}

export interface SyncSystemConfigResponse {
	status: string
	result: SyncSystemConfig[]
}
