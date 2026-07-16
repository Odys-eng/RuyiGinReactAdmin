import { QueryClientProvider } from '@tanstack/react-query'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import type { PropsWithChildren } from 'react'
import { mockCurrentUser, PermissionProvider } from '@shared/auth'
import { azureRuyiTheme, createAntdTheme } from '@shared/theme'
import { appQueryClient } from './query-client'

const antdTheme = createAntdTheme(azureRuyiTheme)

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <ConfigProvider locale={zhCN} theme={antdTheme}>
      <QueryClientProvider client={appQueryClient}>
        <PermissionProvider user={mockCurrentUser}>
          {children}
        </PermissionProvider>
      </QueryClientProvider>
    </ConfigProvider>
  )
}
