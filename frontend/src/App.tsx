import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { RouterProvider } from 'react-router-dom'
import { mockCurrentUser, PermissionProvider } from '@shared/auth'
import { azureRuyiTheme, createAntdTheme } from '@shared/theme'
import { router } from '@app/router'

const antdTheme = createAntdTheme(azureRuyiTheme)

function App() {
  return (
    <ConfigProvider
      locale={zhCN}
      theme={antdTheme}
    >
      <PermissionProvider user={mockCurrentUser}>
        <RouterProvider router={router} />
      </PermissionProvider>
    </ConfigProvider>
  )
}

export default App
