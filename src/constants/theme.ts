export const THEME_NAMES = ['light', 'dark', 'green'] as const

export type ThemeName = (typeof THEME_NAMES)[number]

export const THEME_PRIMARY_COLORS: Record<ThemeName, string> = {
  dark: '#60a5fa',
  green: '#059669',
  light: '#2563eb'
}
