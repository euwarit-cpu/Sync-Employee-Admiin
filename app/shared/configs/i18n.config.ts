import i18next from "i18next"
import I18nextBrowserLanguageDetector from "i18next-browser-languagedetector"
import Fetch from "i18next-fetch-backend"
import { initReactI18next } from "react-i18next"

i18next
	.use(initReactI18next)
	.use(Fetch)
	.use(I18nextBrowserLanguageDetector)
	.init({
		fallbackLng: "en",
		detection: { order: ["htmlTag"], caches: [] },
		backend: { loadPath: "/api/locales/{{lng}}/{{ns}}" },
	})

export { i18next as myI18n }
