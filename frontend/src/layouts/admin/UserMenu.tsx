import { DownOutlined, UserOutlined } from '@ant-design/icons'
import { Avatar } from 'antd'
import { useCurrentUser } from '@shared/auth'
import styles from './admin-layout.module.css'

export function UserMenu() {
  const user = useCurrentUser()

  return (
    <button className={styles.userMenu} type="button" aria-label="打开用户菜单">
      <Avatar size={32} icon={<UserOutlined />} />
      <span className={styles.userCopy}>
        <strong>{user.name}</strong>
        <small>{user.roleName}</small>
      </span>
      <DownOutlined className={styles.userArrow} />
    </button>
  )
}
