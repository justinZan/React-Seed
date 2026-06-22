export type UserRole = 'admin' | 'user'

export type PermissionCode = 'dashboard:view' | 'settings:view' | 'settings:update'

export interface AppMenu {
  icon?: 'Lock' | 'Monitor' | 'Setting' | 'Warning'
  order: number
  routeName: string
  titleKey: string
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

export interface LoginCredentials {
  username: string
  password: string
}

export interface AppUser {
  id: string
  menus: AppMenu[]
  name: string
  permissions: PermissionCode[]
  roles: UserRole[]
}

export interface AuthSession {
  tokens: AuthTokens
  user: AppUser
}
