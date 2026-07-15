import { lazy } from 'react'

export const DashboardPage = lazy(() => import('../pages/dashboard/DashboardPage'))
export const ModulePlaceholderPage = lazy(() => import('../pages/module/ModulePlaceholderPage'))
export const NotFoundPage = lazy(() => import('../pages/system/NotFoundPage'))
