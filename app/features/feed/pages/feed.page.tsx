import { useLoaderData } from "react-router"

export function clientLoader() {
	return {
		name: "Feed Loader Data",
	}
}

clientLoader.hydrate = true

export default function FeedPage() {
	const data = useLoaderData<typeof clientLoader>()
	return (
		<div>
			<h1>Feed</h1>
			<p>{data?.name}</p>
		</div>
	)
}
