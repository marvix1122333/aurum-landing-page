import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'

const out = join(process.env.TEMP || '.', 'opencode', 'aurum-framer')
await mkdir(out, { recursive: true })

const browser = await chromium.launch()
const failures = []

async function open(section, width = 1440) {
  const page = await browser.newPage({ viewport: { width, height: 900 } })
  page.on('pageerror', (error) => failures.push(`${section} @ ${width}: ${error.message}`))
  await page.goto(`http://localhost:5174/framer/preview/index.html?section=${section}`, {
    waitUntil: 'networkidle',
  })
  await page.waitForTimeout(1600)
  return page
}

// 1. Grid filtering widens the closing tile when one piece would leave the row ragged.
{
  const page = await open('grid')
  await page.getByRole('tab', { name: 'Diamond-set' }).click()
  await page.waitForTimeout(900)
  const cells = await page.locator('.aurum-grid > *').count()
  if (cells !== 2) failures.push(`grid filter: expected 2 cells (1 piece + tile), found ${cells}`)
  const tileWidth = await page.locator('.aurum-grid__tile').evaluate((node) => node.getBoundingClientRect().width)
  const cardWidth = await page.locator('.aurum-card').first().evaluate((node) => node.getBoundingClientRect().width)
  if (tileWidth < cardWidth * 1.5) failures.push(`grid filter: tile did not widen (${tileWidth} vs ${cardWidth})`)
  await page.screenshot({ path: join(out, 'grid-filtered-1440.png'), fullPage: true })
  await page.close()
}

// 2. Mobile drawer opens from the header.
{
  const page = await open('header', 390)
  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.waitForTimeout(300)
  const expanded = await page.locator('.aurum-header__toggle').getAttribute('aria-expanded')
  const panel = await page.locator('#aurum-mobile-nav').isVisible()
  if (expanded !== 'true' || !panel) failures.push('header: mobile drawer did not open')
  await page.keyboard.press('Escape')
  await page.waitForTimeout(200)
  if (await page.locator('#aurum-mobile-nav').isVisible()) failures.push('header: Escape did not close the drawer')
  await page.screenshot({ path: join(out, 'header-open-390.png'), fullPage: true })
  await page.close()
}

// 3. The rail arrow advances the track.
{
  const page = await open('row')
  const before = await page.locator('.aurum-rail').evaluate((node) => node.scrollLeft)
  await page.getByRole('button', { name: 'Next pieces' }).click()
  await page.waitForTimeout(900)
  const after = await page.locator('.aurum-rail').evaluate((node) => node.scrollLeft)
  if (after <= before) failures.push(`row: next arrow did not scroll (${before} → ${after})`)
  const cardRatio = await page.locator('.aurum-card__media').first().evaluate((node) => {
    const rect = node.getBoundingClientRect()
    return rect.width / rect.height
  })
  if (Math.abs(cardRatio - 1.25) > 0.05) failures.push(`row: media should be 5:4, got ${cardRatio.toFixed(2)}`)
  await page.screenshot({ path: join(out, 'row-scrolled-1440.png'), fullPage: true })
  await page.close()
}

// 4. The gallery opens a full-screen view and Escape closes it.
{
  const page = await open('product-image')
  const main = page.locator('.aurum-gallery__main')
  await main.click()
  await page.waitForTimeout(500)
  const dialog = page.locator('.aurum-lightbox')
  if (!(await dialog.isVisible())) failures.push('product: lightbox did not open')
  await page.screenshot({ path: join(out, 'product-lightbox-1440.png'), fullPage: false })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(300)
  if (await page.locator('.aurum-lightbox').count()) failures.push('product: Escape did not close the lightbox')

  const thumbs = await page.locator('.aurum-gallery__thumb').count()
  if (thumbs !== 3) failures.push(`product: expected 3 thumbnails, found ${thumbs}`)
  await page.locator('.aurum-gallery__thumb').nth(1).click()
  await page.waitForTimeout(300)
  const active = await page.locator('.aurum-gallery__thumb').nth(1).getAttribute('data-active')
  if (active !== 'true') failures.push('product: thumbnail did not become active')
  await page.close()
}

// 5. The order flow confirms in place.
{
  const page = await open('order')
  await page.locator('input[autocomplete="name"]').fill('Alexandra Meier')
  await page.locator('input[type="email"]').fill('alexandra@example.com')
  await page.locator('input[autocomplete="street-address"]').fill('Rue du Rhône 12')
  await page.locator('input[autocomplete="address-level2"]').fill('Geneva')
  await page.locator('input[autocomplete="postal-code"]').fill('1204')
  await page.getByRole('button', { name: /Place reservation/ }).click()
  await page.waitForTimeout(700)
  const receipt = await page.locator('.aurum-receipt').isVisible()
  if (!receipt) failures.push('order: receipt did not render')
  const reference = await page.locator('.aurum-receipt__ref').textContent()
  if (!reference?.startsWith('AU-')) failures.push(`order: bad reference ${reference}`)
  await page.screenshot({ path: join(out, 'order-receipt-1440.png'), fullPage: true })

  await page.setViewportSize({ width: 390, height: 900 })
  await page.waitForTimeout(400)
  await page.screenshot({ path: join(out, 'order-receipt-390.png'), fullPage: true })

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1)
  if (overflow) failures.push('order receipt: horizontal overflow')
  await page.close()
}

await browser.close()

if (failures.length) {
  console.log(failures.join('\n'))
  process.exitCode = 1
} else {
  console.log('interaction checks passed')
}
