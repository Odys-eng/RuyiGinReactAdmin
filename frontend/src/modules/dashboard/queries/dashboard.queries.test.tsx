import { act, renderHook, waitFor } from '@testing-library/react'
import { HttpResponse, http } from 'msw'
import { describe, expect, it } from 'vitest'
import { ApiError } from '@shared/api'
import { createQueryTestWrapper, createTestQueryClient } from '@shared/testing'
import { server } from '../../../mocks/server'
import { dashboardOverview } from '../mocks/data'
import { dashboardKeys } from './dashboard.keys'
import {
  dashboardOverviewQueryOptions,
  useDashboardOverviewQuery,
} from './dashboard.queries'

describe('dashboard queries', () => {
  it('命中缓存，并在精确失效后重新请求', async () => {
    let requestCount = 0
    server.use(http.get('/api/dashboard/overview', () => {
      requestCount += 1
      return HttpResponse.json(dashboardOverview)
    }))
    const queryClient = createTestQueryClient()

    await queryClient.fetchQuery(dashboardOverviewQueryOptions())
    await queryClient.fetchQuery(dashboardOverviewQueryOptions())
    expect(requestCount).toBe(1)

    await queryClient.invalidateQueries({
      exact: true,
      queryKey: dashboardKeys.overview(),
      refetchType: 'none',
    })
    await queryClient.fetchQuery(dashboardOverviewQueryOptions())
    expect(requestCount).toBe(2)
  })

  it('无效 DTO 转换为稳定的 API 错误', async () => {
    server.use(http.get('/api/dashboard/overview', () => HttpResponse.json({ metrics: [] })))
    const queryClient = createTestQueryClient()
    const { result } = renderHook(useDashboardOverviewQuery, {
      wrapper: createQueryTestWrapper(queryClient),
    })

    await waitFor(() => expect(result.current.isError).toBe(true))
    expect(result.current.error).toBeInstanceOf(ApiError)
    expect(result.current.error).toMatchObject({ code: 'INVALID_RESPONSE', status: 502 })
  })

  it('后台刷新失败时保留已有数据', async () => {
    const queryClient = createTestQueryClient()
    await queryClient.fetchQuery(dashboardOverviewQueryOptions())
    server.use(http.get('/api/dashboard/overview', () =>
      HttpResponse.json({ message: 'error' }, { status: 500 }),
    ))
    const { result } = renderHook(useDashboardOverviewQuery, {
      wrapper: createQueryTestWrapper(queryClient),
    })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    await act(async () => {
      await result.current.refetch()
    })

    await waitFor(() => expect(result.current.isError).toBe(true))
    expect(result.current.data?.updatedAt).toBe(dashboardOverview.updatedAt)
  })
})
