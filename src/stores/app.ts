import { create } from 'zustand'

import { STORAGE_KEYS } from '@/constants/app'
import i18n, { type SupportLocale } from '@/locales'

interface AppState {
  locale: SupportLocale
  setLocale: (locale: SupportLocale) => void
}

export const useAppStore = create<AppState>((set) => ({
  locale: i18n.language as SupportLocale,
  setLocale: (locale: SupportLocale) => {
    void i18n.changeLanguage(locale)
    document.documentElement.lang = locale
    localStorage.setItem(STORAGE_KEYS.locale, locale)
    set({ locale })
  }
}))
