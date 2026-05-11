import { startTransition } from "react"
import { hydrateRoot } from "react-dom/client"
import { I18nextProvider } from "react-i18next"
import { HydratedRouter } from "react-router/dom"
import { myI18n } from "./shared/configs/i18n.config"

async function main() {
	startTransition(() => {
		hydrateRoot(
			document,
			<I18nextProvider i18n={myI18n}>
				<HydratedRouter />
			</I18nextProvider>
		)
	})
}

main().catch((error) => console.error(error))
