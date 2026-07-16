import { Button, Empty, Result, Skeleton } from 'antd'
import type { AsyncStateProps } from './AsyncState.types'
import styles from './AsyncState.module.css'

export function AsyncState(props: AsyncStateProps) {
  if (props.state === 'ready') return props.children
  if (props.state === 'loading') return <div className={`${styles.state} ${props.className ?? ''}`} role="status" aria-label={props.label ?? '正在加载'}>{props.fallback ?? <Skeleton active paragraph={{ rows: 6 }} />}</div>
  if (props.state === 'empty') return <div className={`${styles.state} ${props.className ?? ''}`}><Empty description={<span><strong>{props.title ?? '暂无数据'}</strong>{props.description && <small>{props.description}</small>}</span>}>{props.action}</Empty></div>
  return <div className={`${styles.state} ${props.className ?? ''}`}><Result status="error" title={props.title ?? '数据加载失败'} subTitle={props.description} extra={props.onRetry && <Button type="primary" onClick={props.onRetry}>重新加载</Button>} /></div>
}
