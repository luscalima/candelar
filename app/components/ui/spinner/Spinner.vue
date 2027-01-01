<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "@/lib/utils"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <Icon
    name="ph:circle-notch-bold"
    role="status"
    aria-label="Carregando"
    :class="cn('size-4 animate-spin', props.class)"
  />
</template>
