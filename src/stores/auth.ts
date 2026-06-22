import { create } from 'zustand'

import { STORAGE_KEYS } from '@/constants/app'
import { getCurrentUser, login as loginWithCredentials, refreshAccessToken } from '@/services/auth'
import type {
  AppMenu,
  AppUser,
  AuthSession,
  AuthTokens,
  LoginCredentials,
  PermissionCode,
  UserRole
} from '@/types/auth'

interface AuthState {
  accessToken: string | null
  ensureSession: () => Promise<AppUser>
  hasAnyPermission: (permissions?: PermissionCode[]) => boolean
  hasAnyRole: (roles?: UserRole[]) => boolean
  hasPermission: (permission: PermissionCode) => boolean
  isAuthenticated: () => boolean
  login: (credentials: LoginCredentials) => Promise<AuthSession>
  logout: () => void
  menus: AppMenu[]
  permissions: PermissionCode[]
  refreshSession: () => Promise<string>
  refreshToken: string | null
  roles: UserRole[]
  setTokens: (tokens: AuthTokens) => void
  setUser: (user: AppUser) => void
  user: AppUser | null
}

function getStoredToken(key: keyof typeof STORAGE_KEYS) {
  return localStorage.getItem(STORAGE_KEYS[key])
}

export const useAuthStore = create<AuthState>((set, get) => ({
  accessToken: getStoredToken('accessToken'),
  ensureSession: async () => {
    if (!get().accessToken) {
      throw new Error('Missing access token')
    }

    const currentUser = get().user

    if (currentUser) {
      return currentUser
    }

    const user = await getCurrentUser()
    get().setUser(user)

    return user
  },
  hasAnyPermission: (permissions?: PermissionCode[]) => {
    if (!permissions?.length) {
      return true
    }

    return permissions.some((permission) => get().permissions.includes(permission))
  },
  hasAnyRole: (roles?: UserRole[]) => {
    if (!roles?.length) {
      return true
    }

    return roles.some((role) => get().roles.includes(role))
  },
  hasPermission: (permission: PermissionCode) => get().permissions.includes(permission),
  isAuthenticated: () => Boolean(get().accessToken),
  login: async (credentials: LoginCredentials) => {
    const session = await loginWithCredentials(credentials)

    get().setTokens(session.tokens)
    get().setUser(session.user)

    return session
  },
  logout: () => {
    set({
      accessToken: null,
      menus: [],
      permissions: [],
      refreshToken: null,
      roles: [],
      user: null
    })
    localStorage.removeItem(STORAGE_KEYS.accessToken)
    localStorage.removeItem(STORAGE_KEYS.refreshToken)
  },
  menus: [],
  permissions: [],
  refreshSession: async () => {
    const tokens = await refreshAccessToken(get().refreshToken)

    get().setTokens(tokens)

    return tokens.accessToken
  },
  refreshToken: getStoredToken('refreshToken'),
  roles: [],
  setTokens: (tokens: AuthTokens) => {
    set({
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken
    })
    localStorage.setItem(STORAGE_KEYS.accessToken, tokens.accessToken)
    localStorage.setItem(STORAGE_KEYS.refreshToken, tokens.refreshToken)
  },
  setUser: (user: AppUser) => {
    set({
      menus: [...user.menus].sort((current, next) => current.order - next.order),
      permissions: user.permissions,
      roles: user.roles,
      user
    })
  },
  user: null
}))
