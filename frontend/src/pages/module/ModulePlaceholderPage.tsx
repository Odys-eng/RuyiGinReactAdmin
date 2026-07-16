import { Empty } from 'antd'
import { useMatches } from 'react-router-dom'
import type { AppRouteHandle } from '@shared/config'
import { NavigationIcon } from '@shared/ui/NavigationIcon'
import PageBreadcrumb from '../../components/PageBreadcrumb'

function ModulePlaceholderPage() {
  const matches = useMatches()
  const handle = matches.at(-1)?.handle as AppRouteHandle | undefined

  if (!handle?.module || !handle.icon) return null

  return (
    <div className="module-page">
      <PageBreadcrumb />
      <header className="module-heading">
        <span className="module-heading-icon" aria-hidden="true"><NavigationIcon name={handle.icon} /></span>
        <div>
          <h1>{handle.title}</h1>
          <p>模块入口已就绪</p>
        </div>
      </header>
      <section className="module-empty-panel">
        <Empty
          image={<span className="module-empty-icon"><NavigationIcon name={handle.icon} /></span>}
          description={(
            <span className="module-empty-copy">
              <strong>{handle.module.emptyTitle}</strong>
              <small>{handle.module.emptyDescription}</small>
            </span>
          )}
        />
      </section>
    </div>
  )
}

export default ModulePlaceholderPage
