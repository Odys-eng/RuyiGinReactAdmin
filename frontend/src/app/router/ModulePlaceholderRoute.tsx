import { lazy, Suspense } from 'react'
import RouteLoading from '../../components/RouteLoading'

const ModulePlaceholderPage = lazy(() => import('../../pages/module/ModulePlaceholderPage'))

export function ModulePlaceholderRoute() {
  return (
    <Suspense fallback={<RouteLoading />}>
      <ModulePlaceholderPage />
    </Suspense>
  )
}
