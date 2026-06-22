export const ROUTE_NAMES = {
  dashboard: 'dashboard',
  forbidden: 'forbidden',
  login: 'login',
  notFound: 'not-found',
  settings: 'settings'
} as const

export const LOGIN_PATH = '/login'
export const DEFAULT_AUTHENTICATED_ROUTE = ROUTE_NAMES.dashboard
