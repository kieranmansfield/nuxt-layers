# TresJS November 2026 upgrade: shader layer

Instructions for an agent. Work through the phases in order and finish each phase's checks
before you start the next. Commit after each phase.

Source: https://tresjs.org/blog/whats-new-november-2026 (published 2026-11-26). Docs:

- TSL composables: https://docs.tresjs.org/api/advanced/tsl-composables
- WebGPU in core: https://docs.tresjs.org/api/advanced/web-gpu
- Primitives: https://docs.tresjs.org/api/advanced/primitives
- WebGPU post-processing: https://post-processing.tresjs.org/api/webgpu
- Release notes: https://github.com/Tresjs/tres/releases

**Docs conflict:** the core WebGPU page still says `@tresjs/post-processing` is WebGL-only, and
that `@tresjs/nuxt` won't auto-import it in WebGPU mode. That predates the `/webgpu` entry
(3.12+) described in the blog post. Trust the post-processing docs, and always import the effects
explicitly from `@tresjs/post-processing/webgpu`. Don't rely on auto-imports for them.

Read the repository's `CLAUDE.md` and `.claude/rules/` (`vue-components.md`, `nuxt-layers.md`,
`typescript.md`) before you change anything.

## Goal

Move `layers/render/shader` (package `kmcom-layer-shader`) to the new WebGPU-native TresJS APIs.

1. Upgrade the `@tresjs/*` packages.
2. Replace the broken WebGL post-processing wrappers with the WebGPU `/webgpu` entry.
3. Add a lint guard so the WebGL entry can't come back into the layer.
4. Optional, behind a flag: back the layer's uniform plumbing with core's TSL composables.

## Current state (verified 2026-11-30)

- **Versions:** `pnpm-lock.yaml` resolves `@tresjs/core` 5.8.1 and `@tresjs/post-processing`
  3.7.2. The `catalog:` in `pnpm-workspace.yaml` has `@tresjs/cientos ^5.7.2`,
  `@tresjs/core ^5.8.1`, `@tresjs/nuxt ^5.6.1` and `@tresjs/post-processing ^3.7.2`.
- **`three` is pinned:** `overrides` in `pnpm-workspace.yaml` fixes `three` at `0.184.0`. The
  catalog says `three: ^0.186.1`, but the override wins.
- **Renderer:** `layers/render/canvas/app/components/ShaderCanvas.vue` wraps `TresCanvas` from
  `@tresjs/core`. It builds a `WebGPURenderer` from `three/webgpu` through a `renderer` factory
  when its `webgpu` prop is true. Shader layer materials are TSL node materials, so they need
  that WebGPU path.
- **Renderer capabilities:** `layers/render/canvas/app/composables/useRendererCapabilities.ts`
  reports `backend: 'webgpu'` whenever the renderer has no `capabilities` property. A
  `WebGPURenderer` that has fallen back to WebGL2 is reported as WebGPU, which is wrong.
- **Materials via primitives:** `Shader/Material`, `Shader/Pipeline` and every
  `Material/*.client.vue` build a node material in script, attach it with
  `<primitive :object="material" attach="material" />`, and call `material.dispose()`
  themselves. That matches the primitives docs: `<primitive>` does not dispose by default.
- **Standalone renderer:** `Shader/Background.client.vue` creates and disposes its own renderer
  outside `TresCanvas`. Core's TSL composables won't work there.
- **No GLSL:** the layer has no `ShaderMaterial`, `RawShaderMaterial` or `onBeforeCompile`, none
  of which work under `WebGPURenderer`. Keep it that way.
- **SSR stub:** `layers/render/canvas/nuxt.config.ts` has a Vite plugin
  (`threeWebGPUSSRStub`). In SSR it swaps `three.webgpu.js` and `three.tsl.js` for a stub
  module that exports a fixed list of names.
- **Broken effects:**
  - `layers/render/shader/app/components/Effect/PostProcessing.vue` imports `EffectComposer` from
    the `@tresjs/post-processing` root. That is the WebGL composer, and it can't wrap
    WebGPU/TSL scenes.
  - `Effect/Bloom.vue` and `Effect/ChromaticAberration.vue` are empty `<slot />` stubs.
  - Nothing in `apps/` or `layers/` uses these three components, so you can replace them freely.
- **Layer's own uniform system:** `layers/render/shader/app/composables/` has its own
  `useUniforms.ts`, plus `useShaderFloat`, `useShaderColor`, `useShaderVec2`,
  `useUniformWatchers` (with `useUniformWatchers.test.ts`), `useShaderPipeline.ts` and
  `useShaderRuntime.ts`. `useUniforms` is auto-imported by Nuxt, so its name collides with
  core's new `useUniforms`.
- **Pipeline blocks:** the `Pipeline/*.client.vue` blocks register TSL functions with the
  context from `useShaderPipeline()`. Adding or removing a block bumps `version`, which
  recompiles the material.

## Phase 1: upgrade packages

1. In the `catalog:` section of `pnpm-workspace.yaml`, set:
   - `@tresjs/core: ^5.12.0`
   - `@tresjs/cientos: ^5.13.0`
   - `@tresjs/nuxt: ^5.10.0`
   - `@tresjs/post-processing: ^3.14.0`
2. Leave the `three: '0.184.0'` override alone. WebGPU post-processing needs r183 or newer, so
   0.184 is enough. Bumping `three` affects the whole repo and is out of scope. Record it as a
   follow-up instead (see the last section).
3. Run `pnpm install`, then confirm the new versions with
   `pnpm why @tresjs/core @tresjs/post-processing`.
4. Read the "changes that affect existing WebGL scenes" section of the blog post. Grep the
   repo's `useLoop(` callers. Core now sorts `useLoop` priority across components, so check
   whether any caller depends on the old order. Look in `layers/render/canvas/app/composables/`
   (for example `useShaderTime.ts`) and in `layers/motion/**`.
5. Checks: `pnpm typecheck`, `pnpm lint` and `pnpm test` all pass. Also run
   `PLAYGROUND_LAYERS=core,canvas,shader pnpm dev` and load `/shader` and `/shader-pipeline`
   in Playwright. They must render, and the console must have no new errors. The SSR page load
   must not crash.
   - If SSR crashes with a missing export from `three/webgpu` or `three/tsl`, add the name to
     the `tslNames` list (or the class stubs) in `threeWebGPUSSRStub`.
   - Never import `@tresjs/core/webgpu` or `@tresjs/post-processing/webgpu` outside
     `.client.vue` files or client-only code.

Commit: `chore(render): upgrade @tresjs packages to November 2026 releases`

## Phase 2: WebGPU post-processing

Use `@tresjs/post-processing/webgpu` (3.12–3.14):

- `EffectComposer` renders effects in slot order.
- HDR effects (`Bloom`, `ChromaticAberration`, `DepthOfField`) run before tone mapping. LDR
  effects (`FXAA`, `SMAA`, `Film`) run after it. The stage wins over slot order.
- `defineEffect({ name, stage, props, create(input, { uniforms }) })` returns a Vue component.
  Each prop becomes a uniform with the same name, and `create` returns a `vec4`.
- Props follow three's TSL nodes, not the WebGL components. For example,
  `DepthOfField.focusDistance` is in world units.
- The composer needs a WebGPU canvas. The blog's example uses `TresCanvas` from
  `@tresjs/core/webgpu` with `:antialias="false"` when SMAA or FXAA is in use.

Steps:

1. Read the WebGPU post-processing docs page first and confirm the exact export names.
2. Move `ShaderCanvas.vue`'s WebGPU path to the WebGPU `TresCanvas`. Core's TSL composables only
   work inside `TresCanvas` from `@tresjs/core/webgpu` (core 5.10+), and the WebGPU composer is
   built on them, so this step is required.
   - When `webgpu` is true, render `TresCanvas` from `@tresjs/core/webgpu`. When it's false,
     keep the `@tresjs/core` `TresCanvas` exactly as it is. A `v-if`/`v-else` on two imported
     components is fine. Keep the props, emits, `dpr` range, tone mapping and colour space the
     same.
   - The WebGPU `TresCanvas` already passes `antialias`, `alpha`, `depth`, `stencil`,
     `powerPreference` and `logarithmicDepthBuffer` to `WebGPURenderer`. Delete the
     hand-written `webgpuRendererFactory` unless it still sets something those don't cover. If
     you keep a factory, import `TresRendererSetupContext` from `@tresjs/core/webgpu`.
   - Node materials (`<TresMeshBasicNodeMaterial>` and others) work as tags under the WebGPU
     entry without `extend()`.
   - Forward the canvas's `error` event (a `TresRendererError`, raised when no renderer can
     start) as a new `error` emit on `ShaderCanvas`. Add a small fallback slot or message so a
     failed renderer doesn't leave a blank box.
   - Don't set `tres: { renderer: 'webgpu' }` in any `nuxt.config.ts`. It's app-wide and would
     move every `TresCanvas` in the repo, including WebGL ones, to WebGPU. Use explicit
     imports instead.
   - The docs say an explicit `@tresjs/core/webgpu` import is not client-only. Make sure
     `ShaderCanvas` only renders on the client (callers already use `.client.vue` or
     `<ClientOnly>`; check them), and that `threeWebGPUSSRStub` still keeps SSR alive.
   - Stop and report if any of this would change the WebGL path.
3. Fix `useRendererCapabilities.ts` so it detects the backend with
   `'isWebGPUBackend' in renderer.backend` (the check the WebGPU docs use). A `WebGPURenderer`
   running on WebGL2 must report `backend: 'webgl'` and `isWebGPU: false`. Add a unit test with
   both shapes of mocked renderer.
4. Rewrite `Effect/PostProcessing.vue` as `Effect/PostProcessing.client.vue`.
   - Wrap `EffectComposer` from `@tresjs/post-processing/webgpu`.
   - Keep the `enabled` prop. Don't toggle with `v-if`, because that recompiles the shader.
     Pass `enabled` through, or zero out the effects, as the docs recommend.
5. Rename `Effect/Bloom.vue` to `Effect/Bloom.client.vue` and replace the stub with a thin wrapper
   around the `/webgpu` `Bloom`. Pass its props through with typed `defineProps` and defaults
   that match three's node. Do the same for `Effect/ChromaticAberration.client.vue`.
6. Add wrappers in the same style for `DepthOfField`, `FXAA`, `SMAA` and `Film`.
7. Port two pipeline blocks to scene-level effects with `defineEffect`, so the pattern exists:
   - `Effect/FilmGrain.client.vue` at `stage: 'ldr'`, reusing the TSL logic from
     `Pipeline/FilmGrain.client.vue` and the helpers in `app/utils/tsl/`.
   - `Effect/Scanlines.client.vue` at `stage: 'ldr'`, from `Pipeline/Scanlines.client.vue`.
   - Don't delete or change the existing `Pipeline/*` blocks. They do a different job: they
     feed a material's colour graph, not the whole scene.
8. Add each new or renamed component to `docs/component-levels.md`.
   `tests/vitest/component-levels.test.ts` fails without a row. Effects are `behaviour` unless
   the doc's definitions say otherwise.
9. Add a playground demo: a small section or page in `apps/playground` that renders a lit mesh
   inside `<ShaderCanvas webgpu>` with `<EffectPostProcessing>`, `<EffectBloom>`, `<EffectSMAA>`
   and `<EffectFilmGrain>`. Give each effect an on/off control that sets its strength or amount
   to 0 rather than unmounting it.
10. Update `docs/shaderGuide.md` with a short "Post-processing (WebGPU)" section covering stage
   order and the strength-to-0 rule.
11. Checks:
   - `pnpm typecheck`, `pnpm lint` and `pnpm test` pass. That includes
     `tests/vitest/layer-extends.test.ts`, which `shader` passes because it already extends
     `canvas`.
   - The playground demo renders in Playwright with no console errors. Take a screenshot with
     effects off and with Bloom on. They must look different.
   - A dev build console must show no stage-order warning from the composer.

Commit: `feat(shader): WebGPU post-processing effects via @tresjs/post-processing/webgpu`

## Phase 3: lint guard

In the root `eslint.config.mjs`, add a block scoped to `layers/render/shader/**/*.{ts,vue}`:

```js
{
  files: ['layers/render/shader/**/*.{ts,vue}'],
  rules: {
    'no-restricted-imports': ['error', {
      paths: [{
        name: '@tresjs/post-processing',
        message: 'The shader layer is WebGPU/TSL. Import from @tresjs/post-processing/webgpu.',
      }],
    }],
  },
},
```

Notes:

- `pnpm lint:sync` overwrites `eslint.config.mjs` from the `tooling-config` repo. Put this block
  next to any other layer-specific blocks, and note in the commit message that it must be
  carried over to `tooling-config` or it will be lost on the next sync.
- Don't add `@tresjs/eslint-config`. It's an antfu-based style preset that conflicts with this
  repo's Prettier/oxfmt and Vue rules, and it has no TresJS-specific rules.
- Check that the rule fires: temporarily add the root import to a file in the layer, confirm
  `pnpm lint` fails, then revert.

Commit: `chore(lint): forbid WebGL post-processing entry in shader layer`

## Phase 4 (optional): core TSL composables

Do this only after phases 1–3 have been merged or approved. Core's `useUniforms`, `useUniform`,
`useNodes`, `useLocalNodes` and `useRenderPipeline` from `@tresjs/core/webgpu` are
**experimental**, and their API may change in a minor release.

Approach: replace internals, not the public API.

1. Don't change the layer's exported composable names or signatures. Consumers and the
   `Pipeline/*` blocks must not need edits.
2. Behind an app config flag `shader.useCoreTSL` (default `false`, declared in the layer's
   `app/app.config.ts` and typed), make the layer's `useUniforms.ts` delegate to core's
   `useUniforms` when it's called inside a `TresCanvas`.
   - Import core's version under an alias (`import { useUniforms as useCoreUniforms } from
     '@tresjs/core/webgpu'`) so it doesn't collide with the auto-import.
   - Fall back to the current implementation outside a canvas context.
   - What this adds: a per-canvas store, ref and getter inputs, and automatic frame requests in
     `on-demand` render mode.
3. In `useShaderPipeline.ts`, test `useNodes` for shared sub-graphs (noise, the UV node) so they
   are built once per canvas. Only do this if it removes code. If it doesn't fit the
   register/`version` model cleanly, stop and write up why instead.
4. Pilot one material on tags instead of a primitive. Rewrite the smallest material,
   `Material/Fresnel.client.vue`, as `<TresMeshBasicNodeMaterial>` (or whichever node material
   it builds today), with its nodes coming from `useLocalNodes`.
   - This removes the manual `material.dispose()` and the `<primitive>`.
   - Put `useLocalNodes`'s structural inputs in its `sources` array.
   - Keep it only if it looks identical and the code is shorter. Don't convert the other
     materials in this pass.
5. Checks:
   - Every existing test passes with the flag on and with it off.
   - Run `useUniformWatchers.test.ts` both ways.
   - The `/shader-pipeline` playground page looks the same either way. Compare screenshots.

### Store rules that will bite (from the TSL composables docs)

- **Entries outlive components.** A uniform, node or pass registered by a component stays in
  the canvas store after the component unmounts, including when a `v-if` hides it. Pipeline
  blocks mount and unmount all the time, so call the returned `removeUniforms`/`removeNodes` in
  `onScopeDispose`, or the store fills with dead entries.
- **First registration wins.** If two components register the same name, the second one gets
  the first one's entry. Two `<ShaderPipeline>`s on one canvas, or two of the same block in a
  `v-for`, would silently share uniforms. Give each pipeline instance its own scope, for
  example from `useId()`, and register everything under it.
- **Per-frame values don't go through refs.** Time and mouse
  (`useShaderTime`, `useMousePosition`, `useWindowMouseUniform`) should write
  `uniform.value` inside `onBeforeRender` from `useLoop()`. Destructure the uniform into a
  local variable first: the docs say reading through the returned object is about 200 times
  slower. Use refs and getters only for values that change occasionally.
- **`useLocalNodes` doesn't track props.** Its creator runs untracked. A prop that changes the
  graph's *structure* (octave count, which generator) must go in the `sources` array. A prop
  that only changes a *value* must be a uniform. A dev warning about frequent rebuilds means a
  value was treated as structure.
- **Installing nodes on the scene:** for blocks that set `scene.fogNode` or
  `scene.backgroundNode`, use `useLocalNodes`'s function form, which returns a cleanup. The
  old install is undone before every rebuild and on unmount.
- **One render pipeline per canvas.** The WebGPU `EffectComposer` from Phase 2 already uses
  `useRenderPipeline`. Never call `useRenderPipeline` with callbacks elsewhere in a canvas that
  has an `EffectComposer`. If you do, the last one to mount wins and the other is dropped,
  with only a warning. Calling it with no arguments (read-only) is fine.
- **Canvas scope only.** These composables only work in components inside the
  `@tresjs/core/webgpu` `TresCanvas`. `Shader/Background.client.vue` manages its own
  renderer, so it must keep the current implementation whatever the flag says.

Commit: `feat(shader): optional core TSL composables behind shader.useCoreTSL`

## Out of scope (record as follow-ups, don't do)

- Removing the `three: '0.184.0'` override to reach r186. If you do it later: with `samples: 1`
  on a WebGPU FBO, three r186 drops to about 1 fps, so check any `useFBO` usage.
- Cientos WebGPU materials (`ContactShadows`, `MeshTransmissionMaterial` and others). They're
  relevant to `canvas`, not `shader`.
- Rapier, Klipp, and the `extend` attach/assign changes. The shader layer doesn't use them.
- Merging or reshaping any Tier 6 layers.
- GPU timings in `useShaderPerf`. It currently times frames with `performance.now()` on the
  CPU. Real GPU timing needs `trackTimestamp: true`, which the default WebGPU `TresCanvas`
  doesn't pass, so it would need a custom `:renderer` factory.
- Converting the rest of the `Material/*` components from `<primitive>` to node-material tags,
  pending the Fresnel pilot in Phase 4.

## Done when

- [ ] `@tresjs/*` are at the November 2026 versions, and the lockfile is updated.
- [ ] `ShaderCanvas` uses the `@tresjs/core/webgpu` `TresCanvas` for `webgpu`, emits `error`,
      and leaves the WebGL path unchanged.
- [ ] `useRendererCapabilities` reports a WebGL2 fallback correctly, and a test covers it.
- [ ] The `Effect/*` components are real WebGPU wrappers, and there are no empty stubs.
- [ ] Two `defineEffect` effects (FilmGrain, Scanlines) exist with the right stages.
- [ ] Every new component has a row in `docs/component-levels.md`.
- [ ] The playground demo renders, and screenshots show effects working.
- [ ] The lint guard is in place and has been seen to fire.
- [ ] `pnpm typecheck`, `pnpm lint` and `pnpm test` pass.
- [ ] Phase 4 is done behind a default-off flag, or explicitly skipped with a reason.
- [ ] The final message lists any check that was skipped or failed, with its output.
