import { index, layout, type RouteConfig, route } from "@react-router/dev/routes"

export default [
	//public routes
	index("./features/home/pages/home.page.tsx"),
	route("about", "./features/about/pages/about.page.tsx"),
	route("login", "./features/auth/pages/login.page.tsx"),
	route("api/locales/:lng/:ns", "./features/locale/locales.ts"),
	route("*", "./features/locale/not-found.tsx"),

	route("workbench", "./features/workbench/pages/workbench.page.tsx", [
		index("./features/workbench/pages/workbench-home.page.tsx"),
		route("button-demo", "./features/workbench/pages/demos/button-demo.page.tsx"),
		route("switch-demo", "./features/workbench/pages/demos/switch-demo.page.tsx"),
		route("checkbox-demo", "./features/workbench/pages/demos/checkbox-demo.page.tsx"),
		route("radio-demo", "./features/workbench/pages/demos/radio-demo.page.tsx"),
		route("breadcrumb-demo", "./features/workbench/pages/demos/breadcrumb-demo.page.tsx"),
		route("menu-demo", "./features/workbench/pages/demos/menu-demo.page.tsx"),
		route("dropdown-demo", "./features/workbench/pages/demos/dropdown-demo.page.tsx"),
		route("datepicker-demo", "./features/workbench/pages/demos/datepicker-demo.page.tsx"),
		route("input-demo", "./features/workbench/pages/demos/input-demo.page.tsx"),
		route("input-range-demo", "./features/workbench/pages/demos/input-range-demo.page.tsx"),
		route("left-menu-demo", "./features/workbench/pages/demos/left-menu-demo.page.tsx"),
		route("table-demo", "./features/workbench/pages/demos/table-demo.page.tsx"),
		route("mock-api-demo", "./features/workbench/pages/demos/mock-api-demo.page.tsx"),
		route("tag-demo", "./features/workbench/pages/demos/tag-demo.page.tsx"),
		route("pagination-demo", "./features/workbench/pages/demos/pagination-demo.page.tsx"),
		route("alert-demo", "./features/workbench/pages/demos/alert-demo.page.tsx"),
		route("modal-demo", "./features/workbench/pages/demos/modal-demo.page.tsx"),
	]),
	//protected routes
	layout("./shared/layouts/protected.layout.tsx", [
		route("form", "./features/example-form/pages/form.page.tsx"),
		route("feed", "./features/feed/pages/feed.page.tsx"),
		route("post/:id", "./features/post/pages/post.page.tsx"),
		route("admin-config", "./features/admin-config/pages/admin-config.page.tsx"),
		route("admin/users", "./features/user-management/pages/users.page.tsx"),
	]),
] satisfies RouteConfig
