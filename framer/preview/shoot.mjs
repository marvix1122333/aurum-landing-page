import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'

const out = join(process.env.TEMP || '.', 'opencode', 'aurum-framer')
await mkdir(out, { recursive: true })

const sections = [
  'hero',
  'ticker',
  'row',
  'grid',
  'craft',
  'stats',
  'quote',
  'header',
  'footer',
  'product',
  'order',
  'home',
]

const widths = [1440, 390]
const browser = await chromium.launch()
const failures = []

for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: 900 } })
  page.on('console', (message) => {
    if (message.type() === 'error') failures.push(`${width}px console: ${message.text()}`)
  })
  page.on('pageerror', (error) => failures.push(`${width}px pageerror: ${error.message}`))

  for (const section of sections) {
    await page.goto(`http://localhost:5174/framer/preview/index.html?section=${section}`, {
      waitUntil: 'networkidle',
    })
    await page.waitForTimeout(1800)

    if (section === 'home') {
      await page.evaluate(async () => {
        const step = window.innerHeight * 0.7
        for (let y = 0; y < document.body.scrollHeight; y += step) {
          window.scrollTo(0, y)
          await new Promise((resolve) => setTimeout(resolve, 120))
        }
        window.scrollTo(0, 0)
      })
      await page.waitForTimeout(1200)
    }

    const overflow = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
    }))
    if (overflow.scroll > overflow.client + 1) {
      failures.push(`${section} @ ${width}px: overflow ${overflow.scroll} > ${overflow.client}`)
    }

    await page.screenshot({ path: join(out, `${section}-${width}.png`), fullPage: true })
  }

  await page.close()
}

await browser.close()

console.log(`shots: ${out}`)
if (failures.length) {
  console.log(failures.join('\n'))
  process.exitCode = 1
} else {
  console.log('no overflow or console errors')
}
