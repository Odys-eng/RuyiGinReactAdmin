import { ZodError, type ZodType } from 'zod'
import { ApiError, type FieldErrors } from './errors'

interface ErrorPayload {
  code?: string
  fieldErrors?: FieldErrors
  message?: string
}

export interface ApiRequestOptions<T> extends RequestInit {
  json?: unknown
  schema?: ZodType<T>
  timeoutMs?: number
}

const DEFAULT_TIMEOUT_MS = 15_000
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api'

function buildUrl(path: string) {
  if (/^https?:\/\//i.test(path)) return path
  return `${API_BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`
}

function statusMessage(status: number) {
  if (status === 401) return '登录状态已失效，请重新登录'
  if (status === 403) return '没有权限执行此操作'
  if (status === 404) return '请求的资源不存在'
  if (status >= 500) return '服务暂时不可用，请稍后重试'
  return '请求失败，请稍后重试'
}

async function readErrorPayload(response: Response): Promise<ErrorPayload> {
  try {
    const payload = await response.json() as unknown
    if (!payload || typeof payload !== 'object') return {}
    const value = payload as Record<string, unknown>
    return {
      code: typeof value.code === 'string' ? value.code : undefined,
      fieldErrors: value.fieldErrors && typeof value.fieldErrors === 'object'
        ? value.fieldErrors as FieldErrors
        : undefined,
      message: typeof value.message === 'string' ? value.message : undefined,
    }
  } catch {
    return {}
  }
}

export async function request<T>(path: string, options: ApiRequestOptions<T> = {}): Promise<T> {
  const { json, schema, signal, timeoutMs = DEFAULT_TIMEOUT_MS, ...init } = options
  const controller = new AbortController()
  let timedOut = false
  const abortFromCaller = () => controller.abort(signal?.reason)
  const timeout = window.setTimeout(() => {
    timedOut = true
    controller.abort()
  }, timeoutMs)

  if (signal?.aborted) {
    abortFromCaller()
  } else {
    signal?.addEventListener('abort', abortFromCaller, { once: true })
  }

  try {
    const response = await fetch(buildUrl(path), {
      ...init,
      headers: {
        Accept: 'application/json',
        ...(json === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...init.headers,
      },
      body: json === undefined ? init.body : JSON.stringify(json),
      signal: controller.signal,
    })

    if (!response.ok) {
      const payload = await readErrorPayload(response)
      const message = response.status < 500 && payload.message
        ? payload.message
        : statusMessage(response.status)
      throw new ApiError(message, {
        code: payload.code ?? `HTTP_${response.status}`,
        fieldErrors: payload.fieldErrors,
        status: response.status,
      })
    }

    if (response.status === 204) return undefined as T

    const payload = await response.json() as unknown
    if (!schema) return payload as T

    try {
      return schema.parse(payload)
    } catch (error) {
      if (error instanceof ZodError) {
        throw new ApiError('服务返回的数据格式不正确', {
          code: 'INVALID_RESPONSE',
          cause: error,
          status: 502,
        })
      }
      throw error
    }
  } catch (error) {
    if (error instanceof ApiError) throw error
    if (signal?.aborted) {
      throw signal.reason instanceof Error
        ? signal.reason
        : new DOMException('请求已取消', 'AbortError')
    }
    if (timedOut) {
      throw new ApiError('请求超时，请稍后重试', {
        code: 'REQUEST_TIMEOUT',
        cause: error,
        status: 0,
      })
    }
    throw new ApiError('网络连接异常，请检查网络后重试', {
      code: 'NETWORK_ERROR',
      cause: error,
      status: 0,
    })
  } finally {
    window.clearTimeout(timeout)
    signal?.removeEventListener('abort', abortFromCaller)
  }
}
