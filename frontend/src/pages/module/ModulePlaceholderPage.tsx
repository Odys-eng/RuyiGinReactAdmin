import { Empty } from 'antd'
import { useMatches } from 'react-router-dom'
import PageBreadcrumb from '../../components/PageBreadcrumb'
import { navigationItems, type AppRouteHandle } from '../../router/navigation'

function ModulePlaceholderPage() {
  const matches = useMatches()
  const handle = matches.at(-1)?.handle as AppRouteHandle | undefined
  const item = navigationItems.find((navigationItem) => navigationItem.id === handle?.navigationId)

  if (!handle?.module || !item) return null

  return (
    <div className="module-page">
      <PageBreadcrumb />
      <header className="module-heading">
        <span className="module-heading-icon" aria-hidden="true">{item.icon}</span>
        <div>
          <h1>{handle.title}</h1>
          <p>模块入口已就绪</p>
        </div>
      </header>
      <section className="module-empty-panel">
        <Empty
          image={<span className="module-empty-icon">{item.icon}</span>}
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
