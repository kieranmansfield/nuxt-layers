import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vite-plus/test'

// Nitro skips auto-imports for files under node_modules, which is where every consumer
// loads these layers from. Server files must import them explicitly, and `h3` is
// out: Nuxt 5 on Nitro v3 ships h3 v2, while `nuxt/server` works on both.
const HELPERS = {
  'nuxt/server': [
    'createError',
    'defineEventHandler',
    'getQuery',
    'getRequestHeader',
    'getRequestIP',
    'getRequestURL',
    'getRouterParam',
    'readBody',
    'sendRedirect',
    'setResponseStatus',
    'useAppConfig',
    'useRuntimeConfig',
  ],
  nitropack: ['defineCachedFunction', 'defineNitroPlugin', 'useNitroApp', 'useStorage'],
}

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    if (name === 'node_modules' || name === '.nuxt') return []
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return walk(path)
    return path.includes('/server/') && path.endsWith('.ts') && !path.endsWith('.test.ts')
      ? [path]
      : []
  })
}

describe('layer server files', () => {
  it('import server helpers explicitly', () => {
    const missing: string[] = []
    for (const file of walk('layers')) {
      const src = readFileSync(file, 'utf8')
      const code = src
        .replaceAll(/^import[\s\S]*?from .*$/gm, '')
        .replaceAll(/\/\/.*|\/\*[\s\S]*?\*\//g, '')
      for (const [pkg, names] of Object.entries(HELPERS)) {
        for (const name of names) {
          const used = new RegExp(`(?<![\\w.])${name}\\s*[(<]|typeof ${name}\\b`).test(code)
          const imported = new RegExp(`import\\s*\\{[^}]*\\b${name}\\b[^}]*\\}\\s*from`).test(src)
          if (used && !imported) missing.push(`${file}: ${name} (from ${pkg})`)
        }
      }
    }
    expect(missing).toEqual([])
  })

  it('do not import h3', () => {
    const offenders = walk('layers').filter((file) =>
      /from ['"]h3['"]/.test(readFileSync(file, 'utf8'))
    )
    expect(offenders).toEqual([])
  })
})
