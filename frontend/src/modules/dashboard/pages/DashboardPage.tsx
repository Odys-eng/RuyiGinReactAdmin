import { ReloadOutlined } from '@ant-design/icons'
import { Button, Result, Skeleton } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import LazyChart from '../../../components/LazyChart'
import SectionPanel from '../../../components/SectionPanel'
import { getDashboardOverview } from '../api/dashboard.api'
import ActivityList from '../components/ActivityList'
import MetricCard from '../components/MetricCard'
import TodoList from '../components/TodoList'
import type { DashboardOverview } from '../model/dashboard.types'
import '../styles/dashboard-page.css'
import '../styles/dashboard-metrics.css'
import '../styles/dashboard-lists.css'
import '../styles/dashboard-states.css'

const loadTrendChart = () => import('../components/TrendChart')
const loadDistributionChart = () => import('../components/DistributionChart')

function DashboardSkeleton() {
  return (
    <div aria-label="正在加载首页数据">
      <div className="metric-grid">
        {[0, 1, 2, 3].map((item) => (
          <div className="metric-card skeleton-card" key={item}>
            <Skeleton active paragraph={{ rows: 2 }} title={{ width: '38%' }} />
          </div>
        ))}
      </div>
      <div className="chart-grid">
        <div className="section-panel skeleton-panel"><Skeleton active paragraph={{ rows: 7 }} /></div>
        <div className="section-panel skeleton-panel"><Skeleton active paragraph={{ rows: 7 }} /></div>
      </div>
    </div>
  )
}

function DashboardPage() {
  const [data, setData] = useState<DashboardOverview | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [requestKey, setRequestKey] = useState(0)

  const refresh = useCallback(() => setRequestKey((key) => key + 1), [])

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    getDashboardOverview(controller.signal)
      .then(setData)
      .catch((reason: unknown) => {
        if (reason instanceof DOMException && reason.name === 'AbortError') return
        setError(reason instanceof Error ? reason.message : '数据加载失败，请稍后重试')
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [requestKey])

  const dateText = new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  }).format(new Date())

  return (
    <div className="dashboard-page">
      <section className="dashboard-intro">
        <div>
          <span className="intro-eyebrow">经营总览</span>
          <h1>下午好，王管理员</h1>
          <p>{dateText} · 今日各项服务运行平稳</p>
        </div>
        <Button icon={<ReloadOutlined />} onClick={refresh} loading={loading}>
          刷新数据
        </Button>
      </section>

      {loading && !data ? (
        <DashboardSkeleton />
      ) : error ? (
        <div className="state-panel">
          <Result
            status="error"
            title="首页数据加载失败"
            subTitle={error}
            extra={<Button type="primary" onClick={refresh}>重新加载</Button>}
          />
        </div>
      ) : data ? (
        <>
          <section className="metric-grid" aria-label="核心经营指标">
            {data.metrics.map((metric) => <MetricCard metric={metric} key={metric.id} />)}
          </section>

          <div className="chart-grid">
            <SectionPanel title="经营趋势" subtitle="访问量与订单数变化" extra={<span className="panel-period">近 7 日</span>}>
              <LazyChart
                chartProps={{ data: data.trend }}
                label="经营趋势图"
                loader={loadTrendChart}
              />
            </SectionPanel>
            <SectionPanel title="业务分布" subtitle="各业务板块贡献占比" extra={<span className="panel-period">本月</span>}>
              <LazyChart
                chartProps={{ data: data.distribution }}
                label="业务分布图"
                loader={loadDistributionChart}
              />
            </SectionPanel>
          </div>

          <div className="list-grid">
            <SectionPanel title="待办事项" subtitle="优先处理即将到期的任务" extra={<span className="count-mark">{data.todos.length}</span>}>
              <TodoList items={data.todos} />
            </SectionPanel>
            <SectionPanel title="近期动态" subtitle="团队与系统最新操作">
              <ActivityList items={data.activities} />
            </SectionPanel>
          </div>

          <footer className="dashboard-footer">
            数据更新时间：{data.updatedAt} <span>·</span> 数据由 Mock API 提供
          </footer>
        </>
      ) : null}
    </div>
  )
}

export default DashboardPage
