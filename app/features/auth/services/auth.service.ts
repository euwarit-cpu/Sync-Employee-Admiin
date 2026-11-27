import { axiosClient } from "@/lib/axios-client.lib"

type LoginResponse = {
	accessToken: string
	refreshToken: string
	expiresInSeconds: number
	tokenType: string
}

const login = (obj: { email: string; password: string }): Promise<LoginResponse> => {
	return axiosClient.post<LoginResponse>("/api/auth/v1/login", obj).then((response) => response.data)
}

export { login }
