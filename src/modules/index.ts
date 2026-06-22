import { dashboardRoute } from '@/modules/dashboard/route'
import { settingsRoute } from '@/modules/settings/route'

export const moduleRoutes = [dashboardRoute, settingsRoute]

export const moduleRouteMap = new Map(moduleRoutes.map((route) => [route.name, route]))
