import { lazy } from 'react'

import { PERMISSIONS } from '@/constants/permission'
import { ROUTE_NAMES } from '@/constants/route'
import type { AppRoute } from '@/types/router'

export const settingsRoute: AppRoute = {
  component: lazy(() => import('./views/SettingsView')),
  meta: {
    icon: 'Setting',
    permissions: [PERMISSIONS.settingsView],
    requiresAuth: true,
    roles: ['admin'],
    titleKey: 'common.settings'
  },
  name: ROUTE_NAMES.settings,
  path: '/settings'
}
