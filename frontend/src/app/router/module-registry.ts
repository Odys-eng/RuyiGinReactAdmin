import { dashboardModule } from '@modules/dashboard'
import { usersModule } from '@modules/users'
import type { AdminModule, AdminNavigationItem } from '@shared/config'
import { placeholderModules } from './placeholder-modules'

export const appModules: AdminModule[] = [dashboardModule, usersModule, ...placeholderModules]

export function createNavigationItems(modules: readonly AdminModule[]): AdminNavigationItem[] {
  return [...modules]
    .sort((left, right) => left.order - right.order)
    .flatMap((module) => module.navigation ? [module.navigation] : [])
}

export async function loadModuleMockHandlers(modules: readonly AdminModule[] = appModules) {
  const handlerGroups = await Promise.all(
    modules.flatMap((module) => module.mockLoader ? [module.mockLoader()] : []),
  )
  return handlerGroups.flat()
}
