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

test('loads the homepage sections, transparent logo, favicon, and artwork', async ({ page, request }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('See What Matters.')
  await expect(page.getByRole('contentinfo')).toBeVisible()

  for (const id of sections) {
    await expect(page.locator(`main > section#${id}`)).toBeVisible()
  }

  const logo = page.getByRole('banner').getByRole('link', { name: 'SIPAT home' }).locator('img')
  const hero = page.locator('#top img')
  await expect.poll(() => hero.evaluate((image) => image.complete && image.naturalWidth > 0)).toBe(true)
  const showcase = page.locator('#product figure').getByRole('img', { name: /illustrative EUR\/USD/ })
  await showcase.scrollIntoViewIfNeeded()
  await expect.poll(() => showcase.evaluate((image) => image.complete && image.naturalWidth > 0)).toBe(true)
  await expect(page.locator('#product figcaption')).toHaveCount(0)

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

test('gives the desktop hero more vertical room without hiding mobile artwork', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const hero = page.locator('.hero')
  await expect.poll(() => hero.evaluate((element) => element.getBoundingClientRect().height)).toBeGreaterThan(580)
  await expect(hero.getByRole('link', { name: 'Explore SIPAT' })).toBeVisible()

  await page.setViewportSize({ width: 390, height: 844 })
  await expect(hero.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(hero.locator('.hero-media')).toBeVisible()
})

test('keeps mobile homepage tile text and spacing consistent', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1 })).toHaveCSS('font-size', '24px')
  await expect(page.getByRole('tabpanel', { name: 'Product Preview' }).getByRole('heading')).toHaveCSS('font-size', '16px')
  const metrics = await page.evaluate(() => {
    const textSelectors = [
      '.hero-description',
      '.market-item h3',
      '.market-item p',
      '.market-availability-note',
      '.customer-card h3',
      '.customer-card p',
      '.subscription-type h3',
      '.subscription-type p',
      '.pending-note',
    ]
    const fontSizes = textSelectors.map((selector) => getComputedStyle(document.querySelector(selector)).fontSize)
    const tiles = [...document.querySelectorAll('.market-item, .customer-card, .product-tab-panel:not([hidden])')]
    return {
      fontSizes,
      tilePadding: tiles.map((tile) => getComputedStyle(tile).padding),
      marketWidths: [...document.querySelectorAll('.market-item')].map((tile) => tile.getBoundingClientRect().width),
    }
  })

  expect(metrics.fontSizes).toEqual(Array(9).fill('16px'))
  expect(new Set(metrics.tilePadding).size).toBe(1)
  expect(metrics.tilePadding[0]).toBe('12px')
  expect(metrics.marketWidths[0]).toBeGreaterThan(metrics.marketWidths[1])
  expect(new Set(metrics.marketWidths.slice(1).map(Math.round)).size).toBe(1)
})

test('mobile header actions and product showcase tabs are accessible and usable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')

  const header = page.getByRole('banner')
  expect(Math.round((await header.boundingBox()).height)).toBe(56)

  const menuButton = header.getByRole('button', { name: 'Menu', exact: true })
  const menuBounds = await menuButton.boundingBox()
  expect(menuBounds.width).toBe(44)
  expect(menuBounds.height).toBe(44)

  const signIn = header.getByRole('link', { name: 'Sign In', exact: true })
  await expect(signIn).toBeVisible()
  await expect(signIn).toHaveAttribute('aria-disabled', 'true')
  const signInBounds = await signIn.boundingBox()
  expect(signInBounds.width).toBeGreaterThanOrEqual(44)
  expect(signInBounds.height).toBeGreaterThanOrEqual(44)
  expect(signInBounds.x + signInBounds.width).toBeLessThan(menuBounds.x)
  await menuButton.click()
  await expect(signIn).toHaveCount(1)
  await expect(signIn).toHaveAccessibleDescription('Member access pending')
  await expect(header.locator('.nav-account-status')).toHaveCSS('clip-path', 'none')
  await page.keyboard.press('Escape')

  const tabs = page.getByRole('tablist', { name: 'Product showcase views' })
  const previewTab = tabs.getByRole('tab', { name: 'Product Preview' })
  await expect(previewTab).toHaveAttribute('aria-selected', 'true')
  await previewTab.focus()
  await page.keyboard.press('ArrowDown')
  await expect(previewTab).toHaveAttribute('aria-selected', 'true')
  await page.keyboard.press('ArrowRight')
  await expect(tabs.getByRole('tab', { name: 'Forex Scanner' })).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tabpanel', { name: 'Forex Scanner' })).toContainText('Major pairs')
  await page.keyboard.press('ArrowRight')
  await expect(tabs.getByRole('tab', { name: 'Factor Detail' })).toHaveAttribute('aria-selected', 'true')
  const factorPanel = page.getByRole('tabpanel', { name: 'Factor Detail' })
  await expect(factorPanel.getByRole('listitem')).toHaveCount(5)
  await expect(factorPanel).toContainText('Economic context')
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 })
    const tabBar = await tabs.boundingBox()
    const scrollWidths = await tabs.evaluate((element) => [element.clientWidth, element.scrollWidth])
    expect(scrollWidths[1]).toBeLessThanOrEqual(scrollWidths[0])
    expect(tabBar.width).toBeGreaterThan(0)
  }
})

test('keeps mobile quick navigation floating, active, and visible while scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')

  const dock = page.getByRole('navigation', { name: 'Quick navigation' })
  await expect(dock).toBeVisible()
  await expect(dock.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')

  const bounds = await dock.boundingBox()
  expect(bounds.x).toBeGreaterThan(0)
  expect(bounds.x + bounds.width).toBeLessThan(390)
  expect(bounds.y + bounds.height).toBeLessThan(844)
  await page.locator('footer').scrollIntoViewIfNeeded()
  await expect(dock).toBeVisible()
})

test('keeps the primary hero action fully visible on short landscape phones', async ({ browser }) => {
  const page = await browser.newPage({ hasTouch: true, isMobile: true, reducedMotion: 'reduce' })
  try {
    for (const [width, height] of [[667, 375], [844, 390], [932, 430]]) {
      await page.setViewportSize({ width, height })
      await page.goto('/')
      await page.evaluate(() => document.fonts.ready)
      await expect(page.locator('#top').getByRole('link', { name: 'Explore SIPAT' })).toBeInViewport({ ratio: 1 })
    }
  } finally {
    await page.close()
  }
})

test('makes the initial Forex focus and planned markets clear on the homepage', async ({ page }) => {
  await page.goto('/')
  const markets = page.locator('#markets')

  await expect(markets.locator('#forex .market-status')).toHaveText('Initial focus')
  for (const id of ['equities', 'indices', 'commodities', 'crypto']) {
    await expect(markets.locator(`#${id} .market-status`)).toHaveText('Planned')
  }
  await expect(markets.getByText(/Forex is SIPAT’s initial market focus.*timing and instrument availability are pending/)).toBeVisible()
  await expect(markets.locator('a')).toHaveCount(0)
})

test('positions homepage content as research and states access status', async ({ page }) => {
  await page.goto('/')

  await expect(page.locator('.hero-description')).toContainText('assess the evidence and make your own decisions')
  await expect(page.getByRole('heading', { name: 'A clearer view of market factors.' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Market context for every level of experience' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Access options are being finalized' })).toBeVisible()
  await expect(page.getByText('Member access is not open yet. Check access options for updates as details are confirmed.')).toBeVisible()
})

test('scales the product artwork and audience cards with the available space', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 })
  await page.goto('/')
  const showcase = page.locator('#product')
  const figure = showcase.locator('.product-scene')
  const artwork = figure.getByRole('img')
  const title = showcase.getByRole('heading', { level: 2 })
  const cards = page.locator('#customers .customer-card')
  const first = cards.first()
  const last = cards.last()

  await expect(first).toHaveCSS('background-image', /^linear-gradient/)
  await artwork.scrollIntoViewIfNeeded()
  await expect.poll(() => artwork.evaluate((image) => image.currentSrc)).toContain('product-scene-')
  const desktop = await figure.boundingBox()
  expect(desktop?.width).toBe(1024)
  expect((await title.boundingBox())?.y).toBeLessThan(desktop.y + desktop.height)
  expect((await first.boundingBox())?.y).toBe((await last.boundingBox())?.y)

  await page.setViewportSize({ width: 320, height: 568 })
  await expect.poll(() => artwork.evaluate((image) => image.currentSrc)).toContain('product-showcase-')
  const mobile = await figure.boundingBox()
  expect(mobile?.width).toBe(320)
  expect(mobile.y).toBeGreaterThan((await title.boundingBox())?.y)
  expect((await last.boundingBox())?.y).toBeGreaterThan((await first.boundingBox())?.y)
  await expectLayoutToFit(page, '320px showcase and audience')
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
  // WebKit may leave focus on the document after a pointer click on a button.
  await page.evaluate(() => { document.activeElement.blur() })
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')

  await menu.click()
  await pricing.click()
  await expect(page).toHaveURL(/\/pricing\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
})

test('keeps keyboard focus in navigation when switching layouts', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  const menu = nav.locator('button[aria-controls="primary-menu"]')
  const product = nav.getByRole('link', { name: 'Product', exact: true })

  await menu.focus()
  await page.keyboard.press('Enter')
  await page.setViewportSize({ width: 1280, height: 720 })
  await expect(product).toBeFocused()
  await page.setViewportSize({ width: 390, height: 844 })
  await expect(menu).toBeFocused()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
})

test('focuses homepage previews from legacy fragments and browser history', async ({ page }) => {
  await page.goto('/#audience')
  await expect(page.locator('#customers')).toBeFocused()
  await page.locator('footer').getByRole('link', { name: 'SIPAT home' }).focus()
  await page.evaluate(() => { window.location.hash = 'pricing' })
  await expect(page.locator('#subscriptions')).toBeFocused()
  await page.goBack()
  await expect(page.locator('#customers')).toBeFocused()
})

test('links the product and workflow previews to their detail pages', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: "Explore SIPAT's research tools" }).click()
  await expect(page).toHaveURL(/\/product\/$/)
  await page.goBack()
  await page.getByRole('link', { name: 'Explore the methodology' }).click()
  await expect(page).toHaveURL(/\/how-it-works\/$/)
})

test('a direct product fragment stays below the sticky header after fonts load', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 })

  async function expectProductInView() {
    await expect.poll(() => page.evaluate(() => {
      const product = document.getElementById('product')
      if (!product) return false

      const top = product.getBoundingClientRect().top
      return top >= document.querySelector('header').getBoundingClientRect().bottom - 1 && top < innerHeight
    })).toBe(true)
  }

  for (const navigate of [
    () => page.goto('/#product', { waitUntil: 'domcontentloaded' }),
    () => page.reload({ waitUntil: 'domcontentloaded' }),
  ]) {
    let releaseFont
    const fontReady = new Promise((resolve) => { releaseFont = resolve })
    const fontPattern = '**/space-grotesk-*.woff2'
    async function holdFont(route) {
      await fontReady
      await route.continue()
    }

    await page.route(fontPattern, holdFont)
    try {
      await navigate()
      await expect(page.locator('#product')).toBeFocused()
      releaseFont()
      await page.evaluate(() => document.fonts.ready)
      await expectProductInView()
    } finally {
      releaseFont()
      await page.unroute(fontPattern, holdFont)
    }
  }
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
  ...[320, 360, 375, 390, 414, 430, 640, 768, 820, 1024, 1180, 1280, 1366, 1440, 1536, 1920, 2560, 3440].map((width) =>
    ({ width, height: 900 })),
  { width: 844, height: 390 },
  { width: 1180, height: 820 },
  { width: 1024, height: 540 },
]

async function expectLayoutToFit(page, label) {
  await page.evaluate(() => document.fonts.ready)
  const overflow = await page.evaluate(() => {
      if (document.documentElement.scrollWidth > window.innerWidth) return ['document']

      return [...document.querySelectorAll('h1, h2:not(.sr-only), h3, .market-item, .action, .device-preview, .editorial-list li, .method-steps li, .access-options article, .nav-link-row')]
        .filter((element) => {
          const bounds = element.getBoundingClientRect()
          return bounds.width > 0 && (bounds.left < -1 || bounds.right > window.innerWidth + 1 ||
            element.clientWidth > 0 && element.scrollWidth > element.clientWidth + 2)
        })
        .map((element) => element.textContent.trim())
  })
  expect(overflow, label).toEqual([])
}

for (const viewport of viewports) {
  test(`fits the homepage at ${viewport.width} × ${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expectLayoutToFit(page, '/')

    const mobileToggle = page.getByRole('button', { name: 'Menu', exact: true })
    if (viewport.width < 992) await expect(mobileToggle).toBeVisible()
    else await expect(mobileToggle).toBeHidden()
  })
}

const publicRoutes = [
  { path: '/product/', title: 'See the factors behind the market.', label: 'Product', section: 'Five perspectives on a market' },
  { path: '/markets/', title: 'A roadmap for multi-asset market intelligence.', label: 'Markets', section: 'Expansion roadmap' },
  { path: '/how-it-works/', title: 'From raw data to clearer understanding.', label: 'How It Works', section: 'The intelligence workflow' },
  { path: '/pricing/', title: 'Access options are being finalized.', label: 'Pricing', section: 'Compare access options' },
  { path: '/partnerships/', title: 'Build financial understanding together.', label: 'Partnerships', section: 'Who SIPAT could work with' },
]

for (const route of publicRoutes) {
  test(`loads and refreshes ${route.path} as a standalone page`, async ({ page, request }) => {
    const entry = await request.get(`${route.path}index.html`)
    expect(entry.ok()).toBe(true)
    expect(await entry.text()).not.toContain('<title>SIPAT — See What Matters | Financial Market Intelligence</title>')
    const response = await page.goto(route.path)
    expect(response?.ok()).toBe(true)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(route.title)
    await expect(page).toHaveTitle(new RegExp(`^${route.label} \\| SIPAT`))
    await expect(page.getByRole('region', { name: route.section })).toBeVisible()
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow')
    await expect(page.getByRole('contentinfo')).toBeVisible()

    await page.reload()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(route.title)
  })

  test(`fits every viewport on ${route.path}`, async ({ page }) => {
    test.setTimeout(60_000)
    await page.goto(route.path)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(route.title)
    for (const viewport of viewports) {
      await page.setViewportSize(viewport)
      await expectLayoutToFit(page, `${route.path} at ${viewport.width} × ${viewport.height}`)
    }
  })
}

for (const [label, width, scale, candidate] of [
  ['mobile', 390, 1, 'mobile-420'],
  ['high density mobile', 390, 2, 'mobile-840'],
  ['laptop', 1440, 1, '1200'],
]) {
  test(`preloads one correct hero candidate on ${label}`, async ({ browser }) => {
    const page = await browser.newPage({ viewport: { width, height: 850 }, deviceScaleFactor: scale })
    try {
      await page.goto('/')
      const hero = page.locator('.hero-media img')
      const current = await hero.evaluate(async (image) => {
        await image.decode()
        return image.currentSrc
      })
      expect(current).toContain(`hero-research-${candidate}-`)
      const requests = await page.evaluate(() => performance.getEntriesByType('resource')
        .map((entry) => entry.name).filter((url) => url.includes('hero-research-')))
      expect(requests).toEqual([current])
    } finally {
      await page.close()
    }
  })
}

test('loads one prioritized device image on Product', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/product/')
  const art = page.locator('.detail-hero figure img')
  await expect(art).toHaveAttribute('fetchpriority', 'high')
  await expect(page.locator('.detail-hero figcaption')).toHaveCount(0)
  const current = await art.evaluate(async (image) => {
    await image.decode()
    return image.currentSrc
  })
  expect(current).toContain('product-showcase-640-')
  const candidates = await page.evaluate(() => performance.getEntriesByType('resource')
    .map((entry) => entry.name).filter((url) => url.includes('product-showcase-')))
  expect(candidates).toEqual([current])
})

test('keeps the short landscape menu usable with reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 })
  await page.goto('/')
  const menu = page.getByRole('button', { name: 'Menu', exact: true })
  await menu.focus()
  await page.keyboard.press('Enter')
  const panel = page.locator('#primary-menu')
  await expect(panel).toHaveCSS('transition-duration', '0s')
  await expect(page.locator('.hero-copy')).toHaveCSS('animation-name', 'none')
  await expect(page.locator('html')).toHaveCSS('overflow-y', 'hidden')
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('button', { name: 'Markets links' }).click()
  await panel.getByRole('link', { name: 'Crypto', exact: true }).focus()
  await expect(panel.getByRole('link', { name: 'Crypto', exact: true })).toBeInViewport()
  await page.keyboard.press('Escape')
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(page.locator('html')).not.toHaveCSS('overflow-y', 'hidden')
})

test('supports touch navigation and preserves enlarged-text reflow', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true })
  try {
    await page.goto('/')
    await page.getByRole('button', { name: 'Menu' }).tap()
    await page.getByRole('button', { name: 'Markets links' }).tap()
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Forex' }).tap()
    await expect(page).toHaveURL(/\/markets\/#forex$/)
    await expect(page.locator('#forex')).toBeFocused()

    await page.setViewportSize({ width: 632, height: 402 })
    for (const path of ['/', ...publicRoutes.map((route) => route.path)]) {
      await page.goto(path)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
      await expectLayoutToFit(page, path)
    }
  } finally {
    await page.close()
  }
})

test('focuses market targets from the index and footer and on history traversal', async ({ page }) => {
  await page.goto('/markets/')
  const index = page.getByRole('navigation', { name: 'Jump to a market' })
  await index.getByRole('link', { name: 'Equities' }).click()
  await expect(page.locator('#equities')).toBeFocused()
  await expect(page.locator('#equities')).toHaveCSS('outline-style', 'none')
  await page.getByRole('contentinfo').getByRole('link', { name: 'Crypto' }).click()
  await expect(page.locator('#crypto')).toBeFocused()
  await expect(page.locator('#crypto')).toHaveCSS('outline-style', 'none')
  await page.goBack()
  await expect(page.locator('#equities')).toBeFocused()
  await page.goForward()
  await expect(page.locator('#crypto')).toBeFocused()
  await page.reload()
  await expect(page.locator('#crypto')).toBeFocused()

  await page.goto('/markets/')
  const cryptoLink = page.getByRole('navigation', { name: 'Jump to a market' }).getByRole('link', { name: 'Crypto' })
  await cryptoLink.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#crypto')).toBeFocused()
  await expect(page.locator('#crypto')).toHaveCSS('outline-style', 'solid')
})

test('presents confirmed navigation and clearly states pending commercial actions', async ({ page }) => {
  await page.goto('/pricing/')
  await expect(page.getByRole('link', { name: 'View subscription plans' })).toHaveAttribute('aria-disabled', 'true')
  await expect(page.getByRole('link', { name: 'View subscription plans' })).toHaveAccessibleDescription(/after approval/)
  await page.getByRole('link', { name: 'Institutional access', exact: true }).click()
  await expect(page).toHaveURL(/\/partnerships\/$/)
  await expect(page.getByRole('link', { name: 'Inquire about partnerships' })).toHaveAttribute('aria-disabled', 'true')
  await expect(page.getByRole('link', { name: 'Inquire about partnerships' })).toHaveAccessibleDescription(/once it is available/)
  await expect(page.getByRole('link', { name: 'Get Started' })).toHaveAttribute('aria-disabled', 'true')
})

test('keeps market coverage informational and links to access and product information', async ({ page }) => {
  await page.goto('/')
  const marketItems = page.locator('.market-grid .market-item')
  await expect(marketItems).toHaveCount(5)
  await expect(page.locator('#forex h3')).toHaveText('Forex')
  await expect(page.locator('#forex p')).toHaveText('Major, Minor, Exotic')
  await expect(page.locator('#equities p')).toHaveText('Local & Global Stocks')
  await expect(page.locator('#indices p')).toHaveText('Global Market Indices')
  await expect(page.locator('#commodities p')).toHaveText('Gold, Oil, Metals & More')
  await expect(page.locator('#crypto p')).toHaveText('Major Digital Assets')
  await expect(marketItems.locator('a')).toHaveCount(0)
  await expect(page.locator('.market-status')).toHaveCount(5)
  await expect(page.locator('.market-availability-note')).toBeVisible()

  await page.getByRole('link', { name: 'View access options' }).click()
  await expect(page).toHaveURL(/\/pricing\/$/)
  await page.getByRole('link', { name: 'Institutional access' }).click()
  await expect(page).toHaveURL(/\/partnerships\/$/)
  await page.getByRole('link', { name: 'Explore the product' }).click()
  await expect(page).toHaveURL(/\/product\/$/)
  const art = page.locator('.detail-hero figure img')
  await expect(art).toHaveAttribute('loading', 'eager')
  await expect.poll(() => art.evaluate((image) => image.complete && image.naturalWidth > 0)).toBe(true)
  await expect(page.getByRole('link', { name: 'Sign In' })).toHaveAttribute('aria-disabled', 'true')
})

test('centers workflow steps on wide screens and keeps their copy left-aligned on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/how-it-works/')
  const steps = page.locator('.method-steps .workflow-step')
  await expect(steps).toHaveCount(4)

  const centered = await steps.evaluateAll((items) => items.every((item) => {
    const itemBounds = item.getBoundingClientRect()
    const iconBounds = item.querySelector('.workflow-symbol').getBoundingClientRect()
    return Math.abs((itemBounds.left + itemBounds.right) / 2 -
      (iconBounds.left + iconBounds.right) / 2) < 1
  }))
  expect(centered).toBe(true)
  await expect(steps.first()).toHaveCSS('text-align', 'center')

  await page.setViewportSize({ width: 390, height: 844 })
  await expect(steps.first()).toHaveCSS('text-align', 'left')
})
