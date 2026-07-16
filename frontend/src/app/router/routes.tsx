import { appModules } from './module-registry'
import { createAppRoutes } from './create-app-routes'

export const appRoutes = createAppRoutes(appModules)
