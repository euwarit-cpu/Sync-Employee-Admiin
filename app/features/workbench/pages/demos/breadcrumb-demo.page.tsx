import { useMemo, useState } from "react"
import type { BreadcrumbItem } from "@/features/ui"
import { Breadcrumb } from "@/features/ui"

function HomeIcon() {
	return (
		<svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
			<path
				d="M4 10.5L12 4L20 10.5"
				stroke="currentColor"
				strokeWidth="1.8"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M6.5 9.5V19H17.5V9.5"
				stroke="currentColor"
				strokeWidth="1.8"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	)
}

type DemoSectionProps = {
	title: string
	description?: string
	items: BreadcrumbItem[]
	maxVisible?: number
	note?: string
}

function DemoSection({ title, description, items, maxVisible, note }: DemoSectionProps) {
	const [lastAction, setLastAction] = useState("")

	const breadcrumbProps = maxVisible !== undefined ? { items, maxVisible } : { items }

	return (
		<section className="flex flex-col gap-3 rounded-xl border border-[var(--vc-color-border,#e5e7eb)] bg-white p-4">
			<div className="flex flex-col gap-1">
				<h3 className="text-base font-semibold">{title}</h3>

				{description ? <p className="text-sm text-[var(--vc-color-text-secondary,#6b7280)]">{description}</p> : null}

				{note ? <p className="text-xs text-[var(--vc-color-text-secondary,#6b7280)]">{note}</p> : null}
			</div>

			<Breadcrumb
				{...breadcrumbProps}
				onNavigate={(item) => {
					setLastAction(`mock navigate: ${String(item.label)} (${item.to ?? "no-path"})`)
				}}
			/>

			<div className="rounded-md bg-[var(--vc-color-background-secondary,#f8fafc)] px-3 py-2 text-sm text-[var(--vc-color-text-secondary,#6b7280)]">
				{lastAction || "click a breadcrumb item to test callback — this demo does not change the real browser path"}
			</div>
		</section>
	)
}

export function BreadcrumbDemoPage() {
	const basicItems = useMemo<BreadcrumbItem[]>(
		() => [
			{
				key: "home",
				label: "Home",
				to: "/mock/home",
				canJump: true,
				icon: <HomeIcon />,
			},
			{
				key: "components",
				label: "Components",
				to: "/mock/components",
				canJump: true,
			},
			{
				key: "breadcrumb",
				label: "Breadcrumb",
				to: "/mock/components/breadcrumb",
				canJump: false,
				isCurrent: true,
			},
		],
		[]
	)

	const nonJumpItems = useMemo<BreadcrumbItem[]>(
		() => [
			{
				key: "home",
				label: "Home",
				to: "/mock/home",
				canJump: true,
				icon: <HomeIcon />,
			},
			{
				key: "management",
				label: "Management",
				to: "/mock/management",
				canJump: true,
			},
			{
				key: "detail",
				label: "Detail",
				to: "/mock/management/detail",
				canJump: false,
			},
			{
				key: "current",
				label: "Current Page",
				to: "/mock/management/detail/current",
				canJump: false,
				isCurrent: true,
			},
		],
		[]
	)

	const noLinkItems = useMemo<BreadcrumbItem[]>(
		() => [
			{
				key: "home",
				label: "Home",
				to: "/mock/home",
				canJump: true,
				icon: <HomeIcon />,
			},
			{
				key: "reporting",
				label: "Reporting",
				to: "/mock/reporting",
				canJump: true,
			},
			{
				key: "generated",
				label: "Generated Snapshot",
				canJump: false,
			},
			{
				key: "preview",
				label: "Preview",
				canJump: false,
				isCurrent: true,
			},
		],
		[]
	)

	const hiddenItems = useMemo<BreadcrumbItem[]>(
		() => [
			{
				key: "home",
				label: "Home",
				to: "/mock/home",
				canJump: true,
				icon: <HomeIcon />,
			},
			{
				key: "workspace",
				label: "Workspace",
				to: "/mock/workspace",
				canJump: true,
			},
			{
				key: "internal-step",
				label: "Internal Step",
				to: "/mock/workspace/internal-step",
				canJump: true,
				hidden: true,
			},
			{
				key: "review",
				label: "Review",
				to: "/mock/workspace/review",
				canJump: true,
			},
			{
				key: "publish",
				label: "Publish",
				to: "/mock/workspace/review/publish",
				canJump: false,
				isCurrent: true,
			},
		],
		[]
	)

	const collapsedItems = useMemo<BreadcrumbItem[]>(
		() => [
			{
				key: "home",
				label: "Home",
				to: "/mock/home",
				canJump: true,
				icon: <HomeIcon />,
			},
			{
				key: "lv1",
				label: "Level 1",
				to: "/mock/level-1",
				canJump: true,
			},
			{
				key: "lv2",
				label: "Level 2",
				to: "/mock/level-1/level-2",
				canJump: true,
			},
			{
				key: "lv3",
				label: "Level 3",
				to: "/mock/level-1/level-2/level-3",
				canJump: true,
			},
			{
				key: "lv4",
				label: "Level 4",
				to: "/mock/level-1/level-2/level-3/level-4",
				canJump: true,
			},
			{
				key: "lv5",
				label: "Level 5",
				to: "/mock/level-1/level-2/level-3/level-4/level-5",
				canJump: false,
			},
			{
				key: "current",
				label: "Current Page",
				to: "/mock/level-1/level-2/level-3/level-4/level-5/current",
				canJump: false,
				isCurrent: true,
			},
		],
		[]
	)

	const collapseBoundaryItems = useMemo<BreadcrumbItem[]>(
		() => [
			{
				key: "home",
				label: "Home",
				to: "/mock/home",
				canJump: true,
				icon: <HomeIcon />,
			},
			{
				key: "a",
				label: "Section A",
				to: "/mock/a",
				canJump: true,
			},
			{
				key: "b",
				label: "Section B",
				to: "/mock/a/b",
				canJump: true,
			},
			{
				key: "c",
				label: "Section C",
				to: "/mock/a/b/c",
				canJump: true,
			},
			{
				key: "d",
				label: "Section D",
				to: "/mock/a/b/c/d",
				canJump: false,
				isCurrent: true,
			},
		],
		[]
	)

	const longLabelItems = useMemo<BreadcrumbItem[]>(
		() => [
			{
				key: "home",
				label: "Home",
				to: "/mock/home",
				canJump: true,
				icon: <HomeIcon />,
			},
			{
				key: "document-library",
				label: "Document Library and Internal Knowledge Base",
				to: "/mock/document-library",
				canJump: true,
			},
			{
				key: "approval-workflow",
				label: "Approval Workflow Configuration for Regional Operations",
				to: "/mock/document-library/approval-workflow",
				canJump: true,
			},
			{
				key: "detail",
				label: "Detail Preview",
				to: "/mock/document-library/approval-workflow/detail",
				canJump: false,
				isCurrent: true,
			},
		],
		[]
	)

	const minimalItems = useMemo<BreadcrumbItem[]>(
		() => [
			{
				key: "home",
				label: "Home",
				to: "/mock/home",
				canJump: true,
				icon: <HomeIcon />,
			},
			{
				key: "current",
				label: "Breadcrumb",
				to: "/mock/breadcrumb",
				canJump: false,
				isCurrent: true,
			},
		],
		[]
	)

	return (
		<div className="flex flex-col gap-6 p-6">
			<div className="flex flex-col gap-2">
				<h1 className="text-2xl font-semibold">Breadcrumb Demo</h1>
				<p className="text-sm text-[var(--vc-color-text-secondary,#6b7280)]">
					ครอบคลุมการทำงานของ breadcrumb component แบบ mock interaction โดยไม่เปลี่ยน browser path จริง
				</p>
			</div>

			<div className="grid gap-4">
				<DemoSection title="Basic" description="แสดง home icon, clickable path และ current page" items={basicItems} />

				<DemoSection
					title="Disabled / Non-jump"
					description="ทดสอบ item ที่มี path แต่ตั้งให้กดไม่ได้ด้วย canJump=false"
					items={nonJumpItems}
				/>

				<DemoSection
					title="No Link Item"
					description="ทดสอบ item ที่ไม่มี to และใช้เป็น label-only breadcrumb"
					items={noLinkItems}
				/>

				<DemoSection
					title="Hidden Item"
					description="ทดสอบ hidden item ที่ไม่ควรถูก render ใน breadcrumb"
					items={hiddenItems}
					note='รายการ "Internal Step" ถูกส่งเข้ามาแต่จะไม่แสดง เพราะ hidden=true'
				/>

				<DemoSection
					title="Collapsed / Ellipsis"
					description="เมื่อ path ยาวเกิน maxVisible จะยุบตรงกลางเป็น ..."
					items={collapsedItems}
					maxVisible={5}
					note='ลองกด "..." เพื่อดู hidden path ในเมนู'
				/>

				<DemoSection
					title="Collapse Boundary"
					description="ทดสอบกรณีจำนวน item เท่ากับ maxVisible พอดี ซึ่งไม่ควร collapse"
					items={collapseBoundaryItems}
					maxVisible={5}
				/>

				<DemoSection
					title="Long Label"
					description="ทดสอบ label ยาวเพื่อดู spacing และ layout ของ breadcrumb"
					items={longLabelItems}
				/>

				<DemoSection title="Minimal" description="ตัวอย่าง breadcrumb แบบสั้นที่สุดในรูปแบบใช้งานทั่วไป" items={minimalItems} />
			</div>
		</div>
	)
}

export default BreadcrumbDemoPage
