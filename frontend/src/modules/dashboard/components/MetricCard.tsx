import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  EyeOutlined,
  PayCircleOutlined,
  ShoppingCartOutlined,
  WarningOutlined,
} from '@ant-design/icons'
import type { ReactNode } from 'react'
import type { DashboardMetric } from '../model/dashboard.types'

const metricIcons: Record<string, ReactNode> = {
  visits: <EyeOutlined />,
  orders: <ShoppingCartOutlined />,
  revenue: <PayCircleOutlined />,
  alerts: <WarningOutlined />,
}

function MetricCard({ metric }: { metric: DashboardMetric }) {
  const isUp = metric.trend >= 0

  return (
    <article className={`metric-card metric-${metric.tone}`}>
      <div className="metric-head">
        <span className="metric-label">{metric.label}</span>
        <span className="metric-icon" aria-hidden="true">
          {metricIcons[metric.id]}
        </span>
      </div>
      <div className="metric-value-row">
        <strong className="metric-value">
          {metric.value.toLocaleString('zh-CN')}
          {metric.suffix && <small>{metric.suffix}</small>}
        </strong>
      </div>
      <div className="metric-foot">
        <span className={isUp ? 'trend-up' : 'trend-down'}>
          {isUp ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
          {Math.abs(metric.trend)}%
        </span>
        <span>{metric.trendLabel}</span>
      </div>
    </article>
  )
}

export default MetricCard
