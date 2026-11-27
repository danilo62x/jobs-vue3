<template>
  <span
    class="inline-flex items-center justify-center gap-1 rounded-full font-semibold"
    :class="[dims, tone]"
  >
    {{ score }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    score: number
    size?: 'sm' | 'md'
  }>(),
  { size: 'sm' }
)

const dims = computed(() => (props.size === 'md' ? 'h-9 px-3 text-sm' : 'h-6 px-2 text-xs'))

const tone = computed(() => {
  if (props.score >= 80) return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (props.score >= 60) return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
})
</script>
