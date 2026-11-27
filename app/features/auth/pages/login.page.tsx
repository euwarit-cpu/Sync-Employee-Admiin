import { AlertTriangle, Loader2 } from "lucide-react"
import { Controller } from "react-hook-form"
import { useTranslation } from "react-i18next"
import { Form, redirect, useActionData, useNavigation } from "react-router"
import { getValidatedFormData, useRemixForm } from "remix-hook-form"
import { login } from "@/features/auth/services"
import { Brand } from "@/shared/components"
import { useTheme } from "@/shared/hooks/use-theme"
import { decodeJwt, getValue, isJwtExpired, setValue } from "@/shared/utils"
import { LocalStorageKey } from "@/types/enums"
import { type LoginFormData, loginResolver } from "@/types/schemas/login.schema"
import type { Route } from "./+types/login.page"

export async function clientAction({ request }: Route.ClientActionArgs) {
	const reqClone = request.clone()
	const {
		errors,
		data,
		receivedValues: defaultValues,
	} = await getValidatedFormData<LoginFormData>(reqClone, loginResolver)
	if (errors) {
		return { errors, defaultValues }
	}

	try {
		const res = await login({
			email: data.email,
			password: data.password,
		})

		const { accessToken, refreshToken, expiresInSeconds, tokenType } = res

		setValue(LocalStorageKey.ACCESS_TOKEN, accessToken)
		setValue(LocalStorageKey.REFRESH_TOKEN, refreshToken)
		setValue(LocalStorageKey.EXPIRES_IN, String(expiresInSeconds))
		setValue(LocalStorageKey.TOKEN_TYPE, tokenType)

		return redirect("/admin-config")
	} catch {
		return { error: "Invalid email or password" }
	}
}

export async function clientLoader() {
	const tk = getValue(LocalStorageKey.ACCESS_TOKEN) as string
	const decoded = decodeJwt(tk)
	const isExpired = isJwtExpired(tk)
	if (tk && decoded && !isExpired) return redirect("/admin-config")
	return null
}

clientLoader.hydrate = true

export default function LoginPage() {
	const actionData = useActionData()
	const submitting = useNavigation().state === "submitting"
	const { theme } = useTheme()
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
		<div className="rl rl-login-page" data-theme={theme}>
			<Form className="rl-login-card" onSubmit={handleSubmit} method="POST" noValidate>
				<Brand />
				<h1>Sign in</h1>
				<p className="rl-login-sub">Use your account to manage sync jobs.</p>

				{actionData?.error && (
					<div className="rl-alert" role="alert">
						<AlertTriangle size={14} />
						{actionData.error}
					</div>
				)}

				<div className="rl-field">
					<label htmlFor="email">{t("login_email")}</label>
					<Controller
						name="email"
						control={control}
						render={({ field }) => (
							<input
								type="email"
								id="email"
								autoComplete="username"
								placeholder={t("login_email")}
								disabled={submitting}
								{...field}
								value={field.value ?? ""}
							/>
						)}
					/>
					{errors.email && <p className="rl-field-error">{errors.email.message}</p>}
				</div>

				<div className="rl-field">
					<label htmlFor="password">{t("login_password")}</label>
					<Controller
						name="password"
						control={control}
						render={({ field }) => (
							<input
								id="password"
								type="password"
								autoComplete="current-password"
								placeholder={t("login_password")}
								disabled={submitting}
								{...field}
								value={field.value ?? ""}
							/>
						)}
					/>
					{errors.password && <p className="rl-field-error">{errors.password.message}</p>}
				</div>

				<button type="submit" className="rl-button rl-button-primary rl-login-submit" disabled={submitting}>
					{submitting && <Loader2 size={14} className="rl-spin" />}
					{submitting ? "Signing in…" : "Sign in"}
				</button>
			</Form>
		</div>
	)
}
