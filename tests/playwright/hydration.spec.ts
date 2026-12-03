import { readdirSync } from 'node:fs'
import { resolve } from 'node:path'

import { expect, test, type Page } from '@playwright/test'

// Vue only logs hydration mismatches to the console (warn per node, error summary), so a
// page can render fine and still fail to hydrate cleanly. Status/heading smoke tests miss
// that — this spec fails on any hydration console message or uncaught page error instead.
const pagesDir = resolve(import.meta.dirname, '../../apps/playground/app/pages')
const routes = readdirSync(pagesDir)
  .filter((f) => f.endsWith('.vue'))
  .map((f) => (f === 'index.vue' ? '/' : `/${f.replace(/\.vue$/, '')}`))
  .toSorted()

async function collectHydrationIssues(page: Page, path: string) {
  const issues: string[] = []
  page.on('console', (msg) => {
    const text = msg.text()
    // ponytail: skip @nuxt/hints advisories — its pre/post-hydration HTML diff flags any
    // onMounted DOM change (GSAP, etc.) and its lazy-load tips mention "hydration time".
    // Vue's own mismatch warnings still fail the test.
    if (/hydrat/i.test(text) && !text.includes('hints:'))
      issues.push(text.split('\n').slice(0, 3).join(' | '))
  })
  page.on('pageerror', (err) => issues.push(`pageerror: ${err.message}`))

  await page.goto(path)
  // Nuxt exposes useNuxtApp on window in dev; wait until hydration has actually finished.
  await page
    .waitForFunction(() => window.useNuxtApp?.().isHydrating === false, null, { timeout: 30_000 })
    .catch(() => {})
  await page.waitForTimeout(500)
  return [...new Set(issues)]
}

for (const path of routes) {
  test(`${path} hydrates without mismatches`, async ({ page }) => {
    expect(await collectHydrationIssues(page, path)).toEqual([])
  })
}

// Regression: theme.client.ts used to apply the saved accent during plugin setup (before
// hydration), so any non-default saved accent mismatched the server-rendered HTML.
test('/theming hydrates cleanly with a non-default saved accent', async ({ page }) => {
  await page.addInitScript(() => {
    // Also runs in sandboxed frames where localStorage access throws
    try {
      localStorage.setItem('theme-colour', 'indigo')
      localStorage.setItem('theme-motion', 'reduced')
    } catch {}
  })
  expect(await collectHydrationIssues(page, '/theming')).toEqual([])
  await expect(page.locator('html')).toHaveAttribute('data-theme-colour', 'indigo')
})

// Regression: core's app.vue rendered a second <UOverlayProvider> beside UApp's own, so every
// overlay rendered twice. The nav is plain shared state now, but createModal still uses overlays.
test('each overlay renders exactly one dialog', async ({ page }) => {
  await collectHydrationIssues(page, '/overlays')
  await page.getByRole('button', { name: 'Confirm modal' }).click()
  await expect(page.getByRole('dialog')).toHaveCount(1)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)

  await collectHydrationIssues(page, '/nav')
  await page.getByRole('button', { name: 'Open navigation menu' }).click()
  await expect(page.getByRole('dialog', { name: 'Site navigation' })).toHaveCount(1)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})
