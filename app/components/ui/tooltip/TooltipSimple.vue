<script setup lang="ts">
defineProps<{
  content: string
}>()
</script>

<template>
  <AppTooltip>
    <AppTooltipTrigger as-child>
      <slot/>
    </AppTooltipTrigger>
    <AppTooltipContent>
      {{ content }}
    </AppTooltipContent>
  </AppTooltip>
</template>
