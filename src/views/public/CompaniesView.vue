<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="mb-6">
      <h1 class="text-3xl font-bold text-heading">{{ t('companies.title') }}</h1>
      <p class="mt-1 text-sm text-muted">{{ t('companies.subtitle') }}</p>
    </div>

    <div class="relative max-w-md">
      <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
        <IconBase name="search" :size="16" />
      </span>
      <input
        v-model="query"
        :placeholder="t('common.search')"
        class="focus-ring h-11 w-full rounded-lg border border-themed bg-card-bg py-2 pl-9 pr-3 text-sm text-body surface-card"
      />
    </div>

    <EmptyState v-if="filtered.length === 0" icon="building" :title="t('companies.empty')" />
    <div v-else class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <CompanyCard v-for="c in filtered" :key="c.id" :company="c" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useJobsStore } from '@/stores/jobs'
import IconBase from '@/components/ui/IconBase.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import CompanyCard from '@/components/jobs/CompanyCard.vue'

const { t } = useI18n()
const jobsStore = useJobsStore()
const query = ref('')

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return jobsStore.companies
  return jobsStore.companies.filter(
    (c) => c.name.toLowerCase().includes(q) || c.industry.toLowerCase().includes(q)
  )
})
</script>
