import { lazy, Suspense } from 'react'
import RouteLoading from '../../components/RouteLoading'

const UsersPage = lazy(() => import('./pages/UsersPage'))

export function UsersRoute() {
  return <Suspense fallback={<RouteLoading />}><UsersPage /></Suspense>
}
