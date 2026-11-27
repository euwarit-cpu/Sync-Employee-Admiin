export type AdminTab = "execute" | "config" | "options" | "logs" | "audit"
export type StatusFilter = "all" | "active" | "inactive"

export interface ExecutionRecord {
	id: string
	name: string
	status: "success" | "error"
	timestamp: string
}

export interface ApiRunFilterValues {
	search: string
	type: "" | "source" | "target"
	platform: string
	companyCode: string
}
