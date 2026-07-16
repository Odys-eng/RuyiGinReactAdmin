import { createElement } from 'react'
import type { AdminModule, AppRouteHandle } from '@shared/config'
import { DashboardRoute } from './DashboardRoute'

export const dashboardModule: AdminModule = {
  id: 'dashboard',
  order: 10,
  navigation: {
    id: 'dashboard',
    path: '/dashboard',
    label: '首页',
    title: '经营总览',
    breadcrumb: '首页',
    icon: 'dashboard',
    permission: 'dashboard:view',
  },
  routes: [
    {
      id: 'dashboard',
      path: 'dashboard',
      handle: {
        navigationId: 'dashboard',
        title: '经营总览',
        breadcrumb: '首页',
        icon: 'dashboard',
        permission: 'dashboard:view',
      } satisfies AppRouteHandle,
      element: createElement(DashboardRoute),
    },
  ],
  ...(import.meta.env.DEV ? {
    mockLoader: async () => {
      const { dashboardHandlers } = await import('./mocks/handlers')
      return dashboardHandlers
    },
  } : {}),
}
