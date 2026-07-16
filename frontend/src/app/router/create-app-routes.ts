import { createElement } from 'react'
import { Navigate, type RouteObject } from 'react-router-dom'
import AdminLayout from '@layouts/AdminLayout'
import type { AdminModule, AppRouteHandle } from '@shared/config'
import RouteErrorPage from '../../pages/system/RouteErrorPage'
import { createNavigationItems } from './module-registry'
import { NotFoundRoute } from './NotFoundRoute'
import { PermissionRoute } from './PermissionRoute'

function protectRoute(route: RouteObject): RouteObject {
  const handle = route.handle as AppRouteHandle | undefined
  const element = handle?.permission && route.element
    ? createElement(PermissionRoute, { permission: handle.permission }, route.element)
    : route.element

  return {
    ...route,
    element,
    ...(route.children ? { children: route.children.map(protectRoute) } : {}),
  } as RouteObject
}

export function createAppRoutes(modules: readonly AdminModule[]): RouteObject[] {
  const navigationItems = createNavigationItems(modules)
  const moduleRoutes = [...modules]
    .sort((left, right) => left.order - right.order)
    .flatMap((module) => module.routes.map(protectRoute))

  return [
    {
      id: 'root',
      path: '/',
      element: createElement(AdminLayout, { navigationItems }),
      errorElement: createElement(RouteErrorPage),
      children: [
        { index: true, element: createElement(Navigate, { to: '/dashboard', replace: true }) },
        ...moduleRoutes,
        {
          id: 'not-found',
          path: '*',
          handle: { title: '页面不存在', breadcrumb: '页面不存在' } satisfies AppRouteHandle,
          element: createElement(NotFoundRoute),
        },
      ],
    },
  ]
}
