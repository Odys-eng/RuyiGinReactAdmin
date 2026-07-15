import { Suspense } from 'react'
import { Navigate, type RouteObject } from 'react-router-dom'
import RouteLoading from '../components/RouteLoading'
import AdminLayout from '../layouts/AdminLayout'
import RouteErrorPage from '../pages/system/RouteErrorPage'
import { navigationItems, type AppRouteHandle } from './navigation'
import { DashboardPage, ModulePlaceholderPage, NotFoundPage } from './route-components'

const childRoutes: RouteObject[] = navigationItems.map((item) => ({
  id: item.id,
  path: item.path.slice(1),
  handle: {
    navigationId: item.id,
    title: item.title,
    breadcrumb: item.breadcrumb,
    module: item.module,
  } satisfies AppRouteHandle,
  element: (
    <Suspense fallback={<RouteLoading />}>
      {item.id === 'dashboard' ? <DashboardPage /> : <ModulePlaceholderPage />}
    </Suspense>
  ),
}))

export const appRoutes: RouteObject[] = [
  {
    id: 'root',
    path: '/',
    Component: AdminLayout,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      ...childRoutes,
      {
        id: 'not-found',
        path: '*',
        handle: { title: '页面不存在', breadcrumb: '页面不存在' },
        element: (
          <Suspense fallback={<RouteLoading />}>
            <NotFoundPage />
          </Suspense>
        ),
      },
    ],
  },
]
