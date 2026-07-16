import type { ReactNode } from 'react'
import type { AdminNavigationItem } from '@shared/config'

export interface AdminBrand {
  englishName: string
  homePath: string
  name: string
  shortName: string
}

export interface AdminSidebarStatus {
  detail: string
  title: string
}

export interface AdminLayoutProps {
  brand: AdminBrand
  headerActions?: ReactNode
  navigationItems: readonly AdminNavigationItem[]
  sidebarFooter?: ReactNode
  sidebarStatus: AdminSidebarStatus
}
