import { lazy, Suspense } from 'react'
import RouteLoading from '../../components/RouteLoading'

const NotFoundPage = lazy(() => import('../../pages/system/NotFoundPage'))

export function NotFoundRoute() {
  return (
    <Suspense fallback={<RouteLoading />}>
      <NotFoundPage />
    </Suspense>
  )
}
