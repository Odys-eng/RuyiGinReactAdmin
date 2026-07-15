import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import AdminLayout from './layouts/AdminLayout'
import DashboardPage from './pages/dashboard/DashboardPage'

function App() {
  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        token: {
          colorPrimary: '#1769aa',
          colorInfo: '#1769aa',
          colorSuccess: '#13876a',
          colorWarning: '#b7791f',
          colorError: '#b9413e',
          borderRadius: 6,
          fontFamily:
            "Inter, 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif",
        },
      }}
    >
      <AdminLayout>
        <DashboardPage />
      </AdminLayout>
    </ConfigProvider>
  )
}

export default App
