import { request } from '@shared/api'
import { mapDashboardOverview } from '../model/dashboard.mapper'
import { dashboardOverviewDtoSchema } from '../model/dashboard.schema'

export function getDashboardOverview(signal?: AbortSignal) {
  return request('/dashboard/overview', {
    schema: dashboardOverviewDtoSchema,
    signal,
  }).then(mapDashboardOverview)
}
