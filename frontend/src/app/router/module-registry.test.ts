import { describe, expect, it } from 'vitest'
import type { AdminModule } from '@shared/config'
import { appModules, createNavigationItems, loadModuleMockHandlers } from './module-registry'

describe('module registry', () => {
  it('按模块顺序生成导航且不依赖中央 ID 分支', () => {
    const fixture: AdminModule[] = [
      { id: 'second', order: 20, routes: [], navigation: { id: 'second', path: '/second', label: '第二', title: '第二', breadcrumb: '第二', icon: 'appstore' } },
      { id: 'first', order: 10, routes: [], navigation: { id: 'first', path: '/first', label: '第一', title: '第一', breadcrumb: '第一', icon: 'dashboard' } },
      { id: 'hidden', order: 5, routes: [] },
    ]

    expect(createNavigationItems(fixture).map((item) => item.id)).toEqual(['first', 'second'])
  })

  it('只加载已注册模块声明的 Mock handlers', async () => {
    const handlers = await loadModuleMockHandlers(appModules)
    expect(handlers).toHaveLength(1)
  })
})
