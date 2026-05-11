import { useTranslation } from "react-i18next"
import { data, Form, href, Link } from "react-router"
import { getInstance } from "@/features/middleware/i18next"
import type { Route } from "../../+types/root"

export async function loader({ context }: Route.LoaderArgs) {
	const i18n = getInstance(context)
	return data({ title: i18n.t("title"), description: i18n.t("description") })
}

export default function Index({ loaderData }: Route.ComponentProps) {
	const { t } = useTranslation()
	return (
		<div style={{ fontFamily: "system-ui, sans-serif", lineHeight: "1.8" }}>
			<h1>{t("title")}</h1>
			<p>{loaderData.description}</p>

			<Link to={href("/*", { "*": "not-found" })}>{t("goToNotFound")}</Link>

			<Form>
				<button type="submit" name="lng" value="en">
					English
				</button>
			</Form>
		</div>
	)
}
