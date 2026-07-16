import { HttpResponse, delay, http } from 'msw'
import { z } from 'zod'
import { describe, expect, it } from 'vitest'
import { server } from '../../mocks/server'
import { request } from './client'
import { ApiError } from './errors'

describe('API client', () => {
  it('解析并校验成功响应', async () => {
    server.use(http.get('/api/client-success', () => HttpResponse.json({ id: 7 })))

    await expect(request('/client-success', {
      schema: z.object({ id: z.number() }),
    })).resolves.toEqual({ id: 7 })
  })

  it('将接口错误转换为结构化 ApiError', async () => {
    server.use(http.get('/api/client-error', () => HttpResponse.json({
      code: 'VALIDATION_ERROR',
      fieldErrors: { name: ['名称不能为空'] },
      message: '参数校验失败',
    }, { status: 422 })))

    const error = await request('/client-error').catch((reason: unknown) => reason)
    expect(error).toBeInstanceOf(ApiError)
    expect(error).toMatchObject({
      code: 'VALIDATION_ERROR',
      fieldErrors: { name: ['名称不能为空'] },
      message: '参数校验失败',
      status: 422,
    })
  })

  it('拒绝不符合 schema 的响应', async () => {
    server.use(http.get('/api/client-invalid', () => HttpResponse.json({ id: '7' })))

    await expect(request('/client-invalid', {
      schema: z.object({ id: z.number() }),
    })).rejects.toMatchObject({
      code: 'INVALID_RESPONSE',
      message: '服务返回的数据格式不正确',
      status: 502,
    })
  })

  it('保留调用方取消语义', async () => {
    server.use(http.get('/api/client-slow', async () => {
      await delay(100)
      return HttpResponse.json({ ok: true })
    }))
    const controller = new AbortController()
    const pending = request('/client-slow', { signal: controller.signal })

    controller.abort()

    await expect(pending).rejects.toMatchObject({ name: 'AbortError' })
  })

  it('不会发送调用前已经取消的请求', async () => {
    const controller = new AbortController()
    controller.abort()

    await expect(request('/client-success', { signal: controller.signal }))
      .rejects.toMatchObject({ name: 'AbortError' })
  })
})
