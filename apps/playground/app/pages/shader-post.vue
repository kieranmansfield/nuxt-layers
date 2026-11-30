<script setup lang="ts">
  definePageMeta({ layout: false })

  const { elapsed } = useShaderTime()

  // Toggles set strength to 0 instead of unmounting, so the scene shader never recompiles
  const bloomOn = ref(true)
  const smaaOn = ref(true)
  const grainOn = ref(true)
</script>

<template>
  <div class="bg-default flex min-h-screen flex-col gap-4 p-6">
    <header class="flex flex-wrap items-center gap-6">
      <h1 class="text-highlighted text-xl font-semibold">WebGPU post-processing</h1>
      <USwitch v-model="bloomOn" label="Bloom" data-testid="toggle-bloom" />
      <USwitch v-model="smaaOn" label="SMAA" data-testid="toggle-smaa" />
      <USwitch v-model="grainOn" label="Film grain" data-testid="toggle-grain" />
    </header>

    <div class="h-[70vh] overflow-hidden rounded-xl">
      <ClientOnly>
        <ShaderCanvas clear-color="#050505" :window-size="false" :antialias="false" webgpu>
          <TresPerspectiveCamera :position="[0, 0, 4]" />
          <TresAmbientLight :intensity="0.3" />
          <TresDirectionalLight :position="[2, 3, 2]" :intensity="2" />
          <TresMesh :rotation="[elapsed * 0.3, elapsed * 0.5, 0]">
            <TresTorusKnotGeometry :args="[0.8, 0.28, 160, 24]" />
            <TresMeshStandardMaterial
              color="#8b5cf6"
              emissive="#d946ef"
              :emissive-intensity="1.5"
            />
          </TresMesh>

          <EffectPostProcessing>
            <EffectBloom :strength="bloomOn ? 0.8 : 0" :radius="0.5" :threshold="0.4" />
            <!-- SMAA has no strength prop; it only mounts/unmounts on its own toggle -->
            <EffectSMAA v-if="smaaOn" />
            <EffectFilmGrain :intensity="grainOn ? 0.12 : 0" />
          </EffectPostProcessing>
        </ShaderCanvas>
      </ClientOnly>
    </div>
  </div>
</template>
