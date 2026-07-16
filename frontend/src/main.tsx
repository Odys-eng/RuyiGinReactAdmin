import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { brandConfig } from '@app/config/brand.config'
import { runtimeConfig } from '@app/config/runtime.config'
import { applyCssVariables, azureRuyiTheme } from '@shared/theme'
import '@shared/styles/reset.css'
import '@shared/styles/globals.css'
import './index.css'
import './styles/motion-theme.css'
import App from './App.tsx'

async function enableMocking() {
  if (!import.meta.env.DEV || !runtimeConfig.enableMock) {
    return
  }

  const { worker } = await import('./mocks/browser')
  await worker.start({ onUnhandledRequest: 'bypass' })
}

applyCssVariables(azureRuyiTheme)
document.title = brandConfig.name
document.querySelector('meta[name="description"]')?.setAttribute('content', brandConfig.description)
document.querySelector('meta[name="theme-color"]')?.setAttribute('content', brandConfig.themeColor)

enableMocking().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
