<template>
  <img
    v-if="src"
    :src="src"
    :alt="name"
    class="shrink-0 rounded-xl border border-themed object-cover"
    :class="SIZE_MAP[size]"
  />
  <span
    v-else
    class="flex shrink-0 items-center justify-center rounded-xl bg-brand-500 font-bold text-white"
    :class="SIZE_MAP[size]"
  >
    {{ initials }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type Size = 'sm' | 'md' | 'lg'

const props = withDefaults(
  defineProps<{
    src?: string
    name: string
    size?: Size
  }>(),
  { size: 'md' }
)

const SIZE_MAP: Record<Size, string> = {
  sm: 'h-9 w-9 text-xs',
  md: 'h-12 w-12 text-sm',
  lg: 'h-16 w-16 text-lg',
}

const initials = computed(() =>
  props.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')
)
</script>
