import { queryOptions, useQuery } from '@tanstack/react-query'
import { getDashboardOverview } from '../api/dashboard.api'
import { dashboardKeys } from './dashboard.keys'

export const dashboardOverviewQueryOptions = () => queryOptions({
  queryKey: dashboardKeys.overview(),
  queryFn: ({ signal }) => getDashboardOverview(signal),
})

export function useDashboardOverviewQuery() {
  return useQuery(dashboardOverviewQueryOptions())
}
