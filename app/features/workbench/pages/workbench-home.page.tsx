import { WorkbenchMenu } from "./workbench-menu"

export default function WorkbenchHomePage() {
	return (
		<div className="grid gap-6 md:grid-cols-[240px_minmax(0,1fr)]">
			<WorkbenchMenu />

			<section className="rounded-xl border p-4">
				<h2 className="text-2xl font-semibold">Workbench Home</h2>
				<p className="mt-4 text-sm text-gray-500">Select a menu item from the left to test</p>
			</section>
		</div>
	)
}
