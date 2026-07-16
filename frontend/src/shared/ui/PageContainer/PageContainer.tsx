import type { PageContainerProps } from './PageContainer.types'
import styles from './PageContainer.module.css'

export function PageContainer({ actions, breadcrumb, children, className = '', description, title, width = 'default' }: PageContainerProps) {
  return (
    <div className={`${styles.container} ${width === 'full' ? styles.full : ''} ${className}`.trim()}>
      {breadcrumb && <div className={styles.breadcrumb}>{breadcrumb}</div>}
      <header className={styles.header}>
        <div className={styles.heading}>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
        {actions && <div className={styles.actions}>{actions}</div>}
      </header>
      {children}
    </div>
  )
}
