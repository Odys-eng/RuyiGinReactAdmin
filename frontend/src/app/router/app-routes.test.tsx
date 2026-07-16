import { ConfigProvider } from 'antd'
import { act } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { mockCurrentUser, PermissionProvider, type CurrentUser } from '@shared/auth'
import { createQueryTestWrapper } from '@shared/testing/render-with-providers'
import RouteLoading from '../../components/RouteLoading'
import { appRoutes } from './routes'

vi.mock('../../modules/dashboard/components/TrendChart', () => ({
  default: () => <div data-testid="mock-chart">趋势图</div>,
}))

vi.mock('../../modules/dashboard/components/DistributionChart', () => ({
  default: () => <div data-testid="mock-chart">分布图</div>,
}))

function renderRouter(initialEntries: string[], user: CurrentUser = mockCurrentUser) {
  const router = createMemoryRouter(appRoutes, { initialEntries })
  const QueryWrapper = createQueryTestWrapper()
  render(
    <QueryWrapper>
      <ConfigProvider>
        <PermissionProvider user={user}>
          <RouterProvider router={router} />
        </PermissionProvider>
      </ConfigProvider>
    </QueryWrapper>,
  )
  return router
}

describe('应用路由', () => {
  it('根路径跳转到 Dashboard 并同步菜单高亮', async () => {
    renderRouter(['/'])

    expect(await screen.findByText('经营总览')).toBeInTheDocument()
    expect(screen.getByTitle('首页')).toHaveAttribute('aria-current', 'page')
  })

  it('菜单导航、标题和浏览器回退保持一致', async () => {
    const user = userEvent.setup()
    const router = renderRouter(['/dashboard'])

    await user.click(await screen.findByRole('link', { name: /用户管理/ }))
    expect(await screen.findByRole('heading', { name: '用户管理' })).toBeInTheDocument()
    expect(screen.getByLabelText('搜索用户')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /用户管理/ })).toHaveAttribute('aria-current', 'page')
    expect(document.title).toBe('用户管理 - 如意管理')

    await act(async () => {
      await router.navigate(-1)
    })
    expect(await screen.findByText('经营总览')).toBeInTheDocument()
    expect(screen.getByTitle('首页')).toHaveAttribute('aria-current', 'page')
  })

  it('未知路径显示 404 并可返回首页', async () => {
    renderRouter(['/unknown-page'])

    expect(await screen.findByText('访问的页面不存在或已被移除')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '返回首页' }))
    expect(await screen.findByText('经营总览')).toBeInTheDocument()
  })

  it('路由加载骨架具有可访问状态', () => {
    render(<RouteLoading />)
    expect(screen.getByLabelText('页面正在加载')).toHaveAttribute('role', 'status')
  })

  it('权限不足时隐藏菜单并阻止直接访问路由', async () => {
    renderRouter(['/users'], {
      ...mockCurrentUser,
      permissions: ['dashboard:view'],
    })

    expect(await screen.findByText('无权访问此页面')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /用户管理/ })).not.toBeInTheDocument()
    expect(screen.getByTitle('首页')).toBeInTheDocument()
  })
})
