import { createBrowserRouter } from 'react-router-dom'
import { appRoutes } from './routes'

export { createAppRoutes } from './create-app-routes'
export { appModules, createNavigationItems, loadModuleMockHandlers } from './module-registry'
export { appRoutes } from './routes'

export const router = createBrowserRouter(appRoutes)
