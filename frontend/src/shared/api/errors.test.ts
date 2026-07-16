import { describe, expect, it } from 'vitest'
import { ApiError, getApiErrorMessage, isApiError } from './errors'

describe('ApiError', () => {
  it('保留接口错误的结构化信息', () => {
    const error = new ApiError('参数校验失败', {
      code: 'VALIDATION_ERROR',
      fieldErrors: { name: ['名称不能为空'] },
      status: 422,
    })

    expect(isApiError(error)).toBe(true)
    expect(error.status).toBe(422)
    expect(error.code).toBe('VALIDATION_ERROR')
    expect(error.fieldErrors).toEqual({ name: ['名称不能为空'] })
    expect(getApiErrorMessage(error)).toBe('参数校验失败')
  })

  it('隐藏未知错误的内部信息', () => {
    expect(getApiErrorMessage(new Error('database password leaked')))
      .toBe('请求失败，请稍后重试')
  })
})
