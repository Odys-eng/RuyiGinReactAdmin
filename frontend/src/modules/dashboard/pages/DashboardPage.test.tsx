import { screen } from '@testing-library/react'
import { HttpResponse, http } from 'msw'
import { describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '@shared/testing'
import { server } from '../../../mocks/server'
import DashboardPage from './DashboardPage'

vi.mock('../components/TrendChart', () => ({
  default: () => <div data-testid="mock-chart">趋势图</div>,
}))

vi.mock('../components/DistributionChart', () => ({
  default: () => <div data-testid="mock-chart">分布图</div>,
}))

describe('DashboardPage', () => {
  it('通过 Mock API 展示首页数据', async () => {
    renderWithProviders(<DashboardPage />)

    expect(screen.getByLabelText('正在加载首页数据')).toBeInTheDocument()
    expect(await screen.findByText('今日访问', {}, { timeout: 2500 })).toBeInTheDocument()
    expect(screen.getByText('12,846')).toBeInTheDocument()
    expect(screen.getByText('审核二季度运营数据')).toBeInTheDocument()
    expect(await screen.findAllByTestId('mock-chart')).toHaveLength(2)
  })

  it('接口失败时展示错误状态和重试入口', async () => {
    server.use(
      http.get('/api/dashboard/overview', () =>
        HttpResponse.json({ message: 'error' }, { status: 500 }),
      ),
    )

    renderWithProviders(<DashboardPage />)

    expect(await screen.findByText('首页数据加载失败')).toBeInTheDocument()
    expect(screen.getByText('服务暂时不可用，请稍后重试')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '重新加载' })).toBeInTheDocument()
  })
})
