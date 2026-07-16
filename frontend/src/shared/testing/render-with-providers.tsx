import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ConfigProvider } from 'antd'
import type { PropsWithChildren, ReactElement } from 'react'
import { render, type RenderOptions } from '@testing-library/react'

export function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        gcTime: Number.POSITIVE_INFINITY,
        retry: false,
        staleTime: Number.POSITIVE_INFINITY,
      },
    },
  })
}

export function createQueryTestWrapper(queryClient = createTestQueryClient()) {
  return function QueryTestWrapper({ children }: PropsWithChildren) {
    return (
      <ConfigProvider>
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
      </ConfigProvider>
    )
  }
}

export function renderWithProviders(
  ui: ReactElement,
  options: Omit<RenderOptions, 'wrapper'> = {},
) {
  const queryClient = createTestQueryClient()
  return {
    queryClient,
    ...render(ui, {
      ...options,
      wrapper: createQueryTestWrapper(queryClient),
    }),
  }
}
