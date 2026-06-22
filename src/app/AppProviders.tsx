import { App as AntdApp, ConfigProvider } from 'antd'
import type { ReactNode } from 'react'
import { useEffect } from 'react'
import { BrowserRouter, useLocation, useNavigate } from 'react-router-dom'

import i18n from '@/locales'
import { configureHttpClient } from '@/services/http'
import { useAppStore } from '@/stores/app'
import { useAuthStore } from '@/stores/auth'
import { useThemeStore } from '@/stores/theme'
import { createAntdTheme } from '@/utils/theme'

interface AppProvidersProps {
  children: ReactNode
}

function AppRuntimeBridge() {
  const { message } = AntdApp.useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const initTheme = useThemeStore((state) => state.initTheme)
  const locale = useAppStore((state) => state.locale)

  useEffect(() => {
    initTheme()
  }, [initTheme])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  useEffect(() => {
    configureHttpClient({
      getAccessToken: () => useAuthStore.getState().accessToken,
      onError: (error) => {
        const content = error instanceof Error ? error.message : i18n.t('common.requestFailed')
        void message.error(content)
      },
      onUnauthorized: () => {
        const redirect = `${location.pathname}${location.search}`
        useAuthStore.getState().logout()

        if (location.pathname !== '/login') {
          void navigate(`/login?redirect=${encodeURIComponent(redirect)}`, { replace: true })
        }
      },
      refreshToken: () => useAuthStore.getState().refreshSession()
    })
  }, [location.pathname, location.search, message, navigate])

  return null
}

export function AppProviders({ children }: AppProvidersProps) {
  const themeName = useThemeStore((state) => state.theme)

  return (
    <ConfigProvider theme={createAntdTheme(themeName)}>
      <AntdApp>
        <BrowserRouter>
          <AppRuntimeBridge />
          {children}
        </BrowserRouter>
      </AntdApp>
    </ConfigProvider>
  )
}
