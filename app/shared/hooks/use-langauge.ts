import { create } from "zustand"
import { myI18n } from "@/shared/configs"
import { LANGUAGE } from "@/shared/constants"
import type { ILang } from "@/types/interfaces"

interface IState extends ILang {
	switchLanguage: () => void
}

export const useLanguageStore = create<IState>()((set) => ({
	lang: LANGUAGE.EN,
	switchLanguage: () =>
		set((state) => {
			const newLang = state.lang === LANGUAGE.EN ? LANGUAGE.TH : LANGUAGE.EN
			myI18n.changeLanguage(newLang)

			return { lang: newLang }
		}),
}))
