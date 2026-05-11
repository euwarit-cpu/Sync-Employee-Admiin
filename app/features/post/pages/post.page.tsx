import { useQuery } from "@tanstack/react-query"
import { Button } from "antd"
import { isAxiosError } from "axios"
import { useTranslation } from "react-i18next"
import { data, Link, useFetcher, useNavigate, useParams } from "react-router"
import { queryClient } from "@/shared/providers"
import { handleHttpError } from "@/shared/utils"
import { getPostDetail } from "../services"
import type { Route } from "./+types/post.page"

const postDetailQuery = (id: string) => ({
	queryKey: ["getPostDetail", id],
	retry: false,
	queryFn: async () => await getPostDetail(id),
})

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
	try {
		const query = postDetailQuery(params.id as string)
		return queryClient.getQueryData(query.queryKey) ?? (await queryClient.fetchQuery(query))
	} catch (error) {
		if (isAxiosError(error)) {
			console.error(handleHttpError(error))
			return data(handleHttpError(error), { status: error.response?.status || 500 })
		}
	}
}

clientLoader.hydrate = true

export default function PostPage() {
	const { id } = useParams()
	const navigate = useNavigate()
	// for case get error then display
	// const d = useLoaderData<HttpErrorResponse>()
	const { data } = useQuery(postDetailQuery(id as string))
	const { t } = useTranslation()

	const handleClickNext = () => {
		navigate(`/post/${Number(id) + 1}`)
	}

	const handleClickBack = () => {
		navigate(`/post/${Number(id) - 1}`)
	}

	return (
		<>
			<Link to="/">Go to Home</Link>
			<br />
			<h1>Post</h1>
			<p>Welcome to the post page!</p>
			<p>{t("greeting")}</p>
			<p>{data?.id}</p>
			<p>{data?.title}</p>
			<p>{data?.body}</p>
			<Button type="primary" onClick={handleClickBack}>
				Prev
			</Button>
			<Button type="primary" onClick={handleClickNext}>
				Next
			</Button>
		</>
	)
}
