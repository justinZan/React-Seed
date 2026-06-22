import { STORAGE_KEYS } from '@/constants/app'
import { PERMISSIONS } from '@/constants/permission'
import { ROUTE_NAMES } from '@/constants/route'
import type { AppUser, AuthSession, AuthTokens, LoginCredentials } from '@/types/auth'

async function waitForMockApi() {
  await Promise.resolve()
}

const DEMO_USER: AppUser = {
  id: '1',
  menus: [
    {
      icon: 'Monitor',
      order: 10,
      routeName: ROUTE_NAMES.dashboard,
      titleKey: 'common.dashboard'
    },
    {
      icon: 'Setting',
      order: 20,
      routeName: ROUTE_NAMES.settings,
      titleKey: 'common.settings'
    }
  ],
  name: 'Demo Admin',
  permissions: [PERMISSIONS.dashboardView, PERMISSIONS.settingsView, PERMISSIONS.settingsUpdate],
  roles: ['admin']
}

function createTokens(prefix: string): AuthTokens {
  const timestamp = Date.now()

  return {
    accessToken: `${prefix}-access-token-${timestamp}`,
    refreshToken: `${prefix}-refresh-token-${timestamp}`
  }
}

export async function login(credentials: LoginCredentials): Promise<AuthSession> {
  await waitForMockApi()

  if (!credentials.username || !credentials.password) {
    throw new Error('Username and password are required')
  }

  return {
    tokens: createTokens(credentials.username),
    user: DEMO_USER
  }
}

export async function getCurrentUser(): Promise<AppUser> {
  await waitForMockApi()

  const accessToken = localStorage.getItem(STORAGE_KEYS.accessToken)

  if (!accessToken) {
    throw new Error('Missing access token')
  }

  return DEMO_USER
}

export async function refreshAccessToken(refreshToken: string | null): Promise<AuthTokens> {
  await waitForMockApi()

  if (!refreshToken) {
    throw new Error('Missing refresh token')
  }

  return createTokens('refreshed')
}
