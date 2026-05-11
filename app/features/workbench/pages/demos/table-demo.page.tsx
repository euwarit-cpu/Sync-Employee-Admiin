import { type ChangeEvent, useEffect, useMemo, useState } from "react"
import { getPageCount, Pagination } from "@/features/ui/pagination"
import { Tag } from "@/features/ui/Tag"
import { Table, type VcTableAction, type VcTableColumn, type VcTableSortDirection } from "@/features/ui/table"

type TableDemoRow = {
	id: string
	name: string
	role: string
	tagLabel: string
	statusLabel: string
	description: string
}

type SortKey = "name" | "role" | null

const demoPeople = [
	["John Carter", "Frontend Developer", "Handles UI implementation"],
	["Emily Stone", "UI Designer", "Owns component layout"],
	["Michael Lee", "Business Analyst", "Collects requirements"],
	["Sophia Turner", "QA Engineer", "Validates release flow"],
	["Daniel Brooks", "Backend Developer", "Maintains service contracts"],
	["Olivia Chen", "Product Manager", "Prioritizes roadmap work"],
	["Noah Wilson", "DevOps Engineer", "Improves deployment flow"],
	["Ava Martinez", "Data Analyst", "Reviews product metrics"],
] as const

const createInitialRows = (): TableDemoRow[] =>
	Array.from({ length: 90 }, (_, index) => {
		const person = demoPeople[index % demoPeople.length]
		const tagLabels = ["Active", "Pending", "Review"]

		return {
			id: String(index + 1),
			name: `${person[0]} ${index + 1}`,
			role: person[1],
			tagLabel: tagLabels[index % tagLabels.length],
			statusLabel: "Please Select",
			description: person[2],
		}
	})

function EyeIcon() {
	return <span aria-hidden="true">👁</span>
}

function EditIcon() {
	return <span aria-hidden="true">✏️</span>
}

function CancelIcon() {
	return <span aria-hidden="true">✖</span>
}

function DeleteIcon() {
	return <span aria-hidden="true">🗑</span>
}

function DropdownPlaceholder(props: { value: string; onChange: (value: string) => void }) {
	return (
		<select
			className="vc-table-demo__select"
			value={props.value}
			onChange={(event) => props.onChange(event.target.value)}
		>
			<option value="Please Select">Please Select</option>
			<option value="Open">Open</option>
			<option value="In Progress">In Progress</option>
			<option value="Done">Done</option>
		</select>
	)
}

function InputPlaceholder(props: { value: string; onChange: (value: string) => void; placeholder?: string }) {
	return (
		<input
			className="vc-table-demo__input"
			value={props.value}
			placeholder={props.placeholder}
			onChange={(event: ChangeEvent<HTMLInputElement>) => props.onChange(event.target.value)}
		/>
	)
}

const getNextSortDirection = (
	currentKey: SortKey,
	targetKey: Exclude<SortKey, null>,
	currentDirection: VcTableSortDirection
): VcTableSortDirection => {
	if (currentKey !== targetKey) {
		return "asc"
	}

	if (currentDirection === null) {
		return "asc"
	}

	if (currentDirection === "asc") {
		return "desc"
	}

	return null
}

export default function TableDemoPage() {
	const [rows, setRows] = useState<TableDemoRow[]>(createInitialRows)
	const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>(["2"])
	const [editingRowKeys, setEditingRowKeys] = useState<string[]>([])
	const [draftRows, setDraftRows] = useState<Record<string, TableDemoRow>>({})
	const [sortKey, setSortKey] = useState<SortKey>(null)
	const [sortDirection, setSortDirection] = useState<VcTableSortDirection>(null)
	const [currentPage, setCurrentPage] = useState(1)
	const [pageSize, setPageSize] = useState(10)

	const startEditRow = (record: TableDemoRow) => {
		setDraftRows((prev) => ({
			...prev,
			[record.id]: { ...record },
		}))
		setEditingRowKeys([record.id])
	}

	const cancelEditRow = (rowId: string) => {
		setDraftRows((prev) => {
			const next = { ...prev }
			delete next[rowId]
			return next
		})
		setEditingRowKeys((prev) => prev.filter((key) => key !== rowId))
	}

	const saveEditRow = (rowId: string) => {
		const draft = draftRows[rowId]
		if (!draft) return

		setRows((prev) => prev.map((row) => (row.id === rowId ? draft : row)))
		setDraftRows((prev) => {
			const next = { ...prev }
			delete next[rowId]
			return next
		})
		setEditingRowKeys((prev) => prev.filter((key) => key !== rowId))
	}

	const deleteRow = (rowId: string) => {
		setRows((prev) => prev.filter((row) => row.id !== rowId))
		setSelectedRowKeys((prev) => prev.filter((key) => key !== rowId))
		setEditingRowKeys((prev) => prev.filter((key) => key !== rowId))
		setDraftRows((prev) => {
			const next = { ...prev }
			delete next[rowId]
			return next
		})
	}

	const updateDraftField = <K extends keyof TableDemoRow>(rowId: string, field: K, value: TableDemoRow[K]) => {
		setDraftRows((prev) => {
			const current = prev[rowId] ?? rows.find((row) => row.id === rowId)
			if (!current) return prev

			return {
				...prev,
				[rowId]: {
					...current,
					[field]: value,
				},
			}
		})
	}

	const handleSort = (targetKey: Exclude<SortKey, null>) => {
		const nextDirection = getNextSortDirection(sortKey, targetKey, sortDirection)

		if (nextDirection === null) {
			setSortKey(null)
			setSortDirection(null)
			return
		}

		setSortKey(targetKey)
		setSortDirection(nextDirection)
	}

	const sortedRows = useMemo(() => {
		if (!sortKey || !sortDirection) {
			return rows
		}

		const sorted = [...rows].sort((a, b) => {
			const aValue = a[sortKey].toString().toLowerCase()
			const bValue = b[sortKey].toString().toLowerCase()

			if (aValue < bValue) return sortDirection === "asc" ? -1 : 1
			if (aValue > bValue) return sortDirection === "asc" ? 1 : -1
			return 0
		})

		return sorted
	}, [rows, sortDirection, sortKey])

	const totalPages = getPageCount(sortedRows.length, pageSize)
	const paginatedRows = useMemo(() => {
		const startIndex = (currentPage - 1) * pageSize

		return sortedRows.slice(startIndex, startIndex + pageSize)
	}, [currentPage, pageSize, sortedRows])

	useEffect(() => {
		if (currentPage > totalPages) {
			setCurrentPage(totalPages)
		}
	}, [currentPage, totalPages])

	const columns: VcTableColumn<TableDemoRow>[] = [
		{
			key: "name",
			title: "Name",
			dataIndex: "name",
			cellType: "editable",
			isEditable: true,
			sortable: true,
			sortDirection: sortKey === "name" ? sortDirection : null,
			onHeaderClick: () => handleSort("name"),
			render: (record) => <span>{record.name}</span>,
			renderEdit: (record) => (
				<InputPlaceholder
					value={draftRows[record.id]?.name ?? record.name}
					placeholder="Enter name"
					onChange={(value) => updateDraftField(record.id, "name", value)}
				/>
			),
		},
		{
			key: "role",
			title: "Role",
			dataIndex: "role",
			cellType: "editable",
			isEditable: true,
			sortable: true,
			sortDirection: sortKey === "role" ? sortDirection : null,
			onHeaderClick: () => handleSort("role"),
			render: (record) => <span>{record.role}</span>,
			renderEdit: (record) => (
				<InputPlaceholder
					value={draftRows[record.id]?.role ?? record.role}
					placeholder="Enter role"
					onChange={(value) => updateDraftField(record.id, "role", value)}
				/>
			),
		},
		{
			key: "tag",
			title: "Tag",
			cellType: "tag",
			render: (record) => (
				<Tag size="sm" color="blue-secondary" label={draftRows[record.id]?.tagLabel ?? record.tagLabel} />
			),
		},
		{
			key: "status",
			title: "Dropdown",
			cellType: "dropdown",
			isEditable: true,
			render: (record) => <span>{record.statusLabel}</span>,
			renderEdit: (record) => (
				<DropdownPlaceholder
					value={draftRows[record.id]?.statusLabel ?? record.statusLabel}
					onChange={(value) => updateDraftField(record.id, "statusLabel", value)}
				/>
			),
		},
		{
			key: "description",
			title: "Description",
			cellType: "editable",
			isEditable: true,
			render: (record) => <span>{record.description}</span>,
			renderEdit: (record) => (
				<InputPlaceholder
					value={draftRows[record.id]?.description ?? record.description}
					placeholder="Enter description"
					onChange={(value) => updateDraftField(record.id, "description", value)}
				/>
			),
		},
	]

	const actions: VcTableAction<TableDemoRow>[] = [
		{
			key: "view",
			label: "View",
			icon: <EyeIcon />,
			onClick: (record) => {
				window.alert(`View row: ${record.name}`)
			},
		},
		{
			key: "edit",
			label: "Edit",
			icon: <EditIcon />,
			onClick: (record) => {
				if (editingRowKeys.includes(record.id)) {
					saveEditRow(record.id)
					return
				}

				startEditRow(record)
			},
		},
		{
			key: "cancel",
			label: "Cancel",
			icon: <CancelIcon />,
			onClick: (record) => {
				if (!editingRowKeys.includes(record.id)) return
				cancelEditRow(record.id)
			},
		},
		{
			key: "delete",
			label: "Delete",
			icon: <DeleteIcon />,
			danger: true,
			onClick: (record) => {
				deleteRow(record.id)
			},
		},
	]

	return (
		<div className="vc-table-demo">
			<div className="vc-table-demo__section">
				<h2 className="vc-table-demo__title">Table Demo</h2>
				<p className="vc-table-demo__description">
					ตัวอย่างนี้โชว์ text, tag, dropdown, editable, actions, selected, empty และ sort ในหน้าเดียว
				</p>

				<div className="vc-table-demo__sort-hint">
					คลิกที่หัวคอลัมน์ <strong>Name</strong> หรือ <strong>Role</strong> เพื่อสลับ การ sort: asc → desc → reset
				</div>

				<div className="vc-table-demo__panel">
					<Table
						rowKey="id"
						columns={columns}
						dataSource={paginatedRows}
						selectable
						bordered
						selectedRowKeys={selectedRowKeys}
						onSelectedRowKeysChange={setSelectedRowKeys}
						editingRowKeys={editingRowKeys}
						actionsColumnTitle="Actions"
						actions={actions}
					/>
					<Pagination
						total={sortedRows.length}
						currentPage={currentPage}
						pageSize={pageSize}
						onPageChange={setCurrentPage}
						onPageSizeChange={(nextPageSize) => {
							setPageSize(nextPageSize)
							setCurrentPage(1)
						}}
						pageSizeOptions={[10, 50, 100]}
						maxVisiblePages={5}
						showPageSize
						showTotal
					/>
				</div>
			</div>

			<div className="vc-table-demo__section">
				<h3 className="vc-table-demo__subtitle">Empty State</h3>
				<div className="vc-table-demo__panel">
					<Table
						rowKey="id"
						columns={columns}
						dataSource={[]}
						selectable
						bordered
						actionsColumnTitle="Actions"
						actions={actions}
						emptyText="No data to show"
					/>
				</div>
			</div>
		</div>
	)
}
