import { useAuthStore } from '@/stores/auth'
import type { PermissionCode } from '@/types/auth'

export function usePermission() {
  const hasPermission = useAuthStore((state) => state.hasPermission)
  const hasAnyPermission = useAuthStore((state) => state.hasAnyPermission)

  return {
    hasAnyPermission: (permissions: PermissionCode[]) => hasAnyPermission(permissions),
    hasPermission: (permission: PermissionCode) => hasPermission(permission)
  }
}
