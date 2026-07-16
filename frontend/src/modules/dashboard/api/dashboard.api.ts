import { request } from '../../../services/http'
import type { DashboardOverview } from '../model/dashboard.types'

export function getDashboardOverview(signal?: AbortSignal) {
  return request<DashboardOverview>('/api/dashboard/overview', { signal })
}
