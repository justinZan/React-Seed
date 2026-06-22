import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'

import { DEFAULT_LOCALE, STORAGE_KEYS } from '@/constants/app'

import enUS from './en-US'
import zhCN from './zh-CN'

export const SUPPORT_LOCALES = ['zh-CN', 'en-US'] as const

export type SupportLocale = (typeof SUPPORT_LOCALES)[number]

const savedLocale = localStorage.getItem(STORAGE_KEYS.locale) as SupportLocale | null
const browserLocale: SupportLocale = navigator.language.startsWith('zh') ? 'zh-CN' : 'en-US'

void i18next.use(initReactI18next).init({
  fallbackLng: DEFAULT_LOCALE,
  interpolation: {
    escapeValue: false
  },
  lng: savedLocale || browserLocale,
  resources: {
    'en-US': { translation: enUS },
    'zh-CN': { translation: zhCN }
  }
})

export default i18next
