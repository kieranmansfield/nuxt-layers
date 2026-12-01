import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = new URL('../../', import.meta.url).pathname

const isLayerDir = (dir) =>
  existsSync(join(dir, 'nuxt.config.ts')) || existsSync(join(dir, 'package.json'))

// Layers sit under tier folders (`design-system/theming`), and metadata providers sit inside
// their layer (`data/metadata/providers/comicvine`). Names are paths relative to `layers/`.
export function listLayers(rel = '') {
  const dir = join(ROOT, 'layers', rel)
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
    .flatMap((entry) => {
      const name = rel ? `${rel}/${entry.name}` : entry.name
      if (!isLayerDir(join(ROOT, 'layers', name))) return listLayers(name)
      const providers = join(ROOT, 'layers', name, 'providers')
      return [name, ...(existsSync(providers) ? listLayers(`${name}/providers`) : [])]
    })
    .toSorted((a, b) => (a < b ? -1 : a > b ? 1 : 0))
}

export function isWellFormedLayer(name) {
  const dir = join(ROOT, 'layers', name)
  return existsSync(join(dir, 'nuxt.config.ts')) && existsSync(join(dir, 'package.json'))
}

export function listApps() {
  const appsDir = join(ROOT, 'apps')
  return readdirSync(appsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .toSorted()
}

export { ROOT }
