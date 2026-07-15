import { Skeleton } from 'antd'

function RouteLoading() {
  return (
    <div className="route-loading" role="status" aria-label="页面正在加载">
      <Skeleton active paragraph={{ rows: 8 }} />
    </div>
  )
}

export default RouteLoading
