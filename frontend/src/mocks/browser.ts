import { setupWorker } from 'msw/browser'
import { loadModuleMockHandlers } from '@app/router/module-registry'

export async function startMockWorker() {
  const handlers = await loadModuleMockHandlers()
  const worker = setupWorker(...handlers)
  await worker.start({ onUnhandledRequest: 'bypass' })
  return worker
}
