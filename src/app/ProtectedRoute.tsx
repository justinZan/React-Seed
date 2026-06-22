import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

import { PageLoading } from '@/components/states/PageLoading'
import { useAuthStore } from '@/stores/auth'
import type { AppRouteMeta } from '@/types/router'

interface ProtectedRouteProps {
  children: ReactNode
  meta: AppRouteMeta
}

export function ProtectedRoute({ children, meta }: ProtectedRouteProps) {
  const location = useLocation()
  const ensureSession = useAuthStore((state) => state.ensureSession)
  const hasAnyPermission = useAuthStore((state) => state.hasAnyPermission)
  const hasAnyRole = useAuthStore((state) => state.hasAnyRole)
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const logout = useAuthStore((state) => state.logout)
  const user = useAuthStore((state) => state.user)
  const [isChecking, setIsChecking] = useState(meta.requiresAuth && isAuthenticated() && !user)

  useEffect(() => {
    let isMounted = true

    async function checkSession() {
      if (!meta.requiresAuth || !isAuthenticated() || user) {
        setIsChecking(false)
        return
      }

      try {
        await ensureSession()
      } catch {
        logout()
      } finally {
        if (isMounted) {
          setIsChecking(false)
        }
      }
    }

    void checkSession()

    return () => {
      isMounted = false
    }
  }, [ensureSession, isAuthenticated, logout, meta.requiresAuth, user])

  if (meta.requiresAuth && !isAuthenticated()) {
    const redirect = `${location.pathname}${location.search}`

    return <Navigate to={`/login?redirect=${encodeURIComponent(redirect)}`} replace />
  }

  if (isChecking) {
    return <PageLoading />
  }

  if (!hasAnyRole(meta.roles) || !hasAnyPermission(meta.permissions)) {
    return <Navigate to="/403" replace />
  }

  return children
}
