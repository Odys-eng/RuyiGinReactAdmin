import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { chromium } from '@playwright/test'

const baseUrl = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const outputDir = fileURLToPath(new URL('../test-results/', import.meta.url))

await mkdir(outputDir, { recursive: true })

const browser = await chromium.launch({ channel: 'msedge', headless: true })
const viewports = [
  { name: 'desktop', width: 1440, height: 900, sidebarWidth: 224 },
  { name: 'narrow', width: 390, height: 844, sidebarWidth: 76 },
]

try {
  for (const viewport of viewports) {
    const page = await browser.newPage({ viewport })
    const errors = []
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    page.on('pageerror', (error) => errors.push(error.message))

    await page.goto(baseUrl, { waitUntil: 'networkidle' })
    await page.getByText('今日访问').waitFor()
    await page.waitForFunction(() => document.querySelectorAll('canvas').length >= 2)
    await page.waitForTimeout(900)

    const result = await page.evaluate((expectedSidebarWidth) => {
      const body = document.body
      const topbar = document.querySelector('[data-layout="admin-header"]')
      const sidebar = document.querySelector('[data-layout="admin-sidebar"]')
      const main = document.querySelector('[data-layout="admin-content"]')
      const cards = [...document.querySelectorAll('.metric-card, .section-panel')]
      const canvases = [...document.querySelectorAll('canvas')]

      if (!topbar || !sidebar || !main) throw new Error('缺少布局关键节点')

      const topbarRect = topbar.getBoundingClientRect()
      const sidebarRect = sidebar.getBoundingClientRect()
      const mainRect = main.getBoundingClientRect()
      const canvasPixels = canvases.map((canvas) => {
        const context = canvas.getContext('2d')
        if (!context || canvas.width === 0 || canvas.height === 0) return 0
        const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data
        let visible = 0
        for (let index = 3; index < pixels.length; index += 160) {
          if (pixels[index] > 0) visible += 1
        }
        return visible
      })

      return {
        viewport: { width: window.innerWidth, height: window.innerHeight },
        bodyOverflow: getComputedStyle(body).overflow,
        bodyFitsViewport: body.scrollWidth <= window.innerWidth && body.scrollHeight <= window.innerHeight,
        topbar: { top: topbarRect.top, height: topbarRect.height, width: topbarRect.width },
        sidebar: { top: sidebarRect.top, width: sidebarRect.width, height: sidebarRect.height },
        main: {
          top: mainRect.top,
          left: mainRect.left,
          width: mainRect.width,
          height: mainRect.height,
          scrollHeight: main.scrollHeight,
          clientHeight: main.clientHeight,
          overflowY: getComputedStyle(main).overflowY,
        },
        expectedSidebarWidth,
        cardsFit: cards.every((card) => card.scrollWidth <= card.clientWidth),
        cardOverflow: cards
          .filter((card) => card.scrollWidth > card.clientWidth)
          .map((card) => ({
            className: card.className,
            scrollWidth: card.scrollWidth,
            clientWidth: card.clientWidth,
          })),
        canvasCount: canvases.length,
        canvasPixels,
      }
    }, viewport.sidebarWidth)

    const checks = {
      noConsoleErrors: errors.length === 0,
      bodyLocked: result.bodyOverflow === 'hidden' && result.bodyFitsViewport,
      topbarFixed: result.topbar.top === 0 && result.topbar.height === 64,
      sidebarFixed: result.sidebar.top === 64 && result.sidebar.width === viewport.sidebarWidth,
      mainAligned: result.main.top === 64 && result.main.left === viewport.sidebarWidth,
      contentScrollable: result.main.overflowY === 'auto' && result.main.scrollHeight > result.main.clientHeight,
      cardsFit: result.cardsFit,
      chartsRendered: result.canvasCount >= 2 && result.canvasPixels.every((count) => count > 20),
    }

    await page.getByTitle('用户管理').click()
    await page.getByRole('heading', { name: '用户管理' }).waitFor()
    await page.getByText('林清和').waitFor()
    const userRouteChecks = {
      path: new URL(page.url()).pathname === '/users',
      title: (await page.title()) === '用户管理 - 如意管理',
      menuActive: await page.getByTitle('用户管理').getAttribute('aria-current') === 'page',
      searchReady: await page.getByLabel('搜索用户').isVisible(),
      tableReady: await page.getByRole('table').isVisible(),
    }
    await page.screenshot({ path: join(outputDir, `users-${viewport.name}.png`), fullPage: false })

    await page.goBack({ waitUntil: 'networkidle' })
    await page.getByText('经营总览').waitFor()
    const historyChecks = {
      path: new URL(page.url()).pathname === '/dashboard',
      menuActive: await page.getByTitle('首页').getAttribute('aria-current') === 'page',
    }

    await page.goto(`${baseUrl}/missing-route`, { waitUntil: 'networkidle' })
    await page.getByText('访问的页面不存在或已被移除').waitFor()
    const notFoundChecks = {
      title: (await page.title()) === '页面不存在 - 如意管理',
      returnAction: await page.getByRole('button', { name: '返回首页' }).isVisible(),
    }
    await page.getByRole('button', { name: '返回首页' }).click()
    await page.getByText('经营总览').waitFor()
    const returnHomeCheck = new URL(page.url()).pathname === '/dashboard'
    await page.waitForFunction(() => document.querySelectorAll('canvas').length >= 2)
    await page.waitForTimeout(900)

    Object.assign(checks, {
      userRoute: Object.values(userRouteChecks).every(Boolean),
      browserHistory: Object.values(historyChecks).every(Boolean),
      notFound: Object.values(notFoundChecks).every(Boolean) && returnHomeCheck,
    })

    await page.screenshot({ path: join(outputDir, `dashboard-${viewport.name}.png`), fullPage: false })
    console.log(JSON.stringify({
      name: viewport.name,
      checks,
      result,
      userRouteChecks,
      historyChecks,
      notFoundChecks,
      returnHomeCheck,
      errors,
    }, null, 2))

    if (Object.values(checks).some((check) => !check)) {
      throw new Error(`${viewport.name} 视口验收失败`)
    }

    await page.close()
  }
} finally {
  await browser.close()
}
