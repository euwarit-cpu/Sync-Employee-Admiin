import { render, screen } from "@testing-library/react"
import "@testing-library/jest-dom"
import { createMemoryRouter, MemoryRouter, RouterProvider, useParams } from "react-router"
import { beforeEach, describe, expect, it, test, vi } from "vitest"
import FeedPage from "./feed.page"

vi.mock("react-router", async (importActual) => {
	const actual = (await importActual()) as any
	return {
		...actual,
		useLoaderData: vi.fn(() => ({ name: "Feed Loader Data" })),
	}
})

describe("FeedPage", () => {
	beforeEach(() => {
		vi.clearAllMocks()
		localStorage.clear()
	})

	it("renders view", () => {
		render(
			<MemoryRouter initialEntries={["/feed"]}>
				<FeedPage />
			</MemoryRouter>
		)
		expect(screen.getByText("Feed")).toBeInTheDocument()
	})

	it("get data from clientLoader", () => {
		render(
			<MemoryRouter initialEntries={["/feed"]}>
				<FeedPage />
			</MemoryRouter>
		)
		expect(screen.getByText("Feed Loader Data")).toBeInTheDocument()
	})
})
