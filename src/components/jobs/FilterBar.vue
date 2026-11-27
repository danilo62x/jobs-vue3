<template>
  <div class="surface-card flex flex-wrap items-center gap-3 rounded-2xl border p-3">
    <div v-if="showQuery" class="relative min-w-[200px] flex-1">
      <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
        <IconBase name="search" :size="16" />
      </span>
      <input
        :value="query ?? ''"
        :placeholder="queryPlaceholder ?? t('common.search')"
        class="focus-ring h-10 w-full rounded-lg border border-themed bg-transparent py-2 pl-9 pr-3 text-sm text-body"
        @input="emit('update:query', ($event.target as HTMLInputElement).value)"
      />
    </div>

    <div v-if="secondary" class="relative min-w-[160px]">
      <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
        <IconBase name="map-pin" :size="16" />
      </span>
      <input
        :value="secondary.value"
        :placeholder="secondary.placeholder"
        class="focus-ring h-10 w-full rounded-lg border border-themed bg-transparent py-2 pl-9 pr-3 text-sm text-body"
        @input="emit('update:secondary', ($event.target as HTMLInputElement).value)"
      />
    </div>

    <select
      v-for="s in selects"
      :key="s.key"
      :value="s.value"
      class="h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card"
      @change="emit('select-change', s.key, ($event.target as HTMLSelectElement).value)"
    >
      <option value="">{{ s.placeholder }}</option>
      <option v-for="o in s.options" :key="o.value" :value="o.value">{{ o.label }}</option>
    </select>

    <button
      v-if="resettable"
      type="button"
      class="flex h-10 items-center gap-1.5 rounded-lg border border-themed px-3 text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
      @click="emit('reset')"
    >
      <IconBase name="filter" :size="15" /> {{ t('common.clear') }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import IconBase from '@/components/ui/IconBase.vue'

export interface FilterSelect {
  key: string
  value: string
  options: { value: string; label: string }[]
  placeholder: string
}

withDefaults(
  defineProps<{
    query?: string
    queryPlaceholder?: string
    showQuery?: boolean
    secondary?: { value: string; placeholder: string }
    selects: FilterSelect[]
    resettable?: boolean
  }>(),
  { showQuery: true, resettable: true }
)

const emit = defineEmits<{
  (e: 'update:query', v: string): void
  (e: 'update:secondary', v: string): void
  (e: 'select-change', key: string, value: string): void
  (e: 'reset'): void
}>()

const { t } = useI18n()
</script>
