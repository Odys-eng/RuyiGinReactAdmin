import type { RequestHandler } from 'msw'
import type { RouteObject } from 'react-router-dom'
import type { PermissionCode } from '../auth/auth.types'

export type NavigationIconKey = 'appstore' | 'dashboard' | 'database' | 'setting' | 'team'

export interface ModuleEmptyState {
  emptyDescription: string
  emptyTitle: string
}

export interface AdminNavigationItem {
  breadcrumb: string
  icon: NavigationIconKey
  id: string
  label: string
  module?: ModuleEmptyState
  path: string
  permission?: PermissionCode
  title: string
}

export interface AppRouteHandle {
  breadcrumb: string
  icon?: NavigationIconKey
  module?: ModuleEmptyState
  navigationId?: string
  permission?: PermissionCode
  title: string
}

export interface AdminModule {
  id: string
  mockLoader?: () => Promise<readonly RequestHandler[]>
  navigation?: AdminNavigationItem
  order: number
  routes: RouteObject[]
}
