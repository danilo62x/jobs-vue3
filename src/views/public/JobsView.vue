<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="mb-6">
      <h1 class="text-3xl font-bold text-heading">{{ t('jobs.title') }}</h1>
      <p class="mt-1 text-sm text-muted">{{ t('jobs.subtitle') }}</p>
    </div>

    <FilterBar
      :query="search.filters.query"
      :query-placeholder="t('jobs.searchTitle')"
      :secondary="{ value: search.filters.location ?? '', placeholder: t('jobs.locationPlaceholder') }"
      :selects="selects"
      @update:query="(v) => search.setFilter('query', v)"
      @update:secondary="(v) => search.setFilter('location', v)"
      @select-change="(key, value) => search.setFilter(key as 'area', value)"
      @reset="search.reset()"
    />

    <p class="mt-6 text-sm text-muted">{{ t('jobs.results', filtered.length) }}</p>

    <EmptyState v-if="filtered.length === 0" icon="briefcase" :title="t('jobs.empty')" :description="t('jobs.emptyDesc')" />
    <template v-else>
      <div class="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <JobCard v-for="j in pageItems" :key="j.id" :job="j" />
      </div>
      <div class="mt-8">
        <Pagination :page="page" :total-pages="totalPages" @change="(p) => (page = p)" />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useJobsStore } from '@/stores/jobs'
import { useSearchStore } from '@/stores/search'
import { filterJobs, paginate } from '@/data/query'
import { JOB_LEVELS, JOB_MODES, JOB_REGIMES, JOB_AREAS } from '@/data/options'
import JobCard from '@/components/jobs/JobCard.vue'
import FilterBar, { type FilterSelect } from '@/components/jobs/FilterBar.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import Pagination from '@/components/jobs/Pagination.vue'

const PAGE_SIZE = 9

const { t } = useI18n()
const route = useRoute()
const jobsStore = useJobsStore()
const search = useSearchStore()

const page = ref(1)

onMounted(() => {
  const company = route.query.empresa
  if (company) search.setMany({ companyId: Number(company) })
})

const filtered = computed(() =>
  filterJobs(jobsStore.jobs, {
    openOnly: true,
    query: search.filters.query,
    location: search.filters.location,
    area: search.filters.area,
    level: search.filters.level,
    regime: search.filters.regime,
    mode: search.filters.mode,
    companyId: search.filters.companyId,
  })
)

watch(
  () => filtered.value.length,
  () => {
    page.value = 1
  }
)

const pageItems = computed(() => paginate(filtered.value, page.value, PAGE_SIZE))
const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / PAGE_SIZE)))

const selects = computed<FilterSelect[]>(() => [
  { key: 'area', value: search.filters.area ?? '', placeholder: t('jobs.filters.area'), options: JOB_AREAS.map((a) => ({ value: a, label: t(`areas.${a}`) })) },
  { key: 'level', value: search.filters.level ?? '', placeholder: t('jobs.filters.level'), options: JOB_LEVELS.map((l) => ({ value: l, label: t(`jobs.levels.${l}`) })) },
  { key: 'regime', value: search.filters.regime ?? '', placeholder: t('jobs.filters.regime'), options: JOB_REGIMES.map((r) => ({ value: r, label: t(`jobs.regimes.${r}`) })) },
  { key: 'mode', value: search.filters.mode ?? '', placeholder: t('jobs.filters.mode'), options: JOB_MODES.map((m) => ({ value: m, label: t(`jobs.modes.${m}`) })) },
])
</script>
