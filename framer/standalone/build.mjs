/**
 * Bundles every Framer section into a single self-contained .tsx file.
 *
 * The multi-file library in framer/ needs `AurumTheme.ts` + `kit.tsx` to exist
 * inside the Framer project first. These standalone builds inline both, so one
 * paste per section is enough — no imports between code files at all.
 *
 * Run with: npm run framer:standalone
 */

import { readdir, writeFile, mkdir, rm } from 'node:fs/promises'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { rolldown } from 'rolldown'

const here = dirname(fileURLToPath(import.meta.url))
const framerDir = join(here, '..')
const outDir = here

const EXTERNAL = [/^(framer|framer-motion|react|react-dom)(\/.*)?$/]

/** Framer reads these from the source text, so re-add them after bundling. */
const ANNOTATIONS = `// @ts-nocheck
/**
 * AURUM — standalone Framer code component.
 * Generated from framer/%s by framer/standalone/build.mjs.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */`

const entries = (await readdir(framerDir))
  .filter((name) => name.endsWith('.tsx') && name !== 'kit.tsx')
  .sort()

await rm(join(outDir, '*.tsx'), { force: true }).catch(() => {})

for (const name of entries) {
  const bundle = await rolldown({
    input: join(framerDir, name),
    external: EXTERNAL,
    transform: { jsx: 'preserve' },
    platform: 'browser',
  })

  const { output } = await bundle.generate({
    dir: outDir,
    format: 'es',
    entryFileNames: name,
    codeSplitting: false,
  })
  await bundle.close()

  const chunk = output.find((item) => item.type === 'chunk')
  if (!chunk) throw new Error(`No chunk generated for ${name}`)

  const body = chunk.code
    .replace(/^\/\/# sourceMappingURL=.*$/m, '')
    .replace(/^\s*import\s*["'][^"']+["'];?\s*$/gm, '')
    // Rolldown leaves unused control-schema values behind as a bare comma
    // expression; it is dead code, so drop it.
    .replace(/^ControlType(?:\$\d+)?\.[A-Za-z]+(?:,\s*ControlType(?:\$\d+)?\.[A-Za-z]+)*;$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

  const header = ANNOTATIONS.replace('%s', name)
  const target = join(outDir, name)
  await writeFile(target, `${header}\n\n${body}\n`, 'utf8')

  const imports = [...body.matchAll(/^import .* from ["']([^"']+)["']/gm)].map((m) => m[1])
  console.log(
    `${relative(framerDir, target).padEnd(28)} ${(body.length / 1024).toFixed(1)} kB  ` +
      (imports.length ? imports.join(', ') : 'no imports'),
  )
}

await mkdir(outDir, { recursive: true })
console.log('\nStandalone components written to framer/standalone/.')
