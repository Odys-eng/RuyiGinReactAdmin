import { Button, Result, Space } from 'antd'
import { isRouteErrorResponse, useNavigate, useRouteError } from 'react-router-dom'

function RouteErrorPage() {
  const error = useRouteError()
  const navigate = useNavigate()
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : '页面模块加载失败'

  return (
    <div className="route-error-page">
      <Result
        status="error"
        title="页面加载失败"
        subTitle={message}
        extra={(
          <Space>
            <Button type="primary" onClick={() => window.location.reload()}>重新加载</Button>
            <Button onClick={() => navigate('/dashboard')}>返回首页</Button>
          </Space>
        )}
      />
    </div>
  )
}

export default RouteErrorPage
