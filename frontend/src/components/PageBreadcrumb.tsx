import { HomeOutlined } from '@ant-design/icons'
import { Breadcrumb } from 'antd'
import { Link, useMatches } from 'react-router-dom'
import type { AppRouteHandle } from '../router/navigation'

function PageBreadcrumb() {
  const matches = useMatches()
  const current = [...matches]
    .reverse()
    .find((match) => (match.handle as Partial<AppRouteHandle> | undefined)?.breadcrumb)
  const handle = current?.handle as Partial<AppRouteHandle> | undefined

  return (
    <Breadcrumb
      items={[
        { title: <Link to="/dashboard" aria-label="返回首页"><HomeOutlined /></Link> },
        ...(handle?.breadcrumb && handle.navigationId !== 'dashboard'
          ? [{ title: handle.breadcrumb }]
          : []),
      ]}
    />
  )
}

export default PageBreadcrumb
