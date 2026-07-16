import {
  AppstoreOutlined,
  DashboardOutlined,
  DatabaseOutlined,
  SettingOutlined,
  TeamOutlined,
} from '@ant-design/icons'
import type { NavigationIconKey } from '@shared/config'

const iconRegistry = {
  appstore: AppstoreOutlined,
  dashboard: DashboardOutlined,
  database: DatabaseOutlined,
  setting: SettingOutlined,
  team: TeamOutlined,
}

export function NavigationIcon({ name }: { name: NavigationIconKey }) {
  const Icon = iconRegistry[name]
  return <Icon />
}
