export type MetricTone = 'blue' | 'cyan' | 'green' | 'red'

export interface DashboardMetric {
  id: string
  label: string
  value: number
  suffix?: string
  trend: number
  trendLabel: string
  tone: MetricTone
}

export interface TrendPoint {
  date: string
  visits: number
  orders: number
}

export interface DistributionItem {
  name: string
  value: number
}

export interface TodoItem {
  id: string
  title: string
  category: string
  due: string
  priority: 'high' | 'medium' | 'low'
  completed: boolean
}

export interface ActivityItem {
  id: string
  actor: string
  action: string
  target: string
  time: string
  type: 'create' | 'approve' | 'update' | 'alert'
}

export interface DashboardOverview {
  updatedAt: string
  metrics: DashboardMetric[]
  trend: TrendPoint[]
  distribution: DistributionItem[]
  todos: TodoItem[]
  activities: ActivityItem[]
}
