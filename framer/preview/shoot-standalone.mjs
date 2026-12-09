import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'

const out = join(tmpdir(), 'aurum-framer')
await mkdir(out, { recursive: true })

const browser = await chromium.launch()
const failures = []
const consoleErrors = []

for (const section of ['standalone-home', 'standalone-order', 'standalone-product']) {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } })
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(`${section}@${width}: ${msg.text()}`)
    })
    page.on('pageerror', (error) => consoleErrors.push(`${section}@${width}: ${error.message}`))
    await page.goto(`http://localhost:5174/framer/preview/index.html?section=${section}`, {
      waitUntil: 'networkidle',
    })
    await page.waitForTimeout(1600)
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    if (overflow > 1) failures.push(`${section}@${width}: ${overflow}px horizontal overflow`)
    await page.screenshot({ path: join(out, `${section}-${width}.png`), fullPage: true })
    await page.close()
  }
}

await browser.close()

console.log(failures.length ? `FAIL\n${failures.join('\n')}` : 'standalone: no overflow')
console.log(consoleErrors.length ? `console errors:\n${consoleErrors.join('\n')}` : 'standalone: console clean')
