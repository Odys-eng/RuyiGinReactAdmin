import {
  BellOutlined,
  FullscreenOutlined,
  SearchOutlined,
} from '@ant-design/icons'
import { Badge, Input, Tooltip } from 'antd'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { AdminBrand } from './admin-layout.types'
import { UserMenu } from './UserMenu'
import styles from './admin-layout.module.css'

interface AdminHeaderProps {
  actions?: ReactNode
  brand: AdminBrand
}

export function AdminHeader({ actions, brand }: AdminHeaderProps) {
  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      void document.exitFullscreen()
      return
    }
    void document.documentElement.requestFullscreen()
  }

  return (
    <header className={styles.topbar} data-layout="admin-header">
      <Link className={styles.brand} to={brand.homePath} aria-label={`${brand.name}首页`}>
        <span className={styles.brandSeal}>{brand.shortName}</span>
        <span className={styles.brandCopy}>
          <strong>{brand.name}</strong>
          <small>{brand.englishName}</small>
        </span>
      </Link>

      <div className={styles.topbarTools}>
        <Input
          className={styles.topbarSearch}
          prefix={<SearchOutlined />}
          placeholder="搜索菜单、用户或订单"
          allowClear
          aria-label="全局搜索"
        />
        {actions ?? (
          <>
            <Tooltip title="消息通知">
              <button className={styles.iconButton} type="button" aria-label="消息通知">
                <Badge dot offset={[-2, 2]}>
                  <BellOutlined />
                </Badge>
              </button>
            </Tooltip>
            <Tooltip title="切换全屏">
              <button
                className={styles.iconButton}
                type="button"
                aria-label="切换全屏"
                onClick={toggleFullscreen}
              >
                <FullscreenOutlined />
              </button>
            </Tooltip>
          </>
        )}
        <UserMenu />
      </div>
    </header>
  )
}
