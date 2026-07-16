import { Outlet } from 'react-router-dom'
import styles from './admin-layout.module.css'

export function AdminContent() {
  return (
    <main className={styles.appMain} data-layout="admin-content">
      <Outlet />
    </main>
  )
}
