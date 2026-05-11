import { RefreshCcw, RotateCcw, Search } from "lucide-react"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Alert, Button, Tag } from "@/features/ui"
import { Table, type VcTableColumn } from "@/features/ui/table"

type ApiScenario = "normal" | "slow" | "error"
type RequestStatus = "idle" | "loading" | "success" | "error"

type MockOrder = {
	id: string
	customer: string
	product: string
	status: "Paid" | "Pending" | "Review"
	amount: string
	updatedAt: string
}

type MockApiResponse = {
	rows: MockOrder[]
	responseTime: number
}

const scenarioConfig: Record<ApiScenario, { label: string; delay: number; shouldFail?: boolean }> = {
	normal: { label: "Normal API", delay: 850 },
	slow: { label: "Slow API", delay: 3600 },
	error: { label: "Error API", delay: 1200, shouldFail: true },
}

const mockOrders: MockOrder[] = [
	{
		id: "MO-1001",
		customer: "Siam Retail",
		product: "Point of sale rollout",
		status: "Paid",
		amount: "THB 128,500",
		updatedAt: "09:42",
	},
	{
		id: "MO-1002",
		customer: "Bangkok Clinic",
		product: "Patient portal",
		status: "Pending",
		amount: "THB 74,200",
		updatedAt: "10:18",
	},
	{
		id: "MO-1003",
		customer: "Northwind Logistics",
		product: "Shipment dashboard",
		status: "Review",
		amount: "THB 96,000",
		updatedAt: "11:05",
	},
	{
		id: "MO-1004",
		customer: "BBVC Demo Team",
		product: "Component audit",
		status: "Paid",
		amount: "THB 42,750",
		updatedAt: "13:26",
	},
]

const skeletonRowKeys = ["skeleton-row-1", "skeleton-row-2", "skeleton-row-3", "skeleton-row-4"]

function mockFetchOrders(scenario: ApiScenario): Promise<MockApiResponse> {
	const config = scenarioConfig[scenario]

	return new Promise((resolve, reject) => {
		window.setTimeout(() => {
			if (config.shouldFail) {
				reject(new Error("Mock API returned 503. Please retry with another scenario."))
				return
			}

			resolve({
				rows: mockOrders,
				responseTime: config.delay,
			})
		}, config.delay)
	})
}

function LoadingRows() {
	return (
		<div className="vc-mock-api-demo__skeleton" aria-hidden="true">
			{skeletonRowKeys.map((rowKey) => (
				<div key={rowKey} className="vc-mock-api-demo__skeleton-row">
					<span className="vc-mock-api-demo__skeleton-cell vc-mock-api-demo__skeleton-cell--short" />
					<span className="vc-mock-api-demo__skeleton-cell" />
					<span className="vc-mock-api-demo__skeleton-cell vc-mock-api-demo__skeleton-cell--medium" />
					<span className="vc-mock-api-demo__skeleton-cell vc-mock-api-demo__skeleton-cell--short" />
				</div>
			))}
		</div>
	)
}

function getStatusColor(status: MockOrder["status"]) {
	if (status === "Paid") return "green"
	if (status === "Pending") return "amber"
	return "blue-secondary"
}

export default function MockApiDemoPage() {
	const [scenario, setScenario] = useState<ApiScenario>("slow")
	const [status, setStatus] = useState<RequestStatus>("idle")
	const [orders, setOrders] = useState<MockOrder[]>([])
	const [errorMessage, setErrorMessage] = useState("")
	const [lastResponseTime, setLastResponseTime] = useState<number | null>(null)
	const requestIdRef = useRef(0)

	const loadOrders = useCallback((nextScenario: ApiScenario) => {
		const requestId = requestIdRef.current + 1
		requestIdRef.current = requestId
		setScenario(nextScenario)
		setStatus("loading")
		setErrorMessage("")
		setLastResponseTime(null)

		mockFetchOrders(nextScenario)
			.then((response) => {
				if (requestIdRef.current !== requestId) return

				setOrders(response.rows)
				setLastResponseTime(response.responseTime)
				setStatus("success")
			})
			.catch((error: unknown) => {
				if (requestIdRef.current !== requestId) return

				setOrders([])
				setErrorMessage(error instanceof Error ? error.message : "Mock API request failed.")
				setStatus("error")
			})
	}, [])

	useEffect(() => {
		loadOrders("slow")
	}, [loadOrders])

	const columns: VcTableColumn<MockOrder>[] = useMemo(
		() => [
			{ key: "id", title: "Order ID", dataIndex: "id", width: 120 },
			{ key: "customer", title: "Customer", dataIndex: "customer" },
			{ key: "product", title: "Product", dataIndex: "product" },
			{
				key: "status",
				title: "Status",
				cellType: "tag",
				width: 120,
				render: (record) => <Tag size="sm" color={getStatusColor(record.status)} label={record.status} />,
			},
			{ key: "amount", title: "Amount", dataIndex: "amount", align: "right", width: 140 },
			{ key: "updatedAt", title: "Updated", dataIndex: "updatedAt", align: "center", width: 100 },
		],
		[]
	)

	const isLoading = status === "loading"
	const activeScenario = scenarioConfig[scenario]

	return (
		<div className="vc-mock-api-demo">
			<section className="vc-mock-api-demo__section">
				<div className="vc-mock-api-demo__header">
					<div className="vc-mock-api-demo__heading">
						<h2 className="vc-mock-api-demo__title">Mock API Loading Demo</h2>
						<p className="vc-mock-api-demo__description">
							Simulates a real API request with mock data, slow network timing, loading UI, success, and error states.
						</p>
					</div>

					<Button
						variant="primary"
						loading={isLoading}
						leftIcon={<RefreshCcw aria-hidden="true" />}
						onClick={() => loadOrders(scenario)}
					>
						Reload
					</Button>
				</div>

				<fieldset className="vc-mock-api-demo__controls">
					<legend className="vc-mock-api-demo__control-legend">API scenarios</legend>
					{(["normal", "slow", "error"] as const).map((item) => (
						<Button
							key={item}
							variant={scenario === item ? "primary" : "secondary"}
							size="sm"
							disabled={isLoading}
							onClick={() => loadOrders(item)}
						>
							{scenarioConfig[item].label}
						</Button>
					))}
				</fieldset>

				<div className="vc-mock-api-demo__meta" aria-live="polite">
					<div className="vc-mock-api-demo__meta-item">
						<span className="vc-mock-api-demo__meta-label">Endpoint</span>
						<span className="vc-mock-api-demo__meta-value">GET /mock/orders</span>
					</div>
					<div className="vc-mock-api-demo__meta-item">
						<span className="vc-mock-api-demo__meta-label">Scenario</span>
						<span className="vc-mock-api-demo__meta-value">{activeScenario.label}</span>
					</div>
					<div className="vc-mock-api-demo__meta-item">
						<span className="vc-mock-api-demo__meta-label">Delay</span>
						<span className="vc-mock-api-demo__meta-value">{activeScenario.delay} ms</span>
					</div>
					<div className="vc-mock-api-demo__meta-item">
						<span className="vc-mock-api-demo__meta-label">Last response</span>
						<span className="vc-mock-api-demo__meta-value">{lastResponseTime ? `${lastResponseTime} ms` : "-"}</span>
					</div>
				</div>

				{isLoading ? (
					<Alert
						closable={false}
						variant="info"
						title="Loading mock API"
						message="The table is waiting for the mocked response, just like a slow real API."
					/>
				) : null}

				{status === "error" ? (
					<Alert
						closable={false}
						variant="error"
						title="Request failed"
						message={errorMessage}
						action={{
							label: "Retry slow API",
							onClick: () => loadOrders("slow"),
						}}
					/>
				) : null}

				<div className="vc-mock-api-demo__panel">
					<div className="vc-mock-api-demo__panel-head">
						<div>
							<h3 className="vc-mock-api-demo__subtitle">Orders</h3>
							<p className="vc-mock-api-demo__caption">
								{isLoading ? "Waiting for response..." : `${orders.length} records loaded`}
							</p>
						</div>

						<Button
							variant="tertiary"
							size="sm"
							disabled={isLoading}
							leftIcon={status === "error" ? <RotateCcw aria-hidden="true" /> : <Search aria-hidden="true" />}
							onClick={() => loadOrders(status === "error" ? "normal" : "slow")}
						>
							{status === "error" ? "Recover" : "Test slow load"}
						</Button>
					</div>

					{isLoading ? (
						<LoadingRows />
					) : (
						<Table
							rowKey="id"
							columns={columns}
							dataSource={orders}
							bordered
							emptyText={status === "error" ? "No data because the mock request failed" : "No orders found"}
						/>
					)}
				</div>
			</section>
		</div>
	)
}
