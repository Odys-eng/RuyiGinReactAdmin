import {
  BellOutlined,
  DownOutlined,
  FullscreenOutlined,
  SearchOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { Avatar, Badge, Input, Tooltip } from 'antd'
import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { canAccess, useCurrentUser } from '@shared/auth'
import type { AdminNavigationItem } from '@shared/config'
import { NavigationIcon } from '@shared/ui/NavigationIcon'

function AdminLayout({ navigationItems }: { navigationItems: readonly AdminNavigationItem[] }) {
  const location = useLocation()
  const user = useCurrentUser()
  const visibleNavigationItems = navigationItems.filter((item) => canAccess(user, item.permission))
  const currentItem = navigationItems.find((item) =>
    location.pathname === item.path || location.pathname.startsWith(`${item.path}/`),
  )

  useEffect(() => {
    document.title = currentItem
      ? `${currentItem.title} - 如意管理`
      : '页面不存在 - 如意管理'
  }, [currentItem])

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
        <Link className="brand" to="/dashboard" aria-label="如意管理首页">
          <span className="brand-seal">如</span>
          <span className="brand-copy">
            <strong>如意管理</strong>
            <small>RUYI ADMIN</small>
          </span>
        </Link>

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
          {visibleNavigationItems.map((item) => (
            <NavLink
              className={({ isActive }) => `nav-item${isActive ? ' is-active' : ''}`}
              key={item.id}
              to={item.path}
              title={item.label}
            >
              <span className="nav-icon"><NavigationIcon name={item.icon} /></span>
              <span className="nav-label">{item.label}</span>
            </NavLink>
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

      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
