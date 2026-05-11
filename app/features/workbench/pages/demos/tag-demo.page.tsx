import { useMemo, useState } from "react"
import { Table, Tag, type TagColor, type TagSize, type VcTableColumn } from "@/features/ui"

type DemoRow = {
	id: string
	name: string
	team: string
	status: TagColor
	priority: TagColor
}

const tagColors: TagColor[] = [
	"default",
	"red",
	"yellow",
	"green",
	"blue-primary",
	"blue-secondary",
	"orange-primary",
	"orange-secondary",
	"gray",
	"amber",
	"lime",
	"emerald",
	"cyan",
	"sky",
	"blue",
	"indigo",
	"violet",
	"purple",
	"fuchsia",
	"pink",
	"rose",
]

const tagSizes: TagSize[] = ["sm", "md", "lg"]

const tableRows: DemoRow[] = [
	{ id: "1", name: "Kanda S.", team: "Operations", status: "green", priority: "blue-primary" },
	{ id: "2", name: "Narin P.", team: "Product", status: "yellow", priority: "orange-primary" },
	{ id: "3", name: "Mali T.", team: "Support", status: "red", priority: "rose" },
]

const colorLabel = (color: TagColor) =>
	color
		.split("-")
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join(" ")

export default function TagDemoPage() {
	const [visibleColors, setVisibleColors] = useState<TagColor[]>(tagColors)
	const [selectedTags, setSelectedTags] = useState<string[]>(["default-md"])

	const columns = useMemo<VcTableColumn<DemoRow>[]>(
		() => [
			{
				key: "name",
				title: "Name",
				dataIndex: "name",
				render: (record) => <span>{record.name}</span>,
			},
			{
				key: "team",
				title: "Team",
				dataIndex: "team",
				render: (record) => <span>{record.team}</span>,
			},
			{
				key: "status",
				title: "Status",
				cellType: "tag",
				render: (record) => <Tag size="sm" color={record.status} label={colorLabel(record.status)} />,
			},
			{
				key: "priority",
				title: "Priority",
				cellType: "tag",
				render: (record) => <Tag size="sm" color={record.priority} label={colorLabel(record.priority)} closable />,
			},
		],
		[]
	)

	const handleDismiss = (color: TagColor) => {
		setVisibleColors((current) => current.filter((item) => item !== color))
	}

	const toggleSelected = (key: string, selected: boolean) => {
		setSelectedTags((current) => {
			if (selected) {
				return Array.from(new Set([...current, key]))
			}

			return current.filter((item) => item !== key)
		})
	}

	return (
		<div className="vc-tag-demo">
			<section className="vc-tag-demo__section">
				<h2 className="vc-tag-demo__title">Tag Component</h2>
				<div className="vc-tag-demo__hero">
					<div className="vc-tag-demo__example">
						<h3 className="vc-tag-demo__subtitle">Read-only Tag</h3>
						<Tag label="Tag content" />
					</div>
					<div className="vc-tag-demo__example">
						<h3 className="vc-tag-demo__subtitle">Dismissible Tag</h3>
						<Tag label="Tag content" closable onClose={() => window.alert("Tag closed")} />
					</div>
					<div className="vc-tag-demo__example">
						<h3 className="vc-tag-demo__subtitle">Selectable Tag</h3>
						<Tag label="Tag content" selectable selected />
					</div>
				</div>
			</section>

			<section className="vc-tag-demo__section">
				<h3 className="vc-tag-demo__title">Sizes</h3>
				<div className="vc-tag-demo__row">
					{tagSizes.map((size) => (
						<Tag key={size} size={size} label={`${size.toUpperCase()} Tag`} closable />
					))}
				</div>
			</section>

			<section className="vc-tag-demo__section">
				<h3 className="vc-tag-demo__title">Selectable Tag</h3>
				<div className="vc-tag-demo__matrix">
					{tagColors.slice(0, 6).map((color) => (
						<div className="vc-tag-demo__matrix-row" key={color}>
							<span className="vc-tag-demo__matrix-label">{colorLabel(color)}</span>
							{tagSizes.map((size) => {
								const key = `${color}-${size}`

								return (
									<Tag
										key={key}
										size={size}
										color={color}
										label="Tag content"
										selectable
										selected={selectedTags.includes(key)}
										onSelectedChange={(nextSelected) => toggleSelected(key, nextSelected)}
									/>
								)
							})}
						</div>
					))}
					<div className="vc-tag-demo__matrix-row">
						<span className="vc-tag-demo__matrix-label">Disabled</span>
						{tagSizes.map((size) => (
							<Tag key={size} size={size} label="Tag content" selectable disabled />
						))}
					</div>
				</div>
			</section>

			<section className="vc-tag-demo__themes">
				<div className="vc-tag-demo__section">
					<h3 className="vc-tag-demo__title">Light Mode</h3>
					<div className="vc-tag-demo__palette">
						{visibleColors.map((color) => (
							<div className="vc-tag-demo__palette-row" key={color}>
								<span className="vc-tag-demo__palette-label">{colorLabel(color)}</span>
								{tagSizes.map((size) => (
									<Tag
										key={`${color}-${size}`}
										size={size}
										color={color}
										label="Tag content"
										closable
										onClose={() => handleDismiss(color)}
									/>
								))}
							</div>
						))}
						<div className="vc-tag-demo__palette-row">
							<span className="vc-tag-demo__palette-label">Disabled</span>
							{tagSizes.map((size) => (
								<Tag key={size} size={size} label="Tag content" closable disabled />
							))}
						</div>
					</div>
				</div>

				<div className="vc-tag-demo__section vc-tag-demo--dark">
					<h3 className="vc-tag-demo__title">Dark Mode</h3>
					<div className="vc-tag-demo__palette">
						{tagColors.map((color) => (
							<div className="vc-tag-demo__palette-row" key={color}>
								<span className="vc-tag-demo__palette-label">{colorLabel(color)}</span>
								{tagSizes.map((size) => (
									<Tag key={`${color}-${size}`} size={size} color={color} label="Tag content" closable />
								))}
							</div>
						))}
						<div className="vc-tag-demo__palette-row">
							<span className="vc-tag-demo__palette-label">Disabled</span>
							{tagSizes.map((size) => (
								<Tag key={size} size={size} label="Tag content" closable disabled />
							))}
						</div>
					</div>
				</div>
			</section>

			<section className="vc-tag-demo__section">
				<h3 className="vc-tag-demo__title">Table Usage</h3>
				<Table rowKey="id" columns={columns} dataSource={tableRows} bordered />
			</section>
		</div>
	)
}
