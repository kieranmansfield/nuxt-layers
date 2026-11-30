<script setup lang="ts">
  // LDR stage. Pair with <ShaderCanvas webgpu :antialias="false">.
  import { FXAA } from '@tresjs/post-processing/webgpu'
</script>

<template>
  <FXAA />
</template>
