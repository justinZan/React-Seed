import { lazy } from 'react'

import { PERMISSIONS } from '@/constants/permission'
import { ROUTE_NAMES } from '@/constants/route'
import type { AppRoute } from '@/types/router'

export const dashboardRoute: AppRoute = {
  component: lazy(() => import('./views/DashboardView')),
  meta: {
    icon: 'Monitor',
    permissions: [PERMISSIONS.dashboardView],
    requiresAuth: true,
    titleKey: 'common.dashboard'
  },
  name: ROUTE_NAMES.dashboard,
  path: '/'
}
