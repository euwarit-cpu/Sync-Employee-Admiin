import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"
import { Pagination, type VcPaginationProps } from "../app/features/ui/pagination"

type StoryPaginationProps = VcPaginationProps & {
	initialPage?: number
}

function StoryShell({ args, width = "720px" }: { args: StoryPaginationProps; width?: string }) {
	const [currentPage, setCurrentPage] = useState(args.initialPage ?? args.currentPage)
	const [pageSize, setPageSize] = useState(args.pageSize)

	return (
		<div
			style={{
				display: "grid",
				gap: "16px",
				width: "100%",
				maxWidth: width,
				padding: "24px",
				border: "1px solid var(--vc-color-border, #e5e7eb)",
				borderRadius: "8px",
				background: "var(--vc-color-background-primary, #ffffff)",
			}}
		>
			<Pagination
				{...args}
				currentPage={currentPage}
				pageSize={pageSize}
				onPageChange={(nextPage) => {
					setCurrentPage(nextPage)
					args.onPageChange?.(nextPage)
				}}
				onPageSizeChange={
					args.onPageSizeChange
						? (nextPageSize) => {
								setPageSize(nextPageSize)
								setCurrentPage(1)
								args.onPageSizeChange?.(nextPageSize)
							}
						: undefined
				}
			/>
			<div
				style={{
					color: "var(--vc-text-subtle, #6b7280)",
					fontSize: "12px",
				}}
			>
				Page {currentPage}, rows per page {pageSize}
			</div>
		</div>
	)
}

function MatrixRow(props: {
	label: string
	total: number
	currentPage: number
	pageSize?: number
	showMeta?: boolean
}) {
	const [currentPage, setCurrentPage] = useState(props.currentPage)
	const [pageSize, setPageSize] = useState(props.pageSize ?? 10)

	return (
		<div
			style={{
				display: "grid",
				gridTemplateColumns: "120px minmax(0, 1fr)",
				alignItems: "center",
				gap: "16px",
				minHeight: "56px",
			}}
		>
			<div style={{ color: "var(--vc-text-subtle, #6b7280)", fontSize: "12px" }}>{props.label}</div>
			<Pagination
				total={props.total}
				currentPage={currentPage}
				pageSize={pageSize}
				onPageChange={setCurrentPage}
				onPageSizeChange={
					props.showMeta
						? (nextPageSize) => {
								setPageSize(nextPageSize)
								setCurrentPage(1)
							}
						: undefined
				}
				pageSizeOptions={[10, 50, 100]}
				maxVisiblePages={5}
				showPageSize={props.showMeta}
				showTotal={props.showMeta}
			/>
		</div>
	)
}

const meta = {
	title: "Components/Pagination",
	component: Pagination,
	tags: ["autodocs"],
	render: (args) => <StoryShell args={args} />,
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"Pagination component stories cover compact page ranges, ellipsis behavior, rows-per-page options, total range text, disabled state, and table-style usage.",
			},
		},
	},
	argTypes: {
		total: { control: { type: "number", min: 0 } },
		currentPage: { control: { type: "number", min: 1 } },
		pageSize: { control: { type: "number", min: 1 } },
		maxVisiblePages: { control: { type: "number", min: 3 } },
		pageSizeOptions: { control: "object" },
		onPageChange: { action: "page change" },
		onPageSizeChange: { action: "page size change" },
		className: { control: false },
		totalLabel: { control: false },
	},
	args: {
		total: 90,
		currentPage: 1,
		pageSize: 10,
		pageSizeOptions: [10, 50, 100],
		maxVisiblePages: 5,
		showPageSize: false,
		showTotal: false,
		disabled: false,
		onPageChange: () => undefined,
	},
} satisfies Meta<StoryPaginationProps>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
	args: {
		total: 90,
		currentPage: 1,
		pageSize: 10,
		maxVisiblePages: 5,
	},
}

export const ThreePages: Story = {
	args: {
		total: 30,
		currentPage: 1,
		pageSize: 10,
		maxVisiblePages: 5,
	},
	parameters: {
		docs: {
			description: {
				story: "Shows all pages when total pages are less than the configured maximum.",
			},
		},
	},
}

export const FivePagesBoundary: Story = {
	args: {
		total: 50,
		currentPage: 1,
		pageSize: 10,
		maxVisiblePages: 5,
	},
	parameters: {
		docs: {
			description: {
				story: "Shows the boundary where total pages equal `maxVisiblePages`, so no ellipsis is used.",
			},
		},
	},
}

export const StartEllipsis: Story = {
	args: {
		total: 100,
		currentPage: 1,
		pageSize: 10,
		maxVisiblePages: 5,
	},
	parameters: {
		docs: {
			description: {
				story: 'Matches the requested pattern: "< 1 2 3 ... 10 >".',
			},
		},
	},
}

export const MiddleEllipsis: Story = {
	args: {
		total: 100,
		currentPage: 7,
		initialPage: 7,
		pageSize: 10,
		maxVisiblePages: 5,
	},
	parameters: {
		docs: {
			description: {
				story: 'Matches the requested pattern: "< 1 ... 6 7 8 ... 10 >".',
			},
		},
	},
}

export const EndEllipsis: Story = {
	args: {
		total: 100,
		currentPage: 10,
		initialPage: 10,
		pageSize: 10,
		maxVisiblePages: 5,
	},
	parameters: {
		docs: {
			description: {
				story: "Shows the trailing boundary when the active page is near the end.",
			},
		},
	},
}

export const RowsPerPage: Story = {
	args: {
		total: 90,
		currentPage: 1,
		pageSize: 10,
		pageSizeOptions: [10, 50, 100],
		maxVisiblePages: 5,
		showPageSize: true,
		showTotal: true,
		onPageSizeChange: () => undefined,
	},
	parameters: {
		docs: {
			description: {
				story: "Shows table-style metadata with rows-per-page selection and item range text.",
			},
		},
	},
}

export const CustomPageSizeOptions: Story = {
	args: {
		total: 100,
		currentPage: 1,
		pageSize: 10,
		pageSizeOptions: [10, 20, 30, 40],
		maxVisiblePages: 5,
		showPageSize: true,
		showTotal: true,
		onPageSizeChange: () => undefined,
	},
	parameters: {
		docs: {
			description: {
				story: "Shows a custom rows-per-page option set: 10, 20, 30, 40.",
			},
		},
	},
}

export const Disabled: Story = {
	args: {
		total: 100,
		currentPage: 7,
		initialPage: 7,
		pageSize: 10,
		pageSizeOptions: [10, 50, 100],
		maxVisiblePages: 5,
		showPageSize: true,
		showTotal: true,
		disabled: true,
		onPageSizeChange: () => undefined,
	},
}

export const EmptyTotal: Story = {
	args: {
		total: 0,
		currentPage: 1,
		pageSize: 10,
		maxVisiblePages: 5,
		showPageSize: true,
		showTotal: true,
		onPageSizeChange: () => undefined,
	},
	parameters: {
		docs: {
			description: {
				story: 'Shows zero-result range text as "0-0 of 0".',
			},
		},
	},
}

export const StateMatrix: Story = {
	render: () => (
		<div
			style={{
				display: "grid",
				gap: "8px",
				width: "820px",
				padding: "24px",
				border: "1px solid var(--vc-color-border, #e5e7eb)",
				borderRadius: "8px",
				background: "var(--vc-color-background-primary, #ffffff)",
			}}
		>
			<MatrixRow label="3 pages" total={30} currentPage={1} />
			<MatrixRow label="5 pages" total={50} currentPage={1} />
			<MatrixRow label="9 pages" total={90} currentPage={1} />
			<MatrixRow label="10 pages" total={100} currentPage={7} />
			<MatrixRow label="With rows" total={100} currentPage={7} showMeta />
		</div>
	),
	parameters: {
		docs: {
			description: {
				story: "Shows the component states side by side for visual review.",
			},
		},
	},
}
