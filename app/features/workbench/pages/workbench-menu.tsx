import { Link, useLocation } from "react-router-dom"

const menus = [
	{ label: "Switch Demo", to: "/workbench/switch-demo" },
	{ label: "Breadcrumb Demo", to: "/workbench/breadcrumb-demo" },
	{ label: "Menu Demo", to: "/workbench/menu-demo" },
	{ label: "Left Menu Demo", to: "/workbench/left-menu-demo" },
	{ label: "Table Demo", to: "/workbench/table-demo" },
	{ label: "Pagination Demo", to: "/workbench/pagination-demo" },
	{ label: "Tag Demo", to: "/workbench/tag-demo" },
	{ label: "Checkbox Demo", to: "/workbench/checkbox-demo" },
	{ label: "Alert Demo", to: "/workbench/alert-demo" },
	{ label: "Button Demo", to: "/workbench/button-demo" },
	{ label: "Radio Demo", to: "/workbench/radio-demo" },
	{ label: "Mock API Demo", to: "/workbench/mock-api-demo" },
	{ label: "Modal Demo", to: "/workbench/modal-demo" },
	{ label: "Dropdown Demo", to: "/workbench/dropdown-demo" },
	{ label: "Input Demo", to: "/workbench/input-demo" },
	{ label: "Input Range Demo", to: "/workbench/input-range-demo" },
	{ label: "Datepicker Demo", to: "/workbench/datepicker-demo" },
]

export function WorkbenchMenu() {
	const location = useLocation()

	return (
		<aside className="rounded-xl border p-4">
			<h2 className="mb-3 text-sm font-semibold text-gray-700">Menu</h2>

			<nav className="flex flex-col gap-2">
				{menus.map((menu) => {
					const isActive = location.pathname === menu.to

					return (
						<Link
							key={menu.to}
							to={menu.to}
							className={[
								"rounded-md px-3 py-2 text-sm transition",
								isActive ? "bg-sky-100 text-sky-700" : "text-gray-700 hover:bg-gray-100",
							].join(" ")}
						>
							{menu.label}
						</Link>
					)
				})}
			</nav>
		</aside>
	)
}
