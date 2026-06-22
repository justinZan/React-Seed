import { Suspense, lazy, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'

import { PageLoading } from '@/components/states/PageLoading'
import { APP_NAME } from '@/constants/app'
import { LOGIN_PATH, ROUTE_NAMES } from '@/constants/route'
import i18n from '@/locales'
import { BaseLayout } from '@/layouts/BaseLayout'
import { moduleRoutes } from '@/modules'
import { useAuthStore } from '@/stores/auth'
import type { AppRoute } from '@/types/router'

import { ProtectedRoute } from './ProtectedRoute'

const LoginView = lazy(() => import('@/views/LoginView'))
const ForbiddenView = lazy(() => import('@/views/ForbiddenView'))
const NotFoundView = lazy(() => import('@/views/NotFoundView'))

const forbiddenRoute: AppRoute = {
  component: ForbiddenView,
  meta: { hideInMenu: true, requiresAuth: true, titleKey: 'common.forbidden' },
  name: ROUTE_NAMES.forbidden,
  path: '/403'
}

const notFoundRoute: AppRoute = {
  component: NotFoundView,
  meta: { hideInMenu: true, titleKey: 'common.notFound' },
  name: ROUTE_NAMES.notFound,
  path: '*'
}

const allRoutes = [...moduleRoutes, forbiddenRoute, notFoundRoute]

function useDocumentTitle() {
  const location = useLocation()

  useEffect(() => {
    const route = allRoutes.find((item) => item.path === location.pathname) ?? moduleRoutes[0]
    const titleKey = route?.meta.titleKey
    const title = titleKey ? i18n.t(titleKey) : APP_NAME
    document.title = title === APP_NAME ? APP_NAME : `${title} - ${APP_NAME}`
  }, [location.pathname])
}

function PublicLoginRoute() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

  if (isAuthenticated()) {
    return <Navigate to="/" replace />
  }

  return <LoginView />
}

export function AppRoutes() {
  useDocumentTitle()

  return (
    <Suspense fallback={<PageLoading />}>
      <Routes>
        <Route path={LOGIN_PATH} element={<PublicLoginRoute />} />
        <Route element={<BaseLayout />}>
          {moduleRoutes.map((route) => {
            const Component = route.component

            return (
              <Route
                key={route.name}
                path={route.path}
                element={
                  <ProtectedRoute meta={route.meta}>
                    <Component />
                  </ProtectedRoute>
                }
              />
            )
          })}
          <Route
            path={forbiddenRoute.path}
            element={
              <ProtectedRoute meta={forbiddenRoute.meta}>
                <ForbiddenView />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route path={notFoundRoute.path} element={<NotFoundView />} />
      </Routes>
    </Suspense>
  )
}
