<script setup lang="ts">
defineProps<{
  name: string,
  label: string
  type?: string
  placeholder?: string,
  autocomplete?: string,
}>()
</script>

<template>
  <AppFormField v-slot="{ componentField }" :name="name">
    <AppFormItem>
      <AppFormLabel>
        {{ label }}
      </AppFormLabel>
      <div class="relative">
        <AppFormControl>
          <slot :component-field="componentField">
            <AppInput v-bind="componentField" :type="type" :placeholder="placeholder" :autocomplete="autocomplete" />
          </slot>
        </AppFormControl>
        <slot name="suffix" />
      </div>
      <AppFormMessage />
    </AppFormItem>
  </AppFormField>
</template>
