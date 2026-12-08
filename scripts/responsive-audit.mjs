/**
 * Responsive audit for the AURUM site.
 *
 * Usage: node scripts/responsive-audit.mjs [baseUrl]
 *
 * Loads the main pages at every breakpoint we design for, scrolls each page to
 * the end (so in-view animations resolve), then checks that nothing makes the
 * document wider than the viewport. Full-page screenshots are written to
 * AUDIT_OUT (defaults to <tmp>/aurum-shots).
 *
 * Exits with code 1 when any viewport overflows, so it can gate CI.
 */
import { mkdir } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { chromium } from 'playwright'

const baseUrl = process.argv[2] ?? 'http://localhost:5173'
const outDir = process.env.AUDIT_OUT ?? path.join(os.tmpdir(), 'aurum-shots')
const widths = [320, 375, 414, 768, 1024, 1280, 1440, 1920]
const pages = [
  { name: 'home', path: '/' },
  { name: 'collection', path: '/collection' },
  {
    name: 'collection-filter',
    path: '/collection?brand=Rolex&material=Diamond-set&price=20k-40k&sort=discount',
  },
  { name: 'watch', path: '/watch/rose-gold-black-dial-minimalist' },
  { name: 'order', path: '/watch/rose-gold-black-dial-minimalist/order' },
]

await mkdir(outDir, { recursive: true })

const browser = await chromium.launch()
const failures = []

for (const viewport of pages) {
  for (const width of widths) {
    const page = await browser.newPage({
      viewport: { width, height: width < 768 ? 812 : 1000 },
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
    })

    await page.goto(baseUrl + viewport.path, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)

    /* Walk the page so whileInView elements mount in their final state. */
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.8
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y)
        await new Promise((resolve) => setTimeout(resolve, 60))
      }
      window.scrollTo(0, document.body.scrollHeight)
    })
    await page.waitForTimeout(500)
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.waitForTimeout(150)

    const result = await page.evaluate(() => {
      const doc = document.documentElement
      const body = document.body

      /* Lift the global guard so genuine overflow is measurable. */
      const previousHtmlOverflow = doc.style.overflowX
      const previousBodyOverflow = body.style.overflowX
      doc.style.overflowX = 'visible'
      body.style.overflowX = 'visible'
      void doc.offsetWidth

      const viewportWidth = doc.clientWidth
      const offenders = []

      for (const element of document.querySelectorAll('body *')) {
        const style = getComputedStyle(element)
        if (style.position === 'fixed' || style.display === 'none') continue
        if (style.visibility === 'hidden' || Number(style.opacity) === 0) continue

        const rect = element.getBoundingClientRect()
        if (rect.width === 0 || rect.height === 0) continue

        /* Ignore anything already clipped by an ancestor. */
        let clipped = false
        for (let parent = element.parentElement; parent; parent = parent.parentElement) {
          const parentStyle = getComputedStyle(parent)
          if (/hidden|clip/.test(parentStyle.overflowX)) {
            clipped = true
            break
          }
        }
        if (clipped) continue

        if (rect.right > viewportWidth + 1 || rect.left < -1) {
          offenders.push({
            tag: element.tagName.toLowerCase(),
            className: String(element.className).slice(0, 80),
            left: Math.round(rect.left),
            right: Math.round(rect.right),
          })
        }
      }

      const result = {
        viewportWidth,
        scrollWidth: Math.max(doc.scrollWidth, body.scrollWidth),
        offenders: offenders.slice(0, 6),
      }

      doc.style.overflowX = previousHtmlOverflow
      body.style.overflowX = previousBodyOverflow
      return result
    })

    const overflow = result.scrollWidth > result.viewportWidth + 1
    const label = `${viewport.name}-${width}`
    await page.screenshot({ path: path.join(outDir, `${label}.png`), fullPage: true })

    console.log(
      `${overflow ? 'FAIL' : 'ok  '} ${label.padEnd(12)} doc=${result.scrollWidth} vw=${result.viewportWidth}`,
    )
    if (result.offenders.length > 0) {
      for (const offender of result.offenders) {
        console.log(
          `       ${offender.tag}.${offender.className} [${offender.left}, ${offender.right}]`,
        )
      }
    }

    if (overflow) failures.push(label)
    await page.close()
  }
}

await browser.close()

if (failures.length > 0) {
  console.error(`\nHorizontal overflow at: ${failures.join(', ')}`)
  process.exit(1)
}

console.log(`\nAll ${widths.length * pages.length} checks passed. Screenshots: ${outDir}`)
