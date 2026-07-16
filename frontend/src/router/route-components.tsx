import { lazy } from 'react'

export const DashboardPage = lazy(() =>
  import('@modules/dashboard').then(({ DashboardPage: Page }) => ({ default: Page })),
)
export const ModulePlaceholderPage = lazy(() => import('../pages/module/ModulePlaceholderPage'))
export const NotFoundPage = lazy(() => import('../pages/system/NotFoundPage'))
