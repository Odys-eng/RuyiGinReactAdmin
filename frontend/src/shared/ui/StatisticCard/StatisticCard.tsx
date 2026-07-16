import { ArrowDownOutlined, ArrowRightOutlined, ArrowUpOutlined } from '@ant-design/icons'
import { Skeleton } from 'antd'
import type { StatisticCardProps } from './StatisticCard.types'
import styles from './StatisticCard.module.css'

const trendIcons = { up: <ArrowUpOutlined />, down: <ArrowDownOutlined />, flat: <ArrowRightOutlined /> }

export function StatisticCard({ className = '', icon, label, loading, suffix, tone = 'brand', trend, value }: StatisticCardProps) {
  return <article className={`${styles.card} ${styles[tone]} ${className}`.trim()}>{loading ? <Skeleton active paragraph={{ rows: 2 }} /> : <><div className={styles.head}><span>{label}</span>{icon && <span className={styles.icon} aria-hidden="true">{icon}</span>}</div><strong className={styles.value}>{value}{suffix && <small>{suffix}</small>}</strong>{trend && <div className={styles.foot}><span className={styles[trend.direction]}>{trendIcons[trend.direction]}{trend.value}</span>{trend.label}</div>}</>}</article>
}
