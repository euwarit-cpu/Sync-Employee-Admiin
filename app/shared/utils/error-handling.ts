import type { AxiosError } from "axios"
import type { HttpErrorResponse } from "@/types/interfaces/http-errors.interface"

export function handleHttpError(error: AxiosError) {
	return {
		isError: true,
		message: error.message,
		status: error.response?.status,
		url: error.config?.url ?? "",
	} as HttpErrorResponse
}
