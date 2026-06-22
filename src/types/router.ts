import type { ComponentType, LazyExoticComponent } from 'react'

import type { PermissionCode, UserRole } from '@/types/auth'

export interface AppRouteMeta {
  hideInMenu?: boolean
  icon?: 'Lock' | 'Monitor' | 'Setting' | 'Warning'
  permissions?: PermissionCode[]
  public?: boolean
  requiresAuth?: boolean
  roles?: UserRole[]
  titleKey?: string
}

export interface AppRoute {
  component: LazyExoticComponent<ComponentType>
  meta: AppRouteMeta
  name: string
  path: string
}
