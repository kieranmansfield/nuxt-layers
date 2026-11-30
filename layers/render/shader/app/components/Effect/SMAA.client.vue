<script setup lang="ts">
  // LDR stage. Pair with <ShaderCanvas webgpu :antialias="false">.
  import { SMAA } from '@tresjs/post-processing/webgpu'
</script>

<template>
  <SMAA />
</template>
