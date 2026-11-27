<template>
  <div class="surface-card flex flex-col rounded-2xl border p-5 transition hover:shadow-theme-md">
    <div class="flex items-center gap-3">
      <Logo :src="company.logo" :name="company.name" size="md" />
      <div class="min-w-0">
        <h3 class="truncate text-base font-semibold text-heading">{{ company.name }}</h3>
        <p class="truncate text-xs text-muted">{{ company.industry }}</p>
      </div>
    </div>

    <p class="mt-4 line-clamp-2 text-sm text-muted">{{ company.about }}</p>

    <div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
      <span class="flex items-center gap-1">
        <IconBase name="map-pin" :size="13" /> {{ company.location }}
      </span>
      <span class="flex items-center gap-1">
        <IconBase name="users" :size="13" /> {{ t(`companies.sizes.${company.size}`) }}
      </span>
    </div>

    <div class="mt-4 flex items-center justify-between border-t border-themed pt-4">
      <span class="text-xs font-medium text-brand-600 dark:text-brand-400">
        {{ t('companies.openJobs', openCount) }}
      </span>
      <RouterLink
        :to="`/vagas?empresa=${company.id}`"
        class="flex items-center gap-1.5 text-xs font-medium text-body transition hover:text-brand-600"
      >
        {{ t('companies.viewJobs') }} <IconBase name="arrow-right" :size="14" />
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useJobsStore } from '@/stores/jobs'
import { openJobsCount } from '@/data/query'
import IconBase from '@/components/ui/IconBase.vue'
import Logo from './Logo.vue'
import type { Company } from '@/data/types'

const props = defineProps<{ company: Company }>()

const { t } = useI18n()
const jobsStore = useJobsStore()

const openCount = computed(() => openJobsCount(jobsStore.jobs, props.company.id))
</script>
