import { Button, Result } from 'antd'
import type { PropsWithChildren } from 'react'
import { useNavigate } from 'react-router-dom'
import { canAccess, useCurrentUser, type PermissionCode } from '@shared/auth'

export function PermissionRoute({ children, permission }: PropsWithChildren<{ permission: PermissionCode }>) {
  const navigate = useNavigate()
  const user = useCurrentUser()

  if (canAccess(user, permission)) return children

  return (
    <div className="system-state-page">
      <Result
        status="403"
        title="无权访问此页面"
        subTitle="当前账号缺少访问该模块所需的权限"
        extra={<Button type="primary" onClick={() => navigate('/dashboard')}>返回首页</Button>}
      />
    </div>
  )
}
