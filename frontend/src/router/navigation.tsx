import {
  AppstoreOutlined,
  DashboardOutlined,
  DatabaseOutlined,
  SettingOutlined,
  TeamOutlined,
} from '@ant-design/icons'
import type { ReactNode } from 'react'

export interface ModuleMeta {
  emptyDescription: string
  emptyTitle: string
}

export interface NavigationItem {
  breadcrumb: string
  icon: ReactNode
  id: string
  label: string
  module?: ModuleMeta
  path: string
  title: string
}

export interface AppRouteHandle {
  breadcrumb: string
  module?: ModuleMeta
  navigationId: string
  title: string
}

export const navigationItems: NavigationItem[] = [
  {
    id: 'dashboard',
    path: '/dashboard',
    label: '首页',
    title: '经营总览',
    breadcrumb: '首页',
    icon: <DashboardOutlined />,
  },
  {
    id: 'data-center',
    path: '/data-center',
    label: '数据中心',
    title: '数据中心',
    breadcrumb: '数据中心',
    icon: <DatabaseOutlined />,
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
    icon: <AppstoreOutlined />,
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
    icon: <TeamOutlined />,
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
    icon: <SettingOutlined />,
    module: {
      emptyTitle: '暂无可配置项',
      emptyDescription: '系统能力启用后将在此提供配置入口',
    },
  },
]
