import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { JobFilters } from '@/data/query'

const EMPTY: JobFilters = {
  query: '',
  location: '',
  area: '',
  level: '',
  regime: '',
  mode: '',
}

/** Public job-board search + filter state (persisted across sessions). */
export const useSearchStore = defineStore(
  'jb-search',
  () => {
    const filters = ref<JobFilters>({ ...EMPTY })

    function setFilter<K extends keyof JobFilters>(key: K, value: JobFilters[K]) {
      filters.value[key] = value
    }
    function setMany(patch: Partial<JobFilters>) {
      filters.value = { ...filters.value, ...patch }
    }
    function reset() {
      filters.value = { ...EMPTY }
    }

    return { filters, setFilter, setMany, reset }
  },
  {
    persist: { pick: ['filters'] },
  }
)
