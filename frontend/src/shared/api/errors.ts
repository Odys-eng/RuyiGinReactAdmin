export type FieldErrors = Record<string, string[]>

interface ApiErrorOptions {
  code?: string
  cause?: unknown
  fieldErrors?: FieldErrors
  status: number
}

export class ApiError extends Error {
  readonly code: string
  readonly fieldErrors?: FieldErrors
  readonly status: number
  readonly userMessage: string

  constructor(message: string, options: ApiErrorOptions) {
    super(message, { cause: options.cause })
    this.name = 'ApiError'
    this.code = options.code ?? 'UNKNOWN_ERROR'
    this.fieldErrors = options.fieldErrors
    this.status = options.status
    this.userMessage = message
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError
}

export function getApiErrorMessage(error: unknown) {
  return isApiError(error) ? error.message : '请求失败，请稍后重试'
}
