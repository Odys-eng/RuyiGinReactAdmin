import type { DashboardOverview } from './dashboard.types'
import type { DashboardOverviewDto } from './dashboard.schema'

export function mapDashboardOverview(dto: DashboardOverviewDto): DashboardOverview {
  return {
    updatedAt: dto.updatedAt,
    metrics: dto.metrics.map((metric) => ({ ...metric })),
    trend: dto.trend.map((point) => ({ ...point })),
    distribution: dto.distribution.map((item) => ({ ...item })),
    todos: dto.todos.map((item) => ({ ...item })),
    activities: dto.activities.map((item) => ({ ...item })),
  }
}
