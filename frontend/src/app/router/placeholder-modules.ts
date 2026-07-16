import { createElement } from 'react'
import type {
  AdminModule,
  AdminNavigationItem,
  AppRouteHandle,
} from '@shared/config'
import { ModulePlaceholderRoute } from './ModulePlaceholderRoute'

const placeholderItems: AdminNavigationItem[] = [
  {
    id: 'data-center',
    path: '/data-center',
    label: '数据中心',
    title: '数据中心',
    breadcrumb: '数据中心',
    icon: 'database',
    permission: 'data-center:view',
    module: {
      emptyTitle: '暂无数据源',
      emptyDescription: '数据源接入后将在此展示分析视图',
    },
  },
  {
    id: 'business',
    path: '/business',
    label: '业务管理',
    title: '业务管理',
    breadcrumb: '业务管理',
    icon: 'appstore',
    permission: 'business:view',
    module: {
      emptyTitle: '暂无业务记录',
      emptyDescription: '业务数据接入后将在此统一管理',
    },
  },
  {
    id: 'users',
    path: '/users',
    label: '用户管理',
    title: '用户管理',
    breadcrumb: '用户管理',
    icon: 'team',
    permission: 'user:view',
    module: {
      emptyTitle: '暂无用户数据',
      emptyDescription: '用户与组织数据接入后将在此呈现',
    },
  },
  {
    id: 'settings',
    path: '/settings',
    label: '系统设置',
    title: '系统设置',
    breadcrumb: '系统设置',
    icon: 'setting',
    permission: 'settings:view',
    module: {
      emptyTitle: '暂无可配置项',
      emptyDescription: '系统能力启用后将在此提供配置入口',
    },
  },
]

export const placeholderModules: AdminModule[] = placeholderItems.map((item, index) => ({
  id: item.id,
  order: 20 + index * 10,
  navigation: item,
  routes: [
    {
      id: item.id,
      path: item.path.slice(1),
      handle: {
        navigationId: item.id,
        title: item.title,
        breadcrumb: item.breadcrumb,
        icon: item.icon,
        module: item.module,
        permission: item.permission,
      } satisfies AppRouteHandle,
      element: createElement(ModulePlaceholderRoute),
    },
  ],
}))
