import { ReloadOutlined } from '@ant-design/icons'
import { Button, Skeleton } from 'antd'
import {
  Component,
  Suspense,
  createElement,
  lazy,
  useMemo,
  useState,
  type ComponentType,
  type ErrorInfo,
  type ReactNode,
} from 'react'

interface ChartBoundaryProps {
  children: ReactNode
  label: string
  onRetry: () => void
}

interface ChartBoundaryState {
  failed: boolean
}

class ChartBoundary extends Component<ChartBoundaryProps, ChartBoundaryState> {
  state: ChartBoundaryState = { failed: false }

  static getDerivedStateFromError(): ChartBoundaryState {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`图表模块加载失败：${this.props.label}`, error, info)
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="chart-error" role="alert">
          <strong>{this.props.label}加载失败</strong>
          <span>请检查网络后重新加载图表</span>
          <Button size="small" icon={<ReloadOutlined />} onClick={this.props.onRetry}>
            重新加载
          </Button>
        </div>
      )
    }

    return this.props.children
  }
}

export type ChartLoader<Props extends object> = () => Promise<{
  default: ComponentType<Props>
}>

interface LazyChartProps<Props extends object> {
  chartProps: Props
  label: string
  loader: ChartLoader<Props>
}

function LazyChart<Props extends object>({ chartProps, label, loader }: LazyChartProps<Props>) {
  const [revision, setRevision] = useState(0)
  const LazyComponent = useMemo(() => {
    void revision
    return lazy(loader)
  }, [loader, revision])

  const retry = () => setRevision((current) => current + 1)

  return (
    <ChartBoundary key={revision} label={label} onRetry={retry}>
      <Suspense
        fallback={(
          <div className="chart-loading" role="status" aria-label={`${label}正在加载`}>
            <Skeleton active paragraph={{ rows: 5 }} title={false} />
          </div>
        )}
      >
        {createElement(LazyComponent, chartProps)}
      </Suspense>
    </ChartBoundary>
  )
}

export default LazyChart
