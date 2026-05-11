import { axiosClient } from "@/lib/axios-client.lib"
import type { PostDetail } from "../interfaces"

const getPostDetail = (id: string) => axiosClient.get<PostDetail>(`/v1/posts/${id}`).then((res) => res.data)

export { getPostDetail }
