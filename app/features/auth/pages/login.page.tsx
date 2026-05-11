import { Button, Card } from "antd"
import { Controller } from "react-hook-form"
import { useTranslation } from "react-i18next"
import { Form, redirect, useActionData } from "react-router"
import { getValidatedFormData, useRemixForm } from "remix-hook-form"
import { login } from "@/features/auth/services"
import { Input } from "@/features/ui"
import { userContext } from "@/shared/contexts/user.context"
import { setValue } from "@/shared/utils"
import { decodeJwt } from "@/shared/utils/jwt"
import { LocalStorageKey } from "@/types/enums"
import { type LoginFormData, loginResolver } from "@/types/schemas/login.schema"
import type { Route } from "./+types/login.page"

export async function clientAction({ request, context }: Route.ClientActionArgs) {
	const reqClone = request.clone()
	const {
		errors,
		data,
		receivedValues: defaultValues,
	} = await getValidatedFormData<LoginFormData>(reqClone, loginResolver)
	if (errors) {
		// The keys "errors" and "defaultValues" are picked up automatically by useRemixForm
		return { errors, defaultValues }
	}

	const res = await login({
		username: data.email,
		password: data.password,
		name: data.name,
	})

	const { accessToken, refreshToken } = res

	setValue(LocalStorageKey.ACCESS_TOKEN, accessToken)
	setValue(LocalStorageKey.REFRESH_TOKEN, refreshToken)

	const payload = decodeJwt(accessToken)

	console.error("Payload:", payload)

	context.set(userContext, {
		userId: payload?.sub,
		accessToken,
		refreshToken,
	})

	return redirect("/feed")
}

// Finally, we need to export a loader function to check if the user is already
// authenticated and redirect them to the dashboard
export async function clientLoader({ context }: Route.LoaderArgs) {
	const user = await (context.get as any)(userContext)
	if (user) return redirect("/")
	return null
}

clientLoader.hydrate = true

// First we create our UI with the form doing a POST and the inputs with
// the names we are going to use in the strategy
export default function LoginPage() {
	const actionData = useActionData()
	const {
		handleSubmit,
		formState: { errors },
		control,
	} = useRemixForm<LoginFormData>({
		mode: "onSubmit",
		resolver: loginResolver,
	})

	const { t } = useTranslation()

	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-100">
			<Card title="Login" className="w-[350px] shadow-md">
				<Form onSubmit={handleSubmit} method="POST">
					<div className="mb-4">
						<label htmlFor="email">{t("login_email")}</label>
						<Controller
							name="email"
							control={control}
							render={({ field }) => <Input type="email" id="email" placeholder={t("login_email")} {...field} />}
						/>
						{errors.email && <p className="text-red-500">{errors.email.message}</p>}
					</div>

					<div className="mb-4">
						<label htmlFor="password">{t("login_password")}</label>
						<Controller
							name="password"
							control={control}
							render={({ field }) => (
								<Input id="password" autoComplete="current-password" placeholder={t("login_password")} {...field} />
							)}
						/>
						{errors.password && <p className="text-red-500">{errors.password.message}</p>}
					</div>

					<div className="mb-4">
						<label htmlFor="name">{t("login_name")}</label>
						<Controller
							name="name"
							control={control}
							render={({ field }) => <Input id="name" type="text" placeholder={t("login_name")} {...field} />}
						/>
					</div>
					{actionData?.error && <p className="text-red-500">{actionData?.error}</p>}
					<Button type="primary" htmlType="submit" block>
						Sign In
					</Button>
				</Form>
			</Card>
		</div>
	)
}
