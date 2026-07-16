import { useEffect } from 'react'
import { useMatches } from 'react-router-dom'
import { AdminLayout, type AdminLayoutProps } from '@layouts/admin'
import type { AppRouteHandle } from '@shared/config'

export function AppLayout(props: AdminLayoutProps) {
  const matches = useMatches()
  const currentHandle = [...matches]
    .reverse()
    .map((match) => match.handle as AppRouteHandle | undefined)
    .find((handle) => handle?.title)

  useEffect(() => {
    document.title = currentHandle
      ? `${currentHandle.title} - ${props.brand.name}`
      : props.brand.name
  }, [currentHandle, props.brand.name])

  return <AdminLayout {...props} />
}
