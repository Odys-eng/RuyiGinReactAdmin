import {
  AppstoreOutlined,
  BellOutlined,
  DashboardOutlined,
  DatabaseOutlined,
  DownOutlined,
  FullscreenOutlined,
  SearchOutlined,
  SettingOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { Avatar, Badge, Input, Tooltip } from 'antd'
import type { PropsWithChildren, ReactNode } from 'react'

interface NavigationItem {
  label: string
  icon: ReactNode
  active?: boolean
}

const navigation: NavigationItem[] = [
  { label: '首页', icon: <DashboardOutlined />, active: true },
  { label: '数据中心', icon: <DatabaseOutlined /> },
  { label: '业务管理', icon: <AppstoreOutlined /> },
  { label: '用户管理', icon: <TeamOutlined /> },
  { label: '系统设置', icon: <SettingOutlined /> },
]

function AdminLayout({ children }: PropsWithChildren) {
  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      void document.exitFullscreen()
      return
    }
    void document.documentElement.requestFullscreen()
  }

  return (
    <div className="admin-shell">
      <header className="topbar">
        <div className="brand" aria-label="如意管理">
          <span className="brand-seal">如</span>
          <span className="brand-copy">
            <strong>如意管理</strong>
            <small>RUYI ADMIN</small>
          </span>
        </div>

        <div className="topbar-tools">
          <Input
            className="topbar-search"
            prefix={<SearchOutlined />}
            placeholder="搜索菜单、用户或订单"
            allowClear
            aria-label="全局搜索"
          />
          <Tooltip title="消息通知">
            <button className="icon-button" type="button" aria-label="消息通知">
              <Badge dot offset={[-2, 2]}>
                <BellOutlined />
              </Badge>
            </button>
          </Tooltip>
          <Tooltip title="切换全屏">
            <button
              className="icon-button"
              type="button"
              aria-label="切换全屏"
              onClick={toggleFullscreen}
            >
              <FullscreenOutlined />
            </button>
          </Tooltip>
          <button className="user-menu" type="button" aria-label="打开用户菜单">
            <Avatar size={32} icon={<UserOutlined />} />
            <span className="user-copy">
              <strong>王管理员</strong>
              <small>超级管理员</small>
            </span>
            <DownOutlined className="user-arrow" />
          </button>
        </div>
      </header>

      <aside className="sidebar" aria-label="主导航">
        <div className="nav-caption">工作台</div>
        <nav className="nav-list">
          {navigation.map((item) => (
            <button
              type="button"
              className={`nav-item${item.active ? ' is-active' : ''}`}
              key={item.label}
              aria-current={item.active ? 'page' : undefined}
              title={item.label}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-status">
          <span className="status-light" />
          <span>
            <strong>服务运行正常</strong>
            <small>Mock API 已连接</small>
          </span>
        </div>
      </aside>

      <main className="app-main">{children}</main>
    </div>
  )
}

export default AdminLayout
