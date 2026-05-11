import type { ReactNode } from "react"
import { generatePath, matchPath } from "react-router-dom"

export type AppBreadcrumbNode = {
	key: string
	label: ReactNode
	to?: string
	canJump?: boolean
}

export type AppBreadcrumbParams = Record<string, string | undefined>

export type AppBreadcrumbContext = {
	pathname: string
	params: AppBreadcrumbParams
}

export type AppBreadcrumbRule = {
	pattern: string
	end?: boolean
	build: (context: AppBreadcrumbContext) => AppBreadcrumbNode[]
}

function getPatternScore(pattern: string): number {
	return pattern
		.split("/")
		.filter(Boolean)
		.reduce((score, segment) => {
			if (segment === "*") return score + 1
			if (segment.startsWith(":")) return score + 5
			return score + 10
		}, 0)
}

function createBreadcrumbNode(input: {
	key: string
	label: ReactNode
	to?: string | undefined
	canJump?: boolean | undefined
}): AppBreadcrumbNode {
	return {
		key: input.key,
		label: input.label,
		...(input.to !== undefined ? { to: input.to } : {}),
		...(input.canJump !== undefined ? { canJump: input.canJump } : {}),
	}
}

export const appBreadcrumbRules: AppBreadcrumbRule[] = [
	{
		pattern: "/",
		build: () => [],
	},
	{
		pattern: "/about",
		build: () => [
			{
				key: "about",
				label: "About",
				to: "/about",
				canJump: true,
			},
		],
	},
	{
		pattern: "/login",
		build: () => [
			{
				key: "login",
				label: "Login",
				to: "/login",
				canJump: false,
			},
		],
	},
	{
		pattern: "/workbench",
		build: () => [
			{
				key: "workbench",
				label: "Workbench",
				to: "/workbench",
				canJump: true,
			},
		],
	},
	{
		pattern: "/workbench/switch-demo",
		build: () => [
			{
				key: "workbench",
				label: "Workbench",
				to: "/workbench",
				canJump: true,
			},
			{
				key: "switch-demo",
				label: "Switch Demo",
				to: "/workbench/switch-demo",
				canJump: true,
			},
		],
	},
	{
		pattern: "/workbench/breadcrumb-demo",
		build: () => [
			{
				key: "workbench",
				label: "Workbench",
				to: "/workbench",
				canJump: true,
			},
			{
				key: "breadcrumb-demo",
				label: "Breadcrumb Demo",
				to: "/workbench/breadcrumb-demo",
				canJump: true,
			},
		],
	},
	{
		pattern: "/workbench/menu-demo",
		build: () => [
			{
				key: "workbench",
				label: "Workbench",
				to: "/workbench",
				canJump: true,
			},
			{
				key: "menu-demo",
				label: "Menu Demo",
				to: "/workbench/menu-demo",
				canJump: true,
			},
		],
	},
	{
		pattern: "/workbench/left-menu-demo",
		build: () => [
			{
				key: "workbench",
				label: "Workbench",
				to: "/workbench",
				canJump: true,
			},
			{
				key: "left-menu-demo",
				label: "Left Menu Demo",
				to: "/workbench/left-menu-demo",
				canJump: true,
			},
		],
	},
	{
		pattern: "/workbench/table-demo",
		build: () => [
			{
				key: "workbench",
				label: "Workbench",
				to: "/workbench",
				canJump: true,
			},
			{
				key: "table-demo",
				label: "Table Demo",
				to: "/workbench/table-demo",
				canJump: true,
			},
		],
	},
	{
		pattern: "/workbench/pagination-demo",
		build: () => [
			{
				key: "workbench",
				label: "Workbench",
				to: "/workbench",
				canJump: true,
			},
			{
				key: "pagination-demo",
				label: "Pagination Demo",
				to: "/workbench/pagination-demo",
				canJump: true,
			},
		],
	},
	{
		pattern: "/workbench/tag-demo",
		build: () => [
			{
				key: "workbench",
				label: "Workbench",
				to: "/workbench",
				canJump: true,
			},
			{
				key: "tag-demo",
				label: "Tag Demo",
				to: "/workbench/tag-demo",
				canJump: true,
			},
		],
	},
	{
		pattern: "/workbench/alert-demo",
		build: () => [
			{
				key: "workbench",
				label: "Workbench",
				to: "/workbench",
				canJump: true,
			},
			{
				key: "alert-demo",
				label: "Alert Demo",
				to: "/workbench/alert-demo",
				canJump: true,
			},
		],
	},
	{
		pattern: "/workbench/checkbox-demo",
		build: () => [
			{
				key: "workbench",
				label: "Workbench",
				to: "/workbench",
				canJump: true,
			},
			{
				key: "checkbox-demo",
				label: "Checkbox Demo",
				to: "/workbench/checkbox-demo",
				canJump: true,
			},
		],
	},
	{
		pattern: "/workbench/radio-demo",
		build: () => [
			{
				key: "workbench",
				label: "Workbench",
				to: "/workbench",
				canJump: true,
			},
			{
				key: "radio-demo",
				label: "Radio Demo",
				to: "/workbench/radio-demo",
				canJump: true,
			},
		],
	},
	{
		pattern: "/workbench/button-demo",
		build: () => [
			{
				key: "workbench",
				label: "Workbench",
				to: "/workbench",
				canJump: true,
			},
			{
				key: "button-demo",
				label: "Button Demo",
				to: "/workbench/button-demo",
				canJump: true,
			},
		],
	},
	{
		pattern: "/workbench/mock-api-demo",
		build: () => [
			{
				key: "workbench",
				label: "Workbench",
				to: "/workbench",
				canJump: true,
			},
			{
				key: "mock-api-demo",
				label: "Mock API Demo",
				to: "/workbench/mock-api-demo",
				canJump: true,
			},
		],
	},
	{
		pattern: "/workbench/modal-demo",
		build: () => [
			{
				key: "workbench",
				label: "Workbench",
				to: "/workbench",
				canJump: true,
			},
			{
				key: "modal-demo",
				label: "Modal Demo",
				to: "/workbench/modal-demo",
				canJump: true,
			},
		],
	},
	{
		pattern: "/workbench/dropdown-demo",
		build: () => [
			{
				key: "workbench",
				label: "Workbench",
				to: "/workbench",
				canJump: true,
			},
			{
				key: "dropdown-demo",
				label: "Dropdown Demo",
				to: "/workbench/dropdown-demo",
				canJump: true,
			},
		],
	},
	{
		pattern: "/workbench/input-demo",
		build: () => [
			{
				key: "workbench",
				label: "Workbench",
				to: "/workbench",
				canJump: true,
			},
			{
				key: "input-demo",
				label: "Input Demo",
				to: "/workbench/input-demo",
				canJump: true,
			},
		],
	},
	{
		pattern: "/workbench/input-range-demo",
		build: () => [
			{
				key: "workbench",
				label: "Workbench",
				to: "/workbench",
				canJump: true,
			},
			{
				key: "input-range-demo",
				label: "Input Range Demo",
				to: "/workbench/input-range-demo",
				canJump: true,
			},
		],
	},
	{
		pattern: "/workbench/datepicker-demo",
		build: () => [
			{
				key: "workbench",
				label: "Workbench",
				to: "/workbench",
				canJump: true,
			},
			{
				key: "datepicker-demo",
				label: "Datepicker Demo",
				to: "/workbench/datepicker-demo",
				canJump: true,
			},
		],
	},
	{
		pattern: "/form",
		build: () => [
			{
				key: "form",
				label: "Form",
				to: "/form",
				canJump: true,
			},
		],
	},
	{
		pattern: "/feed",
		build: () => [
			{
				key: "feed",
				label: "Feed",
				to: "/feed",
				canJump: true,
			},
		],
	},

	// dynamic route example
	{
		pattern: "/post/:id",
		build: ({ params }) => {
			const postId = params.id
			const postPath = postId ? generatePath("/post/:id", { id: postId }) : undefined

			return [
				createBreadcrumbNode({
					key: "feed",
					label: "Feed",
					to: "/feed",
					canJump: true,
				}),
				createBreadcrumbNode({
					key: `post-${postId ?? "detail"}`,
					label: postId ? `Post ${postId}` : "Post Detail",
					to: postPath,
					canJump: false,
				}),
			]
		},
	},
]

export function resolveAppBreadcrumbs(pathname: string): AppBreadcrumbNode[] {
	let bestMatch:
		| {
				rule: AppBreadcrumbRule
				params: AppBreadcrumbParams
				score: number
		  }
		| undefined

	for (const rule of appBreadcrumbRules) {
		const matched = matchPath(
			{
				path: rule.pattern,
				end: rule.end ?? true,
			},
			pathname
		)

		if (!matched) continue

		const score = getPatternScore(rule.pattern)

		if (!bestMatch || score > bestMatch.score) {
			bestMatch = {
				rule,
				params: matched.params,
				score,
			}
		}
	}

	if (!bestMatch) {
		return []
	}

	return bestMatch.rule.build({
		pathname,
		params: bestMatch.params,
	})
}
