import type { ContentPanelProps } from './ContentPanel.types'
import styles from './ContentPanel.module.css'

export function ContentPanel({ actions, bodyClassName = '', children, className = '', description, title }: ContentPanelProps) {
  return (
    <section className={`${styles.panel} ${className}`.trim()} aria-label={typeof title === 'string' ? title : undefined}>
      {(title || description || actions) && <div className={styles.head}><div>{title && <h2>{title}</h2>}{description && <p>{description}</p>}</div>{actions}</div>}
      <div className={`${styles.body} ${bodyClassName}`.trim()}>{children}</div>
    </section>
  )
}
