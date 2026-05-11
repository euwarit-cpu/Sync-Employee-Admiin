import type { AxiosError } from "axios"
import { describe, expect, it } from "vitest"
import type { HttpErrorResponse } from "@/types/interfaces/http-errors.interface"
import { handleHttpError } from "./error-handling"

describe("handleHttpError", () => {
	it("should return error response with all properties when AxiosError has complete data", () => {
		const mockAxiosError: AxiosError = {
			message: "Network Error",
			name: "AxiosError",
			config: {
				url: "https://api.example.com/users",
				headers: {} as any,
			},
			response: {
				status: 500,
				statusText: "Internal Server Error",
				headers: {},
				config: {} as any,
				data: {},
			},
			isAxiosError: true,
			toJSON: () => ({}),
		}

		const result: HttpErrorResponse = handleHttpError(mockAxiosError)

		expect(result).toEqual({
			isError: true,
			message: "Network Error",
			status: 500,
			url: "https://api.example.com/users",
		})
	})

	it("should return error response with undefined status when response is missing", () => {
		const mockAxiosError: AxiosError = {
			message: "Request failed",
			name: "AxiosError",
			config: {
				url: "https://api.example.com/data",
				headers: {} as any,
			},
			isAxiosError: true,
			toJSON: () => ({}),
		}

		const result: HttpErrorResponse = handleHttpError(mockAxiosError)

		expect(result).toEqual({
			isError: true,
			message: "Request failed",
			status: undefined,
			url: "https://api.example.com/data",
		})
	})

	it("should return empty string for url when config is missing", () => {
		const mockAxiosError: AxiosError = {
			message: "Connection timeout",
			name: "AxiosError",
			response: {
				status: 408,
				statusText: "Request Timeout",
				headers: {},
				config: {} as any,
				data: {},
			},
			isAxiosError: true,
			toJSON: () => ({}),
		}

		const result: HttpErrorResponse = handleHttpError(mockAxiosError)

		expect(result).toEqual({
			isError: true,
			message: "Connection timeout",
			status: 408,
			url: "",
		})
	})

	it("should return empty string for url when config.url is undefined", () => {
		const mockAxiosError: AxiosError = {
			message: "Bad request",
			name: "AxiosError",
			config: {
				headers: {} as any,
			},
			response: {
				status: 400,
				statusText: "Bad Request",
				headers: {},
				config: {} as any,
				data: {},
			},
			isAxiosError: true,
			toJSON: () => ({}),
		}

		const result: HttpErrorResponse = handleHttpError(mockAxiosError)

		expect(result).toEqual({
			isError: true,
			message: "Bad request",
			status: 400,
			url: "",
		})
	})

	it("should handle 404 Not Found error", () => {
		const mockAxiosError: AxiosError = {
			message: "Request failed with status code 404",
			name: "AxiosError",
			config: {
				url: "/api/users/999",
				headers: {} as any,
			},
			response: {
				status: 404,
				statusText: "Not Found",
				headers: {},
				config: {} as any,
				data: { error: "User not found" },
			},
			isAxiosError: true,
			toJSON: () => ({}),
		}

		const result: HttpErrorResponse = handleHttpError(mockAxiosError)

		expect(result).toEqual({
			isError: true,
			message: "Request failed with status code 404",
			status: 404,
			url: "/api/users/999",
		})
	})

	it("should handle 401 Unauthorized error", () => {
		const mockAxiosError: AxiosError = {
			message: "Request failed with status code 401",
			name: "AxiosError",
			config: {
				url: "/api/protected-resource",
				headers: {} as any,
			},
			response: {
				status: 401,
				statusText: "Unauthorized",
				headers: {},
				config: {} as any,
				data: { error: "Invalid token" },
			},
			isAxiosError: true,
			toJSON: () => ({}),
		}

		const result: HttpErrorResponse = handleHttpError(mockAxiosError)

		expect(result).toEqual({
			isError: true,
			message: "Request failed with status code 401",
			status: 401,
			url: "/api/protected-resource",
		})
	})

	it("should always set isError to true", () => {
		const mockAxiosError: AxiosError = {
			message: "Any error message",
			name: "AxiosError",
			config: {
				url: "/api/test",
				headers: {} as any,
			},
			response: {
				status: 200,
				statusText: "OK",
				headers: {},
				config: {} as any,
				data: {},
			},
			isAxiosError: true,
			toJSON: () => ({}),
		}

		const result: HttpErrorResponse = handleHttpError(mockAxiosError)

		expect(result.isError).toBe(true)
	})

	it("should handle error with complete URL including protocol and domain", () => {
		const mockAxiosError: AxiosError = {
			message: "Server error",
			name: "AxiosError",
			config: {
				url: "https://api.example.com/v1/users?page=1&limit=10",
				headers: {} as any,
			},
			response: {
				status: 503,
				statusText: "Service Unavailable",
				headers: {},
				config: {} as any,
				data: {},
			},
			isAxiosError: true,
			toJSON: () => ({}),
		}

		const result: HttpErrorResponse = handleHttpError(mockAxiosError)

		expect(result).toEqual({
			isError: true,
			message: "Server error",
			status: 503,
			url: "https://api.example.com/v1/users?page=1&limit=10",
		})
	})
})
