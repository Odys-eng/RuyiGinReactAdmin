import { AdminContent } from './AdminContent'
import { AdminHeader } from './AdminHeader'
import { AdminSidebar } from './AdminSidebar'
import type { AdminLayoutProps } from './admin-layout.types'
import styles from './admin-layout.module.css'

export function AdminLayout({
  brand,
  headerActions,
  navigationItems,
  sidebarFooter,
  sidebarStatus,
}: AdminLayoutProps) {
  return (
    <div className={styles.adminShell} data-layout="admin-shell">
      <AdminHeader actions={headerActions} brand={brand} />
      <AdminSidebar
        footer={sidebarFooter}
        navigationItems={navigationItems}
        status={sidebarStatus}
      />
      <AdminContent />
    </div>
  )
}
