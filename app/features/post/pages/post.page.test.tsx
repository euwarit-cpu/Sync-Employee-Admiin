import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { createMemoryRouter, RouterProvider } from "react-router"
import { beforeEach, describe, expect, it, vi } from "vitest"
import { getPostDetail } from "../services"
import PostPage, { clientLoader } from "./post.page"

// 🧱 Mock dependencies
vi.mock("../services", () => ({
	getPostDetail: vi.fn(),
}))

vi.mock("react-i18next", async () => {
	const actual = (await import("react-i18next")) as any
	return {
		...actual,
		useTranslation: () => ({ t: (key: string) => key }),
	}
})

const mockedUsedNavigate = vi.fn()
vi.mock("react-router", async () => {
	const actual = (await vi.importActual("react-router")) as any
	return {
		...actual,
		useNavigate: () => mockedUsedNavigate,
		useFetcher: () => ({ data: null }),
	}
})

const queryClient = new QueryClient({
	defaultOptions: { queries: { retry: false } },
})

// 🧪 Wrap with router + query client provider
const renderWithProviders = (ui: React.ReactNode, route = "/post/1") => {
	const router = createMemoryRouter(
		[
			{
				path: "/post/:id",
				Component: () => <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>,
			},
		],
		{ initialEntries: [route] }
	)

	return render(<RouterProvider router={router} />)
}

describe("PostPage", () => {
	beforeEach(() => {
		vi.clearAllMocks()
		mockedUsedNavigate.mockClear()
		queryClient.clear()
	})

	it("renders post data correctly", async () => {
		;(getPostDetail as any).mockResolvedValueOnce({
			id: 1,
			title: "Test Post",
			body: "Hello world",
		})

		renderWithProviders(<PostPage />)

		// Wait for async content to appear
		await waitFor(() => {
			expect(screen.getByText("Test Post")).toBeInTheDocument()
			expect(screen.getByText("Hello world")).toBeInTheDocument()
		})

		expect(screen.getByText("Post")).toBeInTheDocument()
		expect(screen.getByText("greeting")).toBeInTheDocument()
	})

	it("navigates to next post", async () => {

		;(getPostDetail as any).mockResolvedValueOnce({
			id: 2,
			title: "Next Post",
			body: "Some text",
		})

		renderWithProviders(<PostPage />, "/post/2")
		const nextBtn = await screen.findByText(/Next/i)

		fireEvent.click(nextBtn)

		expect(mockedUsedNavigate).toHaveBeenCalledTimes(1)
		expect(mockedUsedNavigate).toHaveBeenCalledWith("/post/3")
	})
	it("navigates to prev post", async () => {

		;(getPostDetail as any).mockResolvedValueOnce({
			id: 1,
			title: "Prev Post",
			body: "Some text",
		})

		renderWithProviders(<PostPage />, "/post/2")
		const prevBtn = await screen.findByText(/Prev/i)

		fireEvent.click(prevBtn)

		expect(mockedUsedNavigate).toHaveBeenCalledTimes(1)
		expect(mockedUsedNavigate).toHaveBeenCalledWith("/post/1")
	})
})
