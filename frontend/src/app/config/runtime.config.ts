export const runtimeConfig = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? '/api',
  enableMock: import.meta.env.VITE_ENABLE_MOCK !== 'false',
} as const
