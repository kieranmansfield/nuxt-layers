<script setup lang="ts">
  definePageMeta({
    layout: false,
  })

  const { setPageAccent } = useAccentColor()
  setPageAccent('amber')
  onUnmounted(() => setPageAccent(null))

  // fallow-ignore-next-line code-duplication
  const galleryItems = [
    { id: 1, title: 'Item 1', color: 'bg-blue-500' },
    { id: 2, title: 'Item 2', color: 'bg-green-500' },
    { id: 3, title: 'Item 3', color: 'bg-purple-500' },
    { id: 4, title: 'Item 4', color: 'bg-orange-500' },
    { id: 5, title: 'Item 5', color: 'bg-pink-500' },
    { id: 6, title: 'Item 6', color: 'bg-cyan-500' },
  ]

  const workItems = [
    {
      id: 'a',
      name: 'Atlas',
      type: 'Identity',
      role: 'Design',
      year: 2026,
      link: 'https://example.com/a',
      color: 'bg-blue-500',
    },
    {
      id: 'b',
      name: 'Beacon',
      type: 'Web app',
      role: 'Design + build',
      year: 2025,
      link: 'https://example.com/b',
      color: 'bg-green-500',
    },
    {
      id: 'c',
      name: 'Cinder',
      type: 'iOS',
      role: 'Build',
      year: 2024,
      link: 'https://example.com/c',
      color: 'bg-purple-500',
    },
  ]
  const workColumns = [
    { key: 'name', label: 'Project', class: 'flex-[2_1_200px]' },
    { key: 'type', label: 'Category', class: 'text-muted flex-[1_1_120px]' },
    { key: 'role', label: 'Role', class: 'text-muted flex-[1_1_120px]' },
    { key: 'year', label: 'Year', class: 'flex-[0_0_56px]' },
  ]

  // Preset gallery data — mini-bar diagrams show the lg (18-col) layout
  const presetGroups = [
    {
      label: 'Full-width',
      presets: [
        { name: 'hero', desc: 'Full width · all 12 rows', lgStart: 1, lgSpan: 18 },
        { name: 'centered', desc: 'Full width · 12 rows (100vh)', lgStart: 1, lgSpan: 18 },
      ],
    },
  ]
</script>

<template>
  <LayoutPage
    title="Layout Layer"
    description="Demonstrating the Layout layer Swiss Grid system, sections, and page components"
  >
    <div class="bg-default min-h-screen">
      <LayoutGridDebug />
      <DemoPageHero
        name="LAYOUT"
        description="Swiss Grid system — 18-column subgrid, hero sections, split layouts, and page composition components."
      />
      <UContainer class="space-y-12 py-8">
        <!-- Header -->
        <div class="flex items-center gap-4">
          <UButton to="/" variant="ghost" icon="i-lucide-arrow-left" />
          <div>
            <h1 class="text-highlighted text-3xl font-bold">Layout Layer</h1>
            <p class="text-muted">Swiss Grid system, sections, and page components</p>
          </div>
          <div class="ml-auto">
            <UBadge color="primary" variant="soft">Cmd+G to toggle grid</UBadge>
          </div>
        </div>

        <!-- Page Component Section (LayoutPage) -->
        <section class="space-y-8">
          <div>
            <h2 class="mb-2 text-2xl font-bold">Page Components</h2>
            <p class="text-muted">Canonical page wrappers with SEO and layout integration</p>
          </div>

          <!-- LayoutPage -->
          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-file" class="text-primary" />
                <h3 class="text-xl font-semibold">LayoutPage</h3>
                <UBadge color="primary" size="sm">Canonical</UBadge>
              </div>
              <p class="text-muted mt-1 text-sm">
                The standard page wrapper. Handles SEO, grid context, and debug overlay.
              </p>
            </template>

            <div class="space-y-6">
              <div class="grid gap-4 md:grid-cols-2">
                <div class="bg-elevated rounded-lg p-4">
                  <h4 class="mb-2 font-medium">Automatic SEO</h4>
                  <p class="text-muted text-sm">
                    Sets page title, meta description, and Open Graph tags via useHead()
                  </p>
                </div>
                <div class="bg-elevated rounded-lg p-4">
                  <h4 class="mb-2 font-medium">Grid Context</h4>
                  <p class="text-muted text-sm">
                    Wraps page in &lt;main class="grid-root"&gt; — the root of the Swiss Grid
                  </p>
                </div>
                <div class="bg-elevated rounded-lg p-4">
                  <h4 class="mb-2 font-medium">Mode Aware</h4>
                  <p class="text-muted text-sm">
                    Reads layoutLayer.ui.grid.mode — falls back to UMain+UPage when 'disabled'
                  </p>
                </div>
                <div class="bg-elevated rounded-lg p-4">
                  <h4 class="mb-2 font-medium">Debug Included</h4>
                  <p class="text-muted text-sm">
                    LayoutGridDebug is built in — toggle with Cmd/Ctrl+G
                  </p>
                </div>
              </div>

              <div>
                <h4 class="text-muted mb-3 text-sm font-medium tracking-wide uppercase">Props</h4>
                <div class="overflow-x-auto">
                  <table class="w-full text-sm">
                    <thead>
                      <tr class="border-default border-b">
                        <th class="px-3 py-2 text-left">Prop</th>
                        <th class="px-3 py-2 text-left">Type</th>
                        <th class="px-3 py-2 text-left">Default</th>
                      </tr>
                    </thead>
                    <tbody class="divide-default divide-y">
                      <tr>
                        <td class="px-3 py-2 font-mono text-xs">title</td>
                        <td class="px-3 py-2 font-mono text-xs">string</td>
                        <td class="text-muted px-3 py-2">required</td>
                      </tr>
                      <tr>
                        <td class="px-3 py-2 font-mono text-xs">description</td>
                        <td class="px-3 py-2 font-mono text-xs">string</td>
                        <td class="text-muted px-3 py-2">—</td>
                      </tr>
                      <tr>
                        <td class="px-3 py-2 font-mono text-xs">showHeader</td>
                        <td class="px-3 py-2 font-mono text-xs">boolean</td>
                        <td class="px-3 py-2 font-mono text-xs">false</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <pre
                class="bg-muted text-highlighted overflow-x-auto rounded-lg p-4 text-sm"
              ><code>&lt;!-- pages/about.vue --&gt;
&lt;template&gt;
  &lt;LayoutPage title="About" description="Learn about us" :show-header="true"&gt;
    &lt;LayoutSectionHero&gt;
      &lt;h1&gt;Hello World&lt;/h1&gt;
    &lt;/LayoutSectionHero&gt;

    &lt;LayoutSection&gt;
      &lt;LayoutGridItem preset="centered"&gt;
        &lt;p&gt;Page content&lt;/p&gt;
      &lt;/LayoutGridItem&gt;
    &lt;/LayoutSection&gt;
  &lt;/LayoutPage&gt;
&lt;/template&gt;</code></pre>
            </div>
          </UCard>

          <!-- Mode -->
          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-toggle-left" class="text-primary" />
                <h3 class="text-xl font-semibold">Layout Mode</h3>
              </div>
              <p class="text-muted mt-1 text-sm">
                Switch between Swiss Grid and the disabled fallback
              </p>
            </template>

            <div class="space-y-4">
              <div class="grid gap-3 sm:grid-cols-2">
                <div class="bg-elevated rounded-lg p-3">
                  <div class="text-primary font-mono text-sm">'swiss'</div>
                  <p class="text-muted mt-1 text-xs">Default. 6/12/18-column subgrid.</p>
                </div>
                <div class="bg-elevated rounded-lg p-3">
                  <div class="text-primary font-mono text-sm">'disabled'</div>
                  <p class="text-muted mt-1 text-xs">Falls back to UMain > UPage.</p>
                </div>
              </div>

              <pre
                class="bg-muted text-highlighted overflow-x-auto rounded-lg p-4 text-sm"
              ><code>// app.config.ts
export default defineAppConfig({
  layoutLayer: {
    ui: {
      grid: {
        mode: 'swiss', // 'swiss' | 'disabled'
        // enabled: false is still supported (maps to mode: 'disabled')
      },
    },
  },
})</code></pre>

              <pre
                class="bg-muted text-highlighted overflow-x-auto rounded-lg p-4 text-sm"
              ><code>// Read in components
const { mode, isEnabled } = useGridConfig()</code></pre>
            </div>
          </UCard>

          <!-- LayoutMain -->
          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-box" class="text-primary" />
                <h3 class="text-xl font-semibold">LayoutMain</h3>
                <UBadge color="primary" size="sm">New</UBadge>
              </div>
              <p class="text-muted mt-1 text-sm">
                The grid root element — renders
                <code class="font-mono text-xs">&lt;main class="grid-root"&gt;</code> and owns the
                stacking context. Drops the class when
                <code class="font-mono text-xs">mode: 'disabled'</code>.
              </p>
            </template>

            <div class="space-y-4">
              <div>
                <h4 class="text-muted mb-3 text-sm font-medium tracking-wide uppercase">Props</h4>
                <table class="w-full text-sm">
                  <thead>
                    <tr class="border-default border-b">
                      <th class="px-3 py-2 text-left">Prop</th>
                      <th class="px-3 py-2 text-left">Type</th>
                      <th class="px-3 py-2 text-left">Default</th>
                    </tr>
                  </thead>
                  <tbody class="divide-default divide-y">
                    <tr>
                      <td class="px-3 py-2 font-mono text-xs">tag</td>
                      <td class="px-3 py-2 font-mono text-xs">string</td>
                      <td class="px-3 py-2 font-mono text-xs">'main'</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <pre
                class="bg-muted text-highlighted overflow-x-auto rounded-lg p-4 text-sm"
              ><code>&lt;!-- default.vue layout --&gt;
&lt;LayoutMain&gt;
  &lt;NuxtPage /&gt;
  &lt;LayoutGridDebug /&gt;
&lt;/LayoutMain&gt;</code></pre>
            </div>
          </UCard>

          <!-- AppContainer -->
          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-align-center-horizontal" class="text-primary" />
                <h3 class="text-xl font-semibold">AppContainer</h3>
              </div>
              <p class="text-muted mt-1 text-sm">
                Constrains content to a max-width and centres it within the grid.
              </p>
            </template>

            <div class="space-y-4">
              <div class="grid gap-3 sm:grid-cols-2">
                <div class="bg-elevated rounded-lg p-3">
                  <div class="text-primary font-mono text-sm">'content'</div>
                  <p class="text-muted mt-1 text-xs">max-width: 65ch — prose and articles</p>
                </div>
                <div class="bg-elevated rounded-lg p-3">
                  <div class="text-primary font-mono text-sm">'wide'</div>
                  <p class="text-muted mt-1 text-xs">max-width: 90rem — cards, media (default)</p>
                </div>
                <div class="bg-elevated rounded-lg p-3">
                  <div class="text-primary font-mono text-sm">'fluid'</div>
                  <p class="text-muted mt-1 text-xs">max-width: 100% — fills grid padding</p>
                </div>
                <div class="bg-elevated rounded-lg p-3">
                  <div class="text-primary font-mono text-sm">'full'</div>
                  <p class="text-muted mt-1 text-xs">100vw — escapes gutters, true full-bleed</p>
                </div>
              </div>

              <pre
                class="bg-muted text-highlighted overflow-x-auto rounded-lg p-4 text-sm"
              ><code>&lt;LayoutGridItem preset="centered"&gt;
  &lt;AppContainer size="content"&gt;
    &lt;p&gt;Prose constrained to ~65 characters.&lt;/p&gt;
  &lt;/AppContainer&gt;
&lt;/LayoutGridItem&gt;</code></pre>
            </div>
          </UCard>
        </section>

        <!-- Grid System Section -->
        <section class="space-y-8">
          <div>
            <h2 class="mb-2 text-2xl font-bold">Swiss Grid System</h2>
            <p class="text-muted">18-column responsive grid with CSS subgrid</p>
          </div>

          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-grid-3x3" class="text-primary" />
                <h3 class="text-xl font-semibold">LayoutGridItem</h3>
              </div>
              <p class="text-muted mt-1 text-sm">
                Position content on the 18-column grid with responsive values
              </p>
            </template>

            <div class="space-y-6">
              <!-- Responsive Columns -->
              <div>
                <h4 class="text-muted mb-3 text-sm font-medium tracking-wide uppercase">
                  Responsive Column Spans
                </h4>
                <div class="bg-elevated space-y-2 rounded-lg p-4">
                  <div class="grid grid-cols-18 gap-1">
                    <div class="col-span-6 rounded bg-blue-500/20 p-2 text-center text-xs">
                      6 cols (mobile)
                    </div>
                    <div
                      class="col-span-6 rounded bg-blue-500/10 p-2 text-center text-xs opacity-50"
                    >
                      ...
                    </div>
                    <div
                      class="col-span-6 rounded bg-blue-500/10 p-2 text-center text-xs opacity-50"
                    >
                      ...
                    </div>
                  </div>
                  <div class="grid grid-cols-18 gap-1">
                    <div class="col-span-9 rounded bg-green-500/20 p-2 text-center text-xs">
                      9 cols (tablet)
                    </div>
                    <div
                      class="col-span-9 rounded bg-green-500/10 p-2 text-center text-xs opacity-50"
                    >
                      ...
                    </div>
                  </div>
                  <div class="grid grid-cols-18 gap-1">
                    <div class="col-span-12 rounded bg-purple-500/20 p-2 text-center text-xs">
                      12 cols (desktop)
                    </div>
                    <div
                      class="col-span-6 rounded bg-purple-500/10 p-2 text-center text-xs opacity-50"
                    >
                      ...
                    </div>
                  </div>
                </div>
              </div>

              <!-- Props Table -->
              <div>
                <h4 class="text-muted mb-3 text-sm font-medium tracking-wide uppercase">
                  Available Props
                </h4>
                <div class="overflow-x-auto">
                  <table class="w-full text-sm">
                    <thead>
                      <tr class="border-default border-b">
                        <th class="px-3 py-2 text-left">Prop</th>
                        <th class="px-3 py-2 text-left">Type</th>
                        <th class="px-3 py-2 text-left">Description</th>
                      </tr>
                    </thead>
                    <tbody class="divide-default divide-y">
                      <tr>
                        <td class="px-3 py-2 font-mono text-xs">preset</td>
                        <td class="px-3 py-2 font-mono text-xs">string</td>
                        <td class="px-3 py-2">Named preset from app.config.ts</td>
                      </tr>
                      <tr>
                        <td class="px-3 py-2 font-mono text-xs">colStart</td>
                        <td class="px-3 py-2 font-mono text-xs">number | ResponsiveValue</td>
                        <td class="px-3 py-2">Starting column (1–18)</td>
                      </tr>
                      <tr>
                        <td class="px-3 py-2 font-mono text-xs">colSpan</td>
                        <td class="px-3 py-2 font-mono text-xs">number | ResponsiveValue</td>
                        <td class="px-3 py-2">Number of columns to span</td>
                      </tr>
                      <tr>
                        <td class="px-3 py-2 font-mono text-xs">rowStart</td>
                        <td class="px-3 py-2 font-mono text-xs">number | ResponsiveValue</td>
                        <td class="px-3 py-2">Starting row (1–12)</td>
                      </tr>
                      <tr>
                        <td class="px-3 py-2 font-mono text-xs">rowSpan</td>
                        <td class="px-3 py-2 font-mono text-xs">number | ResponsiveValue</td>
                        <td class="px-3 py-2">Rows to span</td>
                      </tr>
                      <tr>
                        <td class="px-3 py-2 font-mono text-xs">align</td>
                        <td class="px-3 py-2 font-mono text-xs">
                          'start' | 'center' | 'end' | 'stretch'
                        </td>
                        <td class="px-3 py-2">Vertical alignment</td>
                      </tr>
                      <tr>
                        <td class="px-3 py-2 font-mono text-xs">justify</td>
                        <td class="px-3 py-2 font-mono text-xs">
                          'start' | 'center' | 'end' | 'stretch'
                        </td>
                        <td class="px-3 py-2">Horizontal alignment</td>
                      </tr>
                      <tr>
                        <td class="px-3 py-2 font-mono text-xs">layer</td>
                        <td class="px-3 py-2 font-mono text-xs">
                          'back' | 'mid' | 'front' | 'top'
                        </td>
                        <td class="px-3 py-2">Grid stacking layer (0 / 10 / 20 / 30)</td>
                      </tr>
                      <tr>
                        <td class="px-3 py-2 font-mono text-xs">bleed</td>
                        <td class="px-3 py-2 font-mono text-xs">'left' | 'right' | 'both'</td>
                        <td class="px-3 py-2">Edge-to-edge bleed past gutters</td>
                      </tr>
                      <tr>
                        <td class="px-3 py-2 font-mono text-xs">aspect</td>
                        <td class="px-3 py-2 font-mono text-xs">'1/1' | '4/3' | '16/9' | ...</td>
                        <td class="px-3 py-2">Aspect ratio constraint</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <pre
                class="bg-muted text-highlighted overflow-x-auto rounded-lg p-4 text-sm"
              ><code>&lt;LayoutGridItem
  :col-start="{ default: 1, md: 2, lg: 4 }"
  :col-span="{ default: 6, md: 10, lg: 12 }"
  align="center"
  layer="front"
&gt;
  &lt;h1&gt;Responsive Content&lt;/h1&gt;
&lt;/LayoutGridItem&gt;</code></pre>
            </div>
          </UCard>

          <!-- Available Presets -->
          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-layout-template" class="text-primary" />
                <h3 class="text-xl font-semibold">Grid Presets</h3>
              </div>
              <p class="text-muted mt-1 text-sm">
                Named layouts from app.config.ts — use via the preset prop
              </p>
            </template>

            <div class="space-y-6">
              <div v-for="group in presetGroups" :key="group.label" class="space-y-2">
                <h4 class="text-muted text-xs font-semibold tracking-wider uppercase">
                  {{ group.label }}
                </h4>
                <div class="space-y-1.5">
                  <div
                    v-for="preset in group.presets"
                    :key="preset.name"
                    class="bg-elevated space-y-1.5 rounded-lg p-2.5"
                  >
                    <div class="flex items-baseline justify-between gap-4">
                      <span class="font-mono text-sm font-medium">{{ preset.name }}</span>
                      <span class="text-muted shrink-0 text-xs">{{ preset.desc }}</span>
                    </div>
                    <!-- 18-column mini bar (lg layout) -->
                    <div class="flex gap-0.5">
                      <div
                        v-for="col in 18"
                        :key="col"
                        class="h-1.5 flex-1 rounded-[1px] transition-colors"
                        :class="
                          col >= preset.lgStart && col < preset.lgStart + preset.lgSpan
                            ? 'bg-primary/50'
                            : 'bg-muted/15'
                        "
                      />
                    </div>
                  </div>
                </div>
              </div>

              <pre
                class="bg-muted text-highlighted overflow-x-auto rounded-lg p-4 text-sm"
              ><code>&lt;LayoutGridItem preset="centered"&gt;
  &lt;!-- full width within the grid's padding · 12 rows (100vh) --&gt;
&lt;/LayoutGridItem&gt;</code></pre>
            </div>
          </UCard>
        </section>

        <!-- Section Components -->
        <section class="space-y-8">
          <div>
            <h2 class="mb-2 text-2xl font-bold">Section Components</h2>
            <p class="text-muted">Pre-configured layouts for common page patterns</p>
          </div>

          <!-- Hero Section -->
          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-image" class="text-primary" />
                <h3 class="text-xl font-semibold">LayoutSectionHero</h3>
              </div>
              <p class="text-muted mt-1 text-sm">
                Full-viewport hero section with background, content, and footer slots
              </p>
            </template>

            <div class="space-y-6">
              <div class="bg-elevated relative aspect-video overflow-hidden rounded-lg">
                <div class="absolute inset-0 bg-linear-to-br from-blue-500/20 to-purple-500/20" />
                <div class="absolute inset-0 flex flex-col">
                  <div class="flex flex-1 items-center justify-center">
                    <div class="text-center">
                      <div class="mb-2 text-2xl font-bold">Hero Content</div>
                      <div class="text-muted text-sm">default slot — centered</div>
                    </div>
                  </div>
                  <div class="p-4 text-center">
                    <div class="bg-primary/20 inline-block rounded px-4 py-2 text-sm">
                      #footer slot — bottom aligned
                    </div>
                  </div>
                </div>
              </div>

              <div class="grid gap-3 md:grid-cols-3">
                <div class="bg-elevated rounded-lg p-3">
                  <div class="text-primary font-mono text-sm">#background</div>
                  <p class="text-muted mt-1 text-sm">Full-bleed background (z: back)</p>
                </div>
                <div class="bg-elevated rounded-lg p-3">
                  <div class="text-primary font-mono text-sm">#default</div>
                  <p class="text-muted mt-1 text-sm">Main centered content (z: mid)</p>
                </div>
                <div class="bg-elevated rounded-lg p-3">
                  <div class="text-primary font-mono text-sm">#footer</div>
                  <p class="text-muted mt-1 text-sm">Bottom-aligned content (z: mid)</p>
                </div>
              </div>

              <pre
                class="bg-muted text-highlighted overflow-x-auto rounded-lg p-4 text-sm"
              ><code>&lt;LayoutSectionHero&gt;
  &lt;template #background&gt;
    &lt;NuxtImg src="/hero.jpg" class="size-full object-cover" /&gt;
  &lt;/template&gt;

  &lt;h1&gt;Welcome&lt;/h1&gt;
  &lt;p&gt;Subtitle text&lt;/p&gt;

  &lt;template #footer&gt;
    &lt;UButton&gt;Call to Action&lt;/UButton&gt;
  &lt;/template&gt;
&lt;/LayoutSectionHero&gt;</code></pre>
            </div>
          </UCard>

          <!-- Split Section -->
          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-columns-2" class="text-primary" />
                <h3 class="text-xl font-semibold">LayoutSectionSplit</h3>
              </div>
              <p class="text-muted mt-1 text-sm">
                Two-column layout (9+9 on desktop) with optional mobile reversal
              </p>
            </template>

            <div class="space-y-6">
              <div class="grid gap-4 md:grid-cols-2">
                <div class="flex items-center justify-center rounded-lg bg-blue-500/20 p-8">
                  <div class="text-center">
                    <div class="font-mono text-sm">#left</div>
                    <div class="text-muted text-sm">cols 1–9</div>
                  </div>
                </div>
                <div class="flex items-center justify-center rounded-lg bg-purple-500/20 p-8">
                  <div class="text-center">
                    <div class="font-mono text-sm">#right</div>
                    <div class="text-muted text-sm">cols 10–18</div>
                  </div>
                </div>
              </div>

              <pre
                class="bg-muted text-highlighted overflow-x-auto rounded-lg p-4 text-sm"
              ><code>&lt;LayoutSectionSplit reverse&gt;
  &lt;template #left&gt;
    &lt;NuxtImg src="/image.jpg" class="size-full object-cover" /&gt;
  &lt;/template&gt;
  &lt;template #right&gt;
    &lt;h2&gt;Content Title&lt;/h2&gt;
  &lt;/template&gt;
&lt;/LayoutSectionSplit&gt;</code></pre>
            </div>
          </UCard>

          <!-- Gallery Section -->
          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-layout-grid" class="text-primary" />
                <h3 class="text-xl font-semibold">LayoutSectionGallery</h3>
              </div>
              <p class="text-muted mt-1 text-sm">
                Auto-placing grid for collections with responsive columns
              </p>
            </template>

            <div class="space-y-6">
              <div class="grid grid-cols-2 gap-3 md:grid-cols-3">
                <div
                  v-for="item in galleryItems"
                  :key="item.id"
                  :class="item.color"
                  class="text-highlighted flex items-center justify-center rounded-lg p-6 font-medium"
                >
                  {{ item.title }}
                </div>
              </div>

              <pre
                class="bg-muted text-highlighted overflow-x-auto rounded-lg p-4 text-sm"
              ><code>&lt;LayoutSectionGallery :items="images" :columns="3"&gt;
  &lt;template #item="{ item }"&gt;
    &lt;NuxtImg :src="item.src" class="size-full object-cover" /&gt;
  &lt;/template&gt;
&lt;/LayoutSectionGallery&gt;</code></pre>
            </div>
          </UCard>

          <!-- Item List -->
          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-list" class="text-primary" />
                <h3 class="text-xl font-semibold">LayoutItemList</h3>
              </div>
              <p class="text-muted mt-1 text-sm">
                Generic table-style list — column config, per-cell slots, optional row links
              </p>
            </template>

            <div class="space-y-6">
              <LayoutItemList
                :items="workItems"
                :columns="workColumns"
                item-key="id"
                href="link"
                external
                numbered
              >
                <template #cell-name="{ item }">
                  <span class="text-highlighted font-medium">{{ item.name }}</span>
                </template>
              </LayoutItemList>

              <pre
                class="bg-muted text-highlighted overflow-x-auto rounded-lg p-4 text-sm"
              ><code>&lt;LayoutItemList :items="items" :columns="columns" href="link" external numbered&gt;
  &lt;template #cell-name="{ item }"&gt;&lt;strong&gt;&#123;&#123; item.name &#125;&#125;&lt;/strong&gt;&lt;/template&gt;
&lt;/LayoutItemList&gt;</code></pre>
            </div>
          </UCard>

          <!-- Item Cards -->
          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-layout-grid" class="text-primary" />
                <h3 class="text-xl font-semibold">LayoutItemCards</h3>
              </div>
              <p class="text-muted mt-1 text-sm">
                Generic auto-fit card grid — media and caption slots
              </p>
            </template>

            <div class="space-y-6">
              <LayoutItemCards :items="workItems" item-key="id" min="200px">
                <template #media="{ item }">
                  <div
                    :class="item.color"
                    class="flex aspect-4/3 items-center justify-center rounded-lg"
                  />
                </template>
                <template #caption="{ item }">
                  <div class="flex justify-between gap-4 text-sm">
                    <span class="text-highlighted">{{ item.name }}</span>
                    <span class="text-muted">{{ item.year }}</span>
                  </div>
                </template>
              </LayoutItemCards>

              <pre
                class="bg-muted text-highlighted overflow-x-auto rounded-lg p-4 text-sm"
              ><code>&lt;LayoutItemCards :items="items" min="200px"&gt;
  &lt;template #media="{ item }"&gt;&lt;img :src="item.image" /&gt;&lt;/template&gt;
  &lt;template #caption="{ item }"&gt;&#123;&#123; item.name &#125;&#125;&lt;/template&gt;
&lt;/LayoutItemCards&gt;</code></pre>
            </div>
          </UCard>
        </section>

        <!-- Nuxt UI Integration -->
        <section class="space-y-8">
          <div>
            <h2 class="mb-2 text-2xl font-bold">Nuxt UI Integration</h2>
            <p class="text-muted">UHeader and UPage components configured to align with the grid</p>
          </div>

          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-panels-top-left" class="text-primary" />
                <h3 class="text-xl font-semibold">UHeader</h3>
              </div>
              <p class="text-muted mt-1 text-sm">
                Configured full-width with grid-matching gutters (clamp-based padding)
              </p>
            </template>

            <pre
              class="bg-muted text-highlighted overflow-x-auto rounded-lg p-4 text-sm"
            ><code>// app.config.ts (provided by the layout layer)
ui: {
  header: {
    container: 'max-w-full px-[clamp(1rem,2.5vw,2rem)]',
  },
}</code></pre>
          </UCard>

          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-layout" class="text-primary" />
                <h3 class="text-xl font-semibold">UPage + UPage* Components</h3>
              </div>
              <p class="text-muted mt-1 text-sm">
                Configured as subgrid participants — left/center/right map to grid columns
              </p>
            </template>

            <div class="space-y-4">
              <div class="grid gap-3 sm:grid-cols-3">
                <div class="bg-elevated rounded-lg p-3 text-center">
                  <div class="text-primary font-mono text-sm">left</div>
                  <p class="text-muted mt-1 text-xs">cols 1–4 (sidebar)</p>
                </div>
                <div class="bg-elevated rounded-lg p-3 text-center">
                  <div class="text-primary font-mono text-sm">center</div>
                  <p class="text-muted mt-1 text-xs">cols 5–14 (content)</p>
                </div>
                <div class="bg-elevated rounded-lg p-3 text-center">
                  <div class="text-primary font-mono text-sm">right</div>
                  <p class="text-muted mt-1 text-xs">cols 15–18 (aside)</p>
                </div>
              </div>

              <pre
                class="bg-muted text-highlighted overflow-x-auto rounded-lg p-4 text-sm"
              ><code>&lt;LayoutPage title="Docs"&gt;
  &lt;LayoutSection&gt;
    &lt;UPage&gt;
      &lt;template #left&gt;&lt;UPageAside&gt;&lt;nav /&gt;&lt;/UPageAside&gt;&lt;/template&gt;
      &lt;UPageBody&gt;&lt;slot /&gt;&lt;/UPageBody&gt;
    &lt;/UPage&gt;
  &lt;/LayoutSection&gt;
&lt;/LayoutPage&gt;</code></pre>
            </div>
          </UCard>
        </section>

        <!-- Z-Index System -->
        <section class="space-y-8">
          <div>
            <h2 class="mb-2 text-2xl font-bold">Z-Index System</h2>
            <p class="text-muted">
              Semantic stacking layers — read via
              <code class="font-mono text-sm">useGridConfig().useZIndex(layer)</code>
            </p>
          </div>

          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-layers" class="text-primary" />
                <h3 class="text-xl font-semibold">Stacking Layers</h3>
              </div>
              <p class="text-muted mt-1 text-sm">
                Named values from
                <code class="font-mono text-xs">layoutLayer.ui.grid.layers</code> — override any in
                app.config.ts
              </p>
            </template>

            <div class="space-y-4">
              <div class="grid gap-2 sm:grid-cols-2">
                <div
                  v-for="({ value, description }, name) in {
                    back: { value: 0, description: 'Content at rest' },
                    mid: { value: 10, description: 'Standard interactive content' },
                    front: { value: 20, description: 'Elevated / sticky elements' },
                    top: { value: 30, description: 'Page-level overlays' },
                    header: { value: 100, description: 'Site header / nav bar' },
                    dropdown: { value: 200, description: 'Dropdown menus, popovers' },
                    overlay: { value: 300, description: 'Overlay backdrops' },
                    modal: { value: 400, description: 'Modal dialogs' },
                    toast: { value: 500, description: 'Toast notifications' },
                  }"
                  :key="name"
                  class="bg-elevated flex items-center justify-between rounded-lg p-3"
                >
                  <div>
                    <span class="text-primary font-mono text-sm">{{ name }}</span>
                    <p class="text-muted text-xs">{{ description }}</p>
                  </div>
                  <UBadge color="neutral" variant="subtle" size="xs">{{ value }}</UBadge>
                </div>
              </div>

              <pre
                class="bg-muted text-highlighted overflow-x-auto rounded-lg p-4 text-sm"
              ><code>const { useZIndex } = useGridConfig()

// Returns the configured z-index number for that layer
const zModal   = useZIndex('modal')   // → 400
const zToast   = useZIndex('toast')   // → 500
const zHeader  = useZIndex('header')  // → 100</code></pre>
            </div>
          </UCard>

          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-layers-3" class="text-primary" />
                <h3 class="text-xl font-semibold">Visual stack</h3>
              </div>
              <p class="text-muted mt-1 text-sm">
                Four layers at their z-index positions — same pattern used by
                <code class="font-mono text-xs">LayoutGridItem layer="…"</code>
              </p>
            </template>

            <div class="space-y-4">
              <!-- Bounded mini-viewport -->
              <div
                class="bg-default relative h-60 overflow-hidden rounded-lg border border-white/10"
              >
                <!-- back: z-0 -->
                <div
                  class="absolute inset-0 flex items-end bg-amber-900/60 px-4 pb-3"
                  style="z-index: 0"
                >
                  <span class="text-highlighted rounded bg-black/50 px-2 py-1 font-mono text-xs">
                    layer="back" · z-index: 0
                  </span>
                </div>
                <!-- mid: z-10 -->
                <div
                  class="absolute inset-x-6 top-6 bottom-10 flex items-end rounded-lg bg-sky-800/70 px-4 pb-3 shadow-lg"
                  style="z-index: 10"
                >
                  <span class="text-highlighted rounded bg-black/50 px-2 py-1 font-mono text-xs">
                    layer="mid" · z-index: 10
                  </span>
                </div>
                <!-- front: z-20 -->
                <div
                  class="absolute inset-x-16 top-12 bottom-14 flex items-end rounded-lg bg-violet-700/80 px-4 pb-3 shadow-xl"
                  style="z-index: 20"
                >
                  <span class="text-highlighted rounded bg-black/50 px-2 py-1 font-mono text-xs">
                    layer="front" · z-index: 20
                  </span>
                </div>
                <!-- top: z-30 -->
                <div
                  class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500 px-5 py-2 whitespace-nowrap shadow-2xl"
                  style="z-index: 30"
                >
                  <span class="text-highlighted font-mono text-xs">layer="top" · z-index: 30</span>
                </div>
              </div>

              <div class="flex justify-end gap-3">
                <UButton
                  to="/layout-blind-reveal"
                  trailing-icon="i-lucide-arrow-right"
                  color="neutral"
                  variant="soft"
                >
                  Blind reveal demo
                </UButton>
                <UButton
                  to="/layout-stacking"
                  trailing-icon="i-lucide-arrow-right"
                  color="primary"
                  variant="soft"
                >
                  See full-viewport stacking demos
                </UButton>
              </div>
            </div>
          </UCard>
        </section>

        <!-- Developer Tools -->
        <section class="space-y-8">
          <div>
            <h2 class="mb-2 text-2xl font-bold">Developer Tools</h2>
            <p class="text-muted">Debugging utilities — included automatically by LayoutPage</p>
          </div>

          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-bug" class="text-primary" />
                <h3 class="text-xl font-semibold">LayoutGridDebug</h3>
              </div>
              <p class="text-muted mt-1 text-sm">
                Visual 18-column overlay. Included by LayoutPage — no manual setup needed.
              </p>
            </template>

            <div class="space-y-4">
              <div class="bg-elevated flex items-center gap-3 rounded-lg p-4">
                <UKbd>Cmd</UKbd>
                <span>+</span>
                <UKbd>G</UKbd>
                <span class="text-muted">Toggle grid column overlay</span>
              </div>
              <p class="text-muted text-sm">
                Adapts to responsive grid density (6 / 12 / 18 columns). Can also be used standalone
                with custom gap and color props.
              </p>
            </div>
          </UCard>
        </section>

        <!-- Declarative Layout Primitives (Phase 1-3) -->
        <section class="space-y-8">
          <div>
            <h2 class="mb-2 text-2xl font-bold">Declarative Layout Primitives</h2>
            <p class="text-muted">
              HStack / VStack / ZStack / Spacer / AppContainer — from
              <code class="font-mono text-xs">layers/core</code>
              and
              <code class="font-mono text-xs">layers/layout</code>. Fluid
              <code class="font-mono text-xs">gap</code>
              tokens scale continuously with viewport width — resize the window, no breakpoint jump.
            </p>
          </div>

          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-layout-panel-left" class="text-primary" />
                <h3 class="text-xl font-semibold">Project card example</h3>
                <UBadge color="primary" size="sm">spec §17</UBadge>
              </div>
              <p class="text-muted mt-1 text-sm">
                Container + VStack + HStack composed around Nuxt UI components — layout stays ours,
                interactive components stay Nuxt UI's.
              </p>
            </template>

            <AppContainer size="content" class="bg-elevated rounded-lg">
              <VStack gap="lg" class="p-6">
                <VStack gap="sm">
                  <h1 class="text-highlighted text-2xl font-bold">Projects</h1>
                  <p class="text-muted">Things I have been working on.</p>
                </VStack>
                <HStack gap="sm" align="center" justify="between">
                  <UButton size="sm">View project</UButton>
                  <UBadge>Shipped</UBadge>
                </HStack>
              </VStack>
            </AppContainer>
          </UCard>

          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-move-horizontal" class="text-primary" />
                <h3 class="text-xl font-semibold">Fluid gap — resize test</h3>
              </div>
              <p class="text-muted mt-1 text-sm">
                Same HStack, three fixed <code class="font-mono text-xs">gap</code> tokens — watch
                the spacing scale smoothly while resizing, never snap at a breakpoint.
              </p>
            </template>

            <VStack gap="md">
              <div v-for="size in ['sm', 'md', 'xl'] as const" :key="size">
                <p class="text-muted mb-2 font-mono text-xs">gap="{{ size }}"</p>
                <HStack :gap="size">
                  <div
                    v-for="n in 4"
                    :key="n"
                    class="bg-primary/20 text-primary flex h-12 flex-1 items-center justify-center rounded font-mono text-xs"
                  >
                    {{ n }}
                  </div>
                </HStack>
              </div>
            </VStack>
          </UCard>

          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-layers-2" class="text-primary" />
                <h3 class="text-xl font-semibold">ZStack + Spacer + AutoGrid</h3>
              </div>
              <p class="text-muted mt-1 text-sm">
                ZStack layers children via CSS (no JS positioning); Spacer fills remaining space in
                a flex axis; AutoGrid fits as many min-width columns as the container allows.
              </p>
            </template>

            <VStack gap="md">
              <ZStack class="h-32 overflow-hidden rounded-lg">
                <div class="bg-primary/20 flex items-center justify-center text-sm">Back</div>
                <div class="flex items-center justify-center text-sm">
                  <UBadge color="primary">Front</UBadge>
                </div>
              </ZStack>

              <HStack class="bg-elevated rounded-lg p-3">
                <UBadge variant="soft">left</UBadge>
                <Spacer />
                <UBadge variant="soft">right</UBadge>
              </HStack>

              <AutoGrid min="10rem" gap="sm">
                <UBadge variant="soft" size="lg">one</UBadge>
                <UBadge variant="soft" size="lg">two</UBadge>
                <UBadge variant="soft" size="lg">three</UBadge>
                <UBadge variant="soft" size="lg">four</UBadge>
                <UBadge variant="soft" size="lg">five</UBadge>
                <UBadge variant="soft" size="lg">six</UBadge>
                <UBadge variant="soft" size="lg">seven</UBadge>
              </AutoGrid>
            </VStack>
          </UCard>
        </section>

        <!-- Sub-demos -->
        <section class="space-y-4">
          <div>
            <h2 class="mb-1 text-2xl font-bold">Sub-demos</h2>
            <p class="text-muted">Scroll-driven layout compositions built on the layout layer</p>
          </div>
          <div class="flex flex-wrap gap-3">
            <UButton to="/layout-blind-reveal" variant="outline" icon="i-lucide-eye">
              Blind Reveal
            </UButton>
            <UButton to="/layout-stacking" variant="outline" icon="i-lucide-stack">
              Stacking
            </UButton>
          </div>
        </section>

        <!-- Navigation -->
        <div class="flex justify-center gap-4 pt-4">
          <UButton to="/visual" variant="outline" icon="i-lucide-arrow-left"
            >Visual Layer Demo</UButton
          >
          <UButton to="/" icon="i-lucide-home">Back to Home</UButton>
          <UButton to="/core" variant="outline" trailing-icon="i-lucide-arrow-right">
            Core Layer Demo
          </UButton>
        </div>
      </UContainer>
      <DemoPageFooter
        name="Layout Layer"
        description="Swiss Grid system and page composition"
        :links="[
          { label: 'Core', to: '/core', icon: 'i-lucide-box' },
          { label: 'Visual', to: '/visual', icon: 'i-lucide-sparkles' },
          { label: 'Blind Reveal', to: '/layout-blind-reveal', icon: 'i-lucide-eye' },
          { label: 'Stacking', to: '/layout-stacking', icon: 'i-lucide-stack' },
        ]"
      />
    </div>
  </LayoutPage>
</template>
