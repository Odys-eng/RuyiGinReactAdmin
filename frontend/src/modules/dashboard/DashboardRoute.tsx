import { lazy, Suspense } from 'react'
import RouteLoading from '../../components/RouteLoading'

const DashboardPage = lazy(() => import('./pages/DashboardPage'))

export function DashboardRoute() {
  return (
    <Suspense fallback={<RouteLoading />}>
      <DashboardPage />
    </Suspense>
  )
}
