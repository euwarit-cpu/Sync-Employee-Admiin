import { Outlet } from "react-router-dom"
import { RouteBreadcrumb } from "@/features/ui"

export default function WorkbenchPage() {
	return (
		<div className="min-h-screen bg-white p-6">
			<div className="mx-auto max-w-6xl space-y-6">
				<div className="space-y-2">
					<h1 className="text-2xl font-semibold">Workbench</h1>

					<div>
						<RouteBreadcrumb />
					</div>
				</div>

				<Outlet />
			</div>
		</div>
	)
}
