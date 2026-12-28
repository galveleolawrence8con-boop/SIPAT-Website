import { test, expect } from '@playwright/test'

const menu = (page) => page.getByRole('button', { name: 'Menu', exact: true })
const disclosure = (page, name) => page.getByRole('button', { name: name + ' links' })

test('only the matching primary route is emphasized on How It Works', async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/how-it-works/index.html')
    if (width < 992) await menu(page).click()

    const current = page.locator('.nav-link-row > a:is([aria-current], [data-current])')
    await expect(current).toHaveCount(1)
    await expect(current).toHaveText('How It Works')
    await expect(current).toHaveAttribute('aria-current', 'page')
    await disclosure(page, 'Product').click()
    await expect(page.locator('#nav-product [aria-current="location"]')).toHaveText('How It Works')
  }
})

test('unavailable account links retain descriptions without visible status copy in the header', async ({ page }) => {
  await page.goto('/')
  for (const width of [991, 992, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 })
    if (width < 992) await menu(page).click()
    const accounts = page.locator('.nav-actions')
    const note = accounts.getByText('Member access pending')
    await expect(note).toHaveCSS('clip-path', 'inset(50%)')
    for (const name of ['Sign In', 'Get Started']) {
      const link = accounts.getByRole('link', { name })
      await expect(link).toBeInViewport({ ratio: 1 })
      await expect(link).toHaveAttribute('aria-disabled', 'true')
      await expect(link).toHaveAccessibleDescription('Member access pending')
      await expect(link).not.toHaveAttribute('href')
    }
  }
})

test('Pricing keeps its fragment focus indicator and a visible access notice', async ({ page }) => {
  await page.goto('/pricing/')
  const hero = page.locator('#top')
  await expect(hero).toHaveCSS('outline-style', 'none')
  await expect(page.getByRole('main').getByText('Member access pending')).toBeVisible()
  await page.goto('/pricing/#top')
  await expect(hero).toBeFocused()
  await expect(hero).toHaveCSS('outline-style', 'solid')
  await expect(page.getByRole('link', { name: 'View subscription plans' }))
    .toHaveAccessibleDescription('Pricing, billing terms and plan inclusions will be published after approval.')
})

test('the Pricing heading keeps its height while the brand font loads', async ({ page }) => {
  await page.goto('/pricing/')
  await page.evaluate(() => document.fonts.ready)
  const heading = page.getByRole('heading', { level: 1 })
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    const heights = await heading.evaluate((element) => {
      const loaded = element.getBoundingClientRect().height
      element.style.fontFamily = 'system-ui, sans-serif'
      const fallback = element.getBoundingClientRect().height
      element.style.removeProperty('font-family')
      return { loaded, fallback }
    })
    expect(heights.fallback, `Heading height at ${width}px`).toBeCloseTo(heights.loaded)
  }
})

test('keyboard focus fits inside the first and last dropdown rows', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.goto('/')
  for (const name of ['Product', 'Markets']) {
    const button = disclosure(page, name)
    await button.focus()
    await page.keyboard.press('Enter')
    const links = page.locator('.nav-submenu[data-open="true"] a')
    await expect(links.first()).toBeVisible()
    for (const link of await links.all()) {
      await page.keyboard.press('Tab')
      await expect(link).toBeFocused()
      await expect(link).toBeInViewport({ ratio: 1 })
      expect(await link.evaluate((el) => {
        const style = getComputedStyle(el)
        const width = parseFloat(style.outlineWidth)
        return width >= 2 && width + parseFloat(style.outlineOffset) <= 0
      })).toBe(true)
    }
    await page.keyboard.press('Escape')
    await expect(button).toBeFocused()
  }
})

test('desktop dropdowns open on hover and close when the pointer leaves', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.goto('/')

  const product = page.locator('.nav-item').filter({ has: disclosure(page, 'Product') })
  const button = disclosure(page, 'Product')
  const submenu = page.locator('#nav-product')

  await product.hover()
  await expect(button).toHaveAttribute('aria-expanded', 'true')
  await expect(submenu).toBeVisible()

  await page.locator('.site-header .brand').hover()
  await expect(button).toHaveAttribute('aria-expanded', 'false')
  await expect(submenu).toBeHidden()
})

test('enlarging text switches to a usable compact menu and preserves keyboard focus', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 })
  await page.goto('/')
  const product = page.locator('.nav-link-row > a[href="/product/"]')
  await product.focus()
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
  await expect(menu(page)).toBeFocused()
  for (const width of [1024, 390, 320]) {
    await page.setViewportSize({ width, height: 640 })
    await menu(page).click()
    await expect(product).toBeVisible()
    await expect(page.locator('.nav-menu')).not.toHaveAttribute('inert')
    expect(await page.evaluate(() => [document.documentElement, document.querySelector('.nav-menu')]
      .every(el => el.scrollWidth <= el.clientWidth))).toBe(true)
    await page.keyboard.press('Escape')
    await expect(menu(page)).toBeFocused()
  }
  await page.setViewportSize({ width: 1024, height: 768 })
  await page.evaluate(() => { document.documentElement.style.fontSize = '' })
  await expect(product).toBeFocused()
})

test('market jump links fit their columns across the tablet layout change', async ({ page }) => {
  await page.goto('/markets/')
  await page.evaluate(() => document.fonts.ready)
  const links = page.locator('.market-index a')
  await expect(links).toHaveCount(5)
  for (const width of [736, 782, 800, 820, 863, 864]) {
    await page.setViewportSize({ width, height: 768 })
    const fits = await links.evaluateAll(anchors => anchors.every(anchor => {
      const box = anchor.getBoundingClientRect()
      const cell = anchor.parentElement.getBoundingClientRect()
      const text = document.createRange()
      text.selectNodeContents(anchor.lastChild)
      return box.left >= cell.left && box.right <= cell.right && box.height >= 44 && text.getClientRects().length === 1
    }))
    expect(fits, `Market links at ${width}px`).toBe(true)
  }
})

test('footer link groups stay aligned at narrow and tablet widths', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  const groups = page.locator('.footer-links > div')
  await expect(groups).toHaveCount(3)
  for (const width of [320, 384, 385, 467, 480, 768, 820]) {
    await page.setViewportSize({ width, height: 900 })
    const tops = await groups.evaluateAll(items => items.map(item => item.querySelector('a').getBoundingClientRect().top))
    expect(tops[1]).toBeCloseTo(tops[0])
    if (width < 768) expect(tops[2]).toBeGreaterThan(tops[0])
    else expect(tops[2]).toBeCloseTo(tops[0])
  }
})

test('phone-specific page actions focus their destinations', async ({ page }) => {
  for (const [route, action, target] of [
    ['how-it-works', 'Follow the workflow', 'workflow-steps'],
    ['pricing', 'Compare access options', 'access-options'],
  ]) {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(`/${route}/`)
    const link = page.getByRole('link', { name: action, exact: true })
    await expect(link).toBeInViewport()
    await link.click()
    await expect(page).toHaveURL(`/${route}/#${target}`)
    await expect(page.locator(`#${target}`)).toBeFocused()

    await page.setViewportSize({ width: 768, height: 1024 })
    await expect(link).toBeHidden()
  }
})

test.describe('touch disclosures', () => {
  test.use({ hasTouch: true, reducedMotion: 'no-preference' })

  test('restores menu focus after a backdrop tap or the Close button', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    const panel = page.locator('#primary-menu')
    const product = panel.getByRole('link', { name: 'Product', exact: true })

    await menu(page).tap()
    await product.focus()
    await page.locator('.menu-toggle').tap()
    await expect(menu(page)).toBeFocused()
    await expect(panel).toHaveAttribute('inert', '')

    await menu(page).tap()
    await product.focus()
    await page.touchscreen.tap(12, 830)
    await expect(menu(page)).toBeFocused()
    await expect(panel).toHaveAttribute('inert', '')
  })

  for (const [width, height] of [[390, 844], [768, 1024], [844, 390]]) {
    test(`switches from Product to Markets on the first tap at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height })
      await page.goto('/how-it-works/')
      await menu(page).tap()
      const product = disclosure(page, 'Product')
      const markets = disclosure(page, 'Markets')
      await product.tap()
      await expect(product).toHaveAttribute('aria-expanded', 'true')
      await markets.tap()
      await expect(markets).toHaveAttribute('aria-expanded', 'true')
      await expect(product).toHaveAttribute('aria-expanded', 'false')
      await page.locator('#nav-markets').getByText('Equities').tap()
      await expect(page.locator('#equities')).toBeFocused()
      await expect(menu(page)).toHaveAttribute('aria-expanded', 'false')
    })
  }

  test('links below an open submenu navigate on the first tap', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    for (const [group, path] of [['Product', 'markets'], ['Product', 'pricing'], ['Markets', 'pricing'], ['Markets', 'partnerships']]) {
      await page.goto('/how-it-works/')
      await menu(page).tap()
      await disclosure(page, group).tap()
      await expect(disclosure(page, group)).toHaveAttribute('aria-expanded', 'true')
      await page.locator(`.nav-link-row > a[href="/${path}/"]`).tap()
      await expect(page).toHaveURL('/' + path + '/')
      await expect(menu(page)).toHaveAttribute('aria-expanded', 'false')
    }
  })
})
