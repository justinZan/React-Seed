import type { ReactNode } from 'react'

import { useAuthStore } from '@/stores/auth'
import type { PermissionCode, UserRole } from '@/types/auth'

interface PermissionGuardProps {
  children: ReactNode
  fallback?: ReactNode
  permission?: PermissionCode
  permissions?: PermissionCode[]
  roles?: UserRole[]
}

export function PermissionGuard({
  children,
  fallback = null,
  permission,
  permissions,
  roles
}: PermissionGuardProps) {
  const hasAnyPermission = useAuthStore((state) => state.hasAnyPermission)
  const hasAnyRole = useAuthStore((state) => state.hasAnyRole)
  const permissionList = permission ? [permission, ...(permissions || [])] : permissions

  if (!hasAnyRole(roles) || !hasAnyPermission(permissionList)) {
    return fallback
  }

  return children
}
