import {
  CheckOutlined,
  EditOutlined,
  ExclamationOutlined,
  FileAddOutlined,
} from '@ant-design/icons'
import type { ReactNode } from 'react'
import type { ActivityItem } from '../model/dashboard.types'

const activityIcons: Record<ActivityItem['type'], ReactNode> = {
  create: <FileAddOutlined />,
  approve: <CheckOutlined />,
  update: <EditOutlined />,
  alert: <ExclamationOutlined />,
}

function ActivityList({ items }: { items: ActivityItem[] }) {
  return (
    <div className="activity-list">
      {items.map((item) => (
        <div className="activity-item" key={item.id}>
          <span className={`activity-icon activity-${item.type}`}>{activityIcons[item.type]}</span>
          <div className="activity-copy">
            <p><strong>{item.actor}</strong> {item.action} <span>{item.target}</span></p>
            <time>{item.time}</time>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ActivityList
