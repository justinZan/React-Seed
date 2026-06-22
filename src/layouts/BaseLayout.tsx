import {
  HomeOutlined,
  DownOutlined,
  LockOutlined,
  LogoutOutlined,
  SettingOutlined,
  WarningOutlined,
  WindowsOutlined
} from '@ant-design/icons'
import { Avatar, Breadcrumb, Button, Layout, Menu, Popover, Segmented, Select } from 'antd'
import type { MenuProps } from 'antd'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'

import { AppLogo } from '@/components/AppLogo'
import { SUPPORT_LOCALES } from '@/locales'
import { moduleRouteMap, moduleRoutes } from '@/modules'
import { useAppStore } from '@/stores/app'
import { useAuthStore } from '@/stores/auth'
import { THEMES, useThemeStore } from '@/stores/theme'

import './BaseLayout.scss'

const menuIcons = {
  Lock: <LockOutlined />,
  Monitor: <WindowsOutlined />,
  Setting: <SettingOutlined />,
  Warning: <WarningOutlined />
}

function getRoutePath(routeName: string) {
  return moduleRoutes.find((route) => route.name === routeName)?.path || '/'
}

export function BaseLayout() {
  const { t } = useTranslation()
  const location = useLocation()
  const navigate = useNavigate()
  const locale = useAppStore((state) => state.locale)
  const setLocale = useAppStore((state) => state.setLocale)
  const logout = useAuthStore((state) => state.logout)
  const menus = useAuthStore((state) => state.menus)
  const roles = useAuthStore((state) => state.roles)
  const user = useAuthStore((state) => state.user)
  const hasAnyRole = useAuthStore((state) => state.hasAnyRole)
  const hasAnyPermission = useAuthStore((state) => state.hasAnyPermission)
  const theme = useThemeStore((state) => state.theme)
  const setTheme = useThemeStore((state) => state.setTheme)

  const menuItems: MenuProps['items'] = useMemo(
    () =>
      menus
        .map((menu) => {
          const route = moduleRouteMap.get(menu.routeName)

          if (
            !route ||
            !hasAnyRole(route.meta.roles) ||
            !hasAnyPermission(route.meta.permissions)
          ) {
            return null
          }

          const iconName = menu.icon || route.meta.icon || 'Monitor'

          return {
            icon: menuIcons[iconName],
            key: getRoutePath(menu.routeName),
            label: t(menu.titleKey || route.meta.titleKey || '')
          }
        })
        .filter(Boolean),
    [hasAnyPermission, hasAnyRole, menus, t]
  )

  const activeRoute = moduleRoutes.find((route) => route.path === location.pathname)
  const pageTitleKey =
    activeRoute?.meta.titleKey ||
    (location.pathname === '/403' ? 'common.forbidden' : 'common.dashboard')
  const homeBreadcrumbItem = {
    title: (
      <button
        className="breadcrumb-button"
        type="button"
        onClick={() => {
          void navigate('/')
        }}
      >
        <HomeOutlined />
        <span>{t('common.dashboard')}</span>
      </button>
    )
  }
  const breadcrumbItems =
    location.pathname === '/'
      ? [{ title: t('common.dashboard') }]
      : [homeBreadcrumbItem, { title: t(pageTitleKey) }]
  const avatarLabel = user?.name?.slice(0, 1).toUpperCase() || 'U'

  function handleLogout() {
    logout()
    void navigate('/login', { replace: true })
  }

  const accountContent = (
    <div className="account-dropdown">
      <div className="account-summary">
        <Avatar className="account-avatar" size={40}>
          {avatarLabel}
        </Avatar>
        <div>
          <strong>{user?.name}</strong>
          <span>{roles.join(', ')}</span>
        </div>
      </div>

      <label className="account-field">
        <span>{t('common.language')}</span>
        <Select
          aria-label={t('common.language')}
          className="account-select"
          onChange={(value) => setLocale(value)}
          options={SUPPORT_LOCALES.map((item) => ({ label: item, value: item }))}
          value={locale}
        />
      </label>

      <div className="account-field account-field--stacked">
        <span>{t('common.theme')}</span>
        <Segmented
          block
          onChange={(value) => setTheme(value)}
          options={THEMES.map((item) => ({ label: t(`common.${item}`), value: item }))}
          value={theme}
        />
      </div>

      <Button block icon={<LogoutOutlined />} onClick={handleLogout}>
        {t('auth.logout')}
      </Button>
    </div>
  )

  return (
    <Layout className="app-shell">
      <Layout.Sider className="app-sidebar" width={248}>
        <div className="brand">
          <AppLogo />
          <div>
            <strong>{t('common.appName')}</strong>
            <span>React Starter</span>
          </div>
        </div>

        <Menu
          className="side-menu"
          items={menuItems}
          mode="inline"
          onClick={(item) => {
            void navigate(item.key)
          }}
          selectedKeys={[location.pathname]}
        />
      </Layout.Sider>

      <Layout>
        <Layout.Header className="app-header">
          <div className="page-title">{t(activeRoute?.meta.titleKey || 'common.dashboard')}</div>
          <div className="toolbar">
            <Popover content={accountContent} placement="bottomRight" trigger="click">
              <button className="account-trigger" type="button" aria-label={t('common.account')}>
                <Avatar className="account-avatar" size={34}>
                  {avatarLabel}
                </Avatar>
                {user?.name ? <span className="user-name">{user.name}</span> : null}
                <DownOutlined className="account-caret" />
              </button>
            </Popover>
          </div>
        </Layout.Header>

        <Layout.Content className="app-main">
          <div className="page-meta">
            <Breadcrumb items={breadcrumbItems} />
            <h1>{t(pageTitleKey)}</h1>
          </div>
          <Outlet />
        </Layout.Content>
      </Layout>
    </Layout>
  )
}
