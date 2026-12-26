import { test as base, expect } from '@playwright/test'

const test = base.extend({
  page: async ({ page }, providePage) => {
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`)
    })

    await providePage(page)

    expect(errors).toEqual([])
  },
})

const sections = ['top', 'markets', 'product', 'how-it-works', 'customers', 'subscriptions']

test('loads the homepage sections, transparent logo, favicon, and hero', async ({ page, request }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('See What Matters.')
  await expect(page.getByRole('contentinfo')).toBeVisible()

  for (const id of sections) {
    await expect(page.locator(`main > section#${id}`)).toBeVisible()
  }

  const logo = page.getByRole('banner').getByRole('link', { name: 'SIPAT home' }).locator('img')
  const hero = page.locator('#top img')
  await expect.poll(() => hero.evaluate((image) => image.complete && image.naturalWidth > 0)).toBe(true)

  const transparentLogo = await logo.evaluate(async (image) => {
    await image.decode()
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1
    const context = canvas.getContext('2d')
    context.drawImage(image, 0, 0)
    return image.naturalWidth === 848 && context.getImageData(0, 0, 1, 1).data[3] === 0
  })
  expect(transparentLogo).toBe(true)

  const favicon = await page.locator('link[rel="icon"]').getAttribute('href')
  const iconResponse = await request.get(favicon)
  expect(iconResponse.ok()).toBe(true)
  expect(iconResponse.headers()['content-type']).toContain('image/png')

  const missingAnchors = await page.locator('a[href^="#"]').evaluateAll((links) =>
    links.map((link) => link.hash).filter((hash) => !document.getElementById(hash.slice(1))),
  )
  expect(missingAnchors).toEqual([])
})

test('supports keyboard disclosure navigation and restores focus on Escape', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  const product = nav.getByRole('button', { name: 'Product links' })
  const markets = nav.getByRole('button', { name: 'Markets links' })

  await product.focus()
  await page.keyboard.press('Enter')
  await expect(product).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Tab')
  await expect(nav.locator('#nav-product').getByRole('link', { name: 'How It Works' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(product).toBeFocused()
  await expect(product).toHaveAttribute('aria-expanded', 'false')

  await markets.click()
  await nav.getByRole('link', { name: 'Forex', exact: true }).click()
  await expect(page).toHaveURL(/\/markets\/#forex$/)
  await expect(page.locator('#forex')).toBeFocused()
  await expect(markets).toHaveAttribute('aria-expanded', 'false')
})

test('opens, dismisses, and follows links in the mobile navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  const menu = nav.locator('button[aria-controls="primary-menu"]')
  const pricing = nav.getByRole('link', { name: 'Pricing', exact: true })

  await expect(pricing).toBeHidden()
  await menu.click()
  await expect(menu).toHaveAttribute('aria-expanded', 'true')
  await expect(pricing).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')

  await menu.click()
  await pricing.click()
  await expect(page).toHaveURL(/\/pricing\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
})

test('a direct product fragment stays below the sticky header after refresh', async ({ page }) => {
  async function expectProductInView() {
    await expect.poll(() => page.evaluate(() => {
      const product = document.getElementById('product')
      if (!product) return false

      const top = product.getBoundingClientRect().top
      return top >= document.querySelector('header').getBoundingClientRect().bottom - 1 && top < innerHeight
    })).toBe(true)
  }

  await page.goto('/#product')
  await expectProductInView()
  await page.reload()
  await expectProductInView()
})

test('keeps Markets current on direct HTML and section visits', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/markets/index.html#crypto')
  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  await expect(nav.getByRole('link', { name: 'Markets', exact: true })).toHaveAttribute('aria-current', 'page')
  await expect(page.locator('#crypto')).toBeFocused()

  await nav.getByRole('button', { name: 'Markets links' }).click()
  await expect(nav.getByRole('link', { name: 'Crypto', exact: true })).toHaveAttribute('aria-current', 'location')
  await nav.getByRole('link', { name: 'Indices', exact: true }).click()
  await expect(page).toHaveURL(/\/markets\/#indices$/)
  await expect(page.locator('#indices')).toBeFocused()
  await page.goBack()
  await expect(page).toHaveURL(/\/markets\/index\.html#crypto$/)
})

const viewports = [
  ...[320, 360, 390, 430, 640, 768, 820, 1024, 1280, 1440, 1920, 2560, 3440].map((width) =>
    ({ width, height: 900 })),
  { width: 844, height: 390 },
  { width: 1180, height: 820 },
]

for (const viewport of viewports) {
  test(`fits the homepage at ${viewport.width} × ${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await page.evaluate(() => document.fonts.ready)

    const overflow = await page.evaluate(() => {
      if (document.documentElement.scrollWidth > window.innerWidth) return ['document']

      return [...document.querySelectorAll('h1, h2:not(.sr-only), h3, .market-item, .action, .device-preview')]
        .filter((element) => {
          const bounds = element.getBoundingClientRect()
          return bounds.width > 0 && (bounds.left < -1 || bounds.right > window.innerWidth + 1 ||
            element.clientWidth > 0 && element.scrollWidth > element.clientWidth + 2)
        })
        .map((element) => element.textContent.trim())
    })
    expect(overflow).toEqual([])

    const mobileToggle = page.getByRole('button', { name: 'Menu', exact: true })
    if (viewport.width < 992) await expect(mobileToggle).toBeVisible()
    else await expect(mobileToggle).toBeHidden()
  })
}

const publicRoutes = [
  { path: '/product/', title: 'See the factors behind the market.', cards: 4 },
  { path: '/markets/', title: 'A roadmap for multi-asset market intelligence.', cards: 5 },
  { path: '/how-it-works/', title: 'From raw data to clearer understanding.', cards: 4 },
  { path: '/pricing/', title: 'Access options are being finalized.', cards: 2 },
  { path: '/partnerships/', title: 'Build financial understanding together.', cards: 4 },
]

for (const route of publicRoutes) {
  test(`loads and refreshes ${route.path} as a standalone page`, async ({ page }) => {
    const response = await page.goto(route.path)
    expect(response?.ok()).toBe(true)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(route.title)
    await expect(page.locator('.detail-card-grid .detail-card')).toHaveCount(route.cards)
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow')
    await expect(page.getByRole('contentinfo')).toBeVisible()

    await page.reload()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(route.title)
  })
}
