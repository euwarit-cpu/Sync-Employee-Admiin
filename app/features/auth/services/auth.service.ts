import { axiosClient } from "@/lib/axios-client.lib"

const login = (obj: {
	username: string
	password: string
	name?: string | undefined
}): Promise<{ accessToken: string; refreshToken: string }> => {
	return axiosClient
		.post<{ accessToken: string; refreshToken: string }>("/v1/login", obj)
		.then((response) => response.data)
}

export { login }
