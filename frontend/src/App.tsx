import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { RouterProvider } from 'react-router-dom'
import { azureRuyiTheme, createAntdTheme } from '@shared/theme'
import { router } from './router'

const antdTheme = createAntdTheme(azureRuyiTheme)

function App() {
  return (
    <ConfigProvider
      locale={zhCN}
      theme={antdTheme}
    >
      <RouterProvider router={router} />
    </ConfigProvider>
  )
}

export default App
