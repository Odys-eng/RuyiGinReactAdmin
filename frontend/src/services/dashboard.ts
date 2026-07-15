import type { DashboardOverview } from '../types/dashboard'
import { request } from './http'

export function getDashboardOverview(signal?: AbortSignal) {
  return request<DashboardOverview>('/api/dashboard/overview', { signal })
}
