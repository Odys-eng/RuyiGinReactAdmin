import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { PermissionProvider, type CurrentUser } from '@shared/auth'
import type { AdminNavigationItem } from '@shared/config'
import { AdminLayout } from './AdminLayout'

const user: CurrentUser = {
  id: 'layout-user',
  name: '布局测试用户',
  roleName: '运营管理员',
  permissions: ['dashboard:view'],
}

const navigationItems: AdminNavigationItem[] = [
  {
    id: 'dashboard',
    path: '/dashboard',
    label: '首页',
    title: '经营总览',
    breadcrumb: '首页',
    icon: 'dashboard',
    permission: 'dashboard:view',
  },
  {
    id: 'users',
    path: '/users',
    label: '用户管理',
    title: '用户管理',
    breadcrumb: '用户管理',
    icon: 'team',
    permission: 'user:view',
  },
]

function renderLayout(overrides: Partial<Parameters<typeof AdminLayout>[0]> = {}) {
  const router = createMemoryRouter([
    {
      path: '/',
      element: (
        <AdminLayout
          brand={{ name: '云台管理', shortName: '云', englishName: 'YUNTAI ADMIN', homePath: '/dashboard' }}
          navigationItems={navigationItems}
          sidebarStatus={{ title: '服务可用', detail: '测试 API 已连接' }}
          {...overrides}
        />
      ),
      children: [{ index: true, element: <div>内容区域</div> }],
    },
  ])

  render(
    <PermissionProvider user={user}>
      <RouterProvider router={router} />
    </PermissionProvider>,
  )
}

describe('AdminLayout', () => {
  it('渲染注入配置并按当前用户过滤导航', () => {
    renderLayout()

    expect(screen.getByRole('link', { name: '云台管理首页' })).toBeInTheDocument()
    expect(screen.getByText('YUNTAI ADMIN')).toBeInTheDocument()
    expect(screen.getByText('布局测试用户')).toBeInTheDocument()
    expect(screen.getByText('运营管理员')).toBeInTheDocument()
    expect(screen.getByText('服务可用')).toBeInTheDocument()
    expect(screen.getByTitle('首页')).toBeInTheDocument()
    expect(screen.queryByTitle('用户管理')).not.toBeInTheDocument()
    expect(screen.getByText('内容区域')).toBeInTheDocument()
  })

  it('允许应用替换顶栏操作和侧栏底部内容', () => {
    renderLayout({
      headerActions: <button type="button">自定义操作</button>,
      sidebarFooter: <div>自定义侧栏底部</div>,
    })

    expect(screen.getByRole('button', { name: '自定义操作' })).toBeInTheDocument()
    expect(screen.getByText('自定义侧栏底部')).toBeInTheDocument()
    expect(screen.queryByLabelText('消息通知')).not.toBeInTheDocument()
    expect(screen.queryByText('服务可用')).not.toBeInTheDocument()
  })
})
