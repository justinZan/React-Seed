import { theme as antdTheme } from 'antd'
import type { ThemeConfig } from 'antd'

import { THEME_PRIMARY_COLORS, type ThemeName } from '@/constants/theme'

export function createAntdTheme(theme: ThemeName): ThemeConfig {
  return {
    algorithm: theme === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
    token: {
      borderRadius: 8,
      colorBgBase: theme === 'dark' ? '#111827' : '#ffffff',
      colorBorder: theme === 'dark' ? '#344154' : theme === 'green' ? '#cfe4da' : '#d8e0ea',
      colorPrimary: THEME_PRIMARY_COLORS[theme],
      colorTextBase: theme === 'dark' ? '#f8fafc' : theme === 'green' ? '#17332a' : '#172033',
      fontFamily:
        "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    }
  }
}
