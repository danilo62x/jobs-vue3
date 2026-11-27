<template>
  <button
    v-if="clickable"
    type="button"
    class="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium transition hover:opacity-90"
    :class="active ? 'bg-brand-500 text-white' : 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'"
    @click="emit('click')"
  >
    {{ label }}
  </button>
  <span
    v-else
    class="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium transition"
    :class="active ? 'bg-brand-500 text-white' : 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'"
  >
    {{ label }}
  </span>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string
    active?: boolean
    clickable?: boolean
  }>(),
  { active: false, clickable: false }
)

const emit = defineEmits<{ (e: 'click'): void }>()
</script>
