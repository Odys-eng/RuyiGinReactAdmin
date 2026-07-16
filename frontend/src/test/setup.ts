import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import type { RequestHandler } from 'msw'
import { afterAll, afterEach, beforeAll, vi } from 'vitest'
import { loadModuleMockHandlers } from '@app/router/module-registry'
import { server } from '../mocks/server'

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

Object.assign(globalThis, { ResizeObserver: ResizeObserverMock })

let defaultHandlers: RequestHandler[] = []

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

beforeAll(async () => {
  defaultHandlers = [...await loadModuleMockHandlers()]
  server.use(...defaultHandlers)
  server.listen({ onUnhandledRequest: 'error' })
})
afterEach(() => {
  cleanup()
  server.resetHandlers(...defaultHandlers)
})
afterAll(() => server.close())
