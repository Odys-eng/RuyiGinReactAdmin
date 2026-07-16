import { createElement } from 'react'
import type { AdminModule, AppRouteHandle } from '@shared/config'
import { UsersRoute } from './UsersRoute'

export const usersModule: AdminModule = {
  id: 'users',
  order: 40,
  navigation: {
    id: 'users',
    path: '/users',
    label: '用户管理',
    title: '用户管理',
    breadcrumb: '用户管理',
    icon: 'team',
    permission: 'user:view',
  },
  routes: [{
    id: 'users',
    path: 'users',
    handle: {
      navigationId: 'users',
      title: '用户管理',
      breadcrumb: '用户管理',
      icon: 'team',
      permission: 'user:view',
    } satisfies AppRouteHandle,
    element: createElement(UsersRoute),
  }],
  ...(import.meta.env.DEV ? {
    mockLoader: async () => {
      const { usersHandlers } = await import('./mocks/handlers')
      return usersHandlers
    },
  } : {}),
}
