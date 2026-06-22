import { create } from 'zustand'

import { STORAGE_KEYS } from '@/constants/app'
import { THEME_NAMES, type ThemeName } from '@/constants/theme'

export { THEME_NAMES as THEMES, type ThemeName }

interface ThemeState {
  initTheme: () => void
  setTheme: (theme: ThemeName) => void
  theme: ThemeName
}

function getInitialTheme(): ThemeName {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) as ThemeName | null

  if (savedTheme && THEME_NAMES.includes(savedTheme)) {
    return savedTheme
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  initTheme: () => {
    get().setTheme(get().theme)
  },
  setTheme: (theme: ThemeName) => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(STORAGE_KEYS.theme, theme)
    set({ theme })
  },
  theme: getInitialTheme()
}))
