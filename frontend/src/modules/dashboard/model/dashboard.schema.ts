import { z } from 'zod'

const metricSchema = z.object({
  id: z.string(),
  label: z.string(),
  value: z.number(),
  suffix: z.string().optional(),
  trend: z.number(),
  trendLabel: z.string(),
  tone: z.enum(['blue', 'cyan', 'green', 'red']),
})

const trendPointSchema = z.object({
  date: z.string(),
  visits: z.number(),
  orders: z.number(),
})

const distributionItemSchema = z.object({
  name: z.string(),
  value: z.number(),
})

const todoItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.string(),
  due: z.string(),
  priority: z.enum(['high', 'medium', 'low']),
  completed: z.boolean(),
})

const activityItemSchema = z.object({
  id: z.string(),
  actor: z.string(),
  action: z.string(),
  target: z.string(),
  time: z.string(),
  type: z.enum(['create', 'approve', 'update', 'alert']),
})

export const dashboardOverviewDtoSchema = z.object({
  updatedAt: z.string(),
  metrics: z.array(metricSchema),
  trend: z.array(trendPointSchema),
  distribution: z.array(distributionItemSchema),
  todos: z.array(todoItemSchema),
  activities: z.array(activityItemSchema),
})

export type DashboardOverviewDto = z.infer<typeof dashboardOverviewDtoSchema>
