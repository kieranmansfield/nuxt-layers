import { readdirSync, readFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

// Every package a layer imports must be declared in the ROOT package.json (dependencies or
// peerDependencies): that is the only manifest npm consumers install from. Nested layer
// package.json files never reach them, and a package that only resolves because pnpm hoisted it
// here breaks in a consumer that doesn't have it.

const root = resolve(import.meta.dirname, '../..')
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const declared = new Set([
  ...Object.keys(pkg.dependencies ?? {}),
  ...Object.keys(pkg.peerDependencies ?? {}),
])

// Provided by nuxt itself (a peer), so consumers always have them
const builtIn = new Set(['vue', 'vue-router', 'h3', 'nitropack', 'defu', 'ufo', 'ofetch'])

const skipDir = /(^|\/)(node_modules|\.nuxt|\.output|dist|\.data)(\/|$)/
const files = readdirSync(join(root, 'layers'), { recursive: true, encoding: 'utf8' })
  .filter((f) => !skipDir.test(f) && /\.(ts|mts|vue)$/.test(f) && !/\.(test|spec)\.ts$/.test(f))
  .map((f) => join(root, 'layers', f))

const importRe =
  /(?:^|\s)(?:import|export)\s[^'"`;]*?from\s*['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)|^\s*import\s+['"]([^'"]+)['"]/gm

function packageOf(spec: string): string | null {
  if (/^(\.|#|~|@\/|node:|virtual:)/.test(spec)) return null
  const parts = spec.split('/')
  return spec.startsWith('@') ? parts.slice(0, 2).join('/') : parts[0]!
}

describe('declared dependencies', () => {
  // fallow-ignore-next-line complexity -- the test itself; its failure output is the check
  it('declares every package layers import in the root package.json', () => {
    const missing: string[] = []
    for (const file of files) {
      for (const m of readFileSync(file, 'utf8').matchAll(importRe)) {
        if (/^\s*(import|export) type\s/.test(m[0])) continue // erased at build
        const name = packageOf(m[1] ?? m[2] ?? m[3]!)
        if (!name || declared.has(name) || builtIn.has(name) || name === 'nuxt') continue
        missing.push(`${name} ← ${relative(root, file)}`)
      }
    }
    expect(missing).toEqual([])
  })
})
