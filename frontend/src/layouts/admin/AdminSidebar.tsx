import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { canAccess, useCurrentUser } from '@shared/auth'
import type { AdminNavigationItem } from '@shared/config'
import { NavigationIcon } from '@shared/ui/NavigationIcon'
import type { AdminSidebarStatus } from './admin-layout.types'
import styles from './admin-layout.module.css'

interface AdminSidebarProps {
  footer?: ReactNode
  navigationItems: readonly AdminNavigationItem[]
  status: AdminSidebarStatus
}

export function AdminSidebar({ footer, navigationItems, status }: AdminSidebarProps) {
  const user = useCurrentUser()
  const visibleNavigationItems = navigationItems.filter((item) => canAccess(user, item.permission))

  return (
    <aside className={styles.sidebar} data-layout="admin-sidebar" aria-label="主导航">
      <div className={styles.navCaption}>工作台</div>
      <nav className={styles.navList}>
        {visibleNavigationItems.map((item) => (
          <NavLink
            className={({ isActive }) => `${styles.navItem}${isActive ? ` ${styles.active}` : ''}`}
            key={item.id}
            to={item.path}
            title={item.label}
          >
            <span className={styles.navIcon}><NavigationIcon name={item.icon} /></span>
            <span className={styles.navLabel}>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      {footer ?? (
        <div className={styles.sidebarStatus}>
          <span className={styles.statusLight} />
          <span>
            <strong>{status.title}</strong>
            <small>{status.detail}</small>
          </span>
        </div>
      )}
    </aside>
  )
}
