<template>
  <nav v-if="totalPages > 1" class="flex items-center justify-center gap-1" aria-label="Pagination">
    <button
      type="button"
      :disabled="page === 1"
      class="focus-ring flex h-9 w-9 items-center justify-center rounded-lg border border-themed text-body disabled:opacity-40"
      aria-label="Previous"
      @click="emit('change', Math.max(1, page - 1))"
    >
      <IconBase name="chevron-right" :size="16" class="rotate-180" />
    </button>

    <button
      v-for="p in pages"
      :key="p"
      type="button"
      :aria-current="p === page ? 'page' : undefined"
      class="flex h-9 min-w-9 items-center justify-center rounded-lg border px-3 text-sm font-medium transition"
      :class="
        p === page
          ? 'border-brand-500 bg-brand-500 text-white'
          : 'border-themed text-body hover:bg-gray-50 dark:hover:bg-gray-800'
      "
      @click="emit('change', p)"
    >
      {{ p }}
    </button>

    <button
      type="button"
      :disabled="page === totalPages"
      class="focus-ring flex h-9 w-9 items-center justify-center rounded-lg border border-themed text-body disabled:opacity-40"
      aria-label="Next"
      @click="emit('change', Math.min(totalPages, page + 1))"
    >
      <IconBase name="chevron-right" :size="16" />
    </button>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import IconBase from '@/components/ui/IconBase.vue'

const props = defineProps<{
  page: number
  totalPages: number
}>()

const emit = defineEmits<{ (e: 'change', page: number): void }>()

const pages = computed(() => Array.from({ length: props.totalPages }, (_, i) => i + 1))
</script>
