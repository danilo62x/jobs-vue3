<template>
  <div class="surface-card flex flex-col rounded-2xl border p-5 transition hover:shadow-theme-md">
    <div class="flex items-start gap-3">
      <Logo :src="company?.logo" :name="company?.name ?? '?'" size="md" />
      <div class="min-w-0 flex-1">
        <h3 class="truncate text-base font-semibold text-heading">{{ job.title }}</h3>
        <p class="mt-0.5 truncate text-xs text-muted">{{ company?.name ?? '—' }}</p>
      </div>
      <StatusPill v-if="variant === 'admin'" :status="job.status" />
    </div>

    <div class="mt-4 flex flex-wrap gap-2">
      <Badge color="gray" icon="map-pin">{{ job.location }}</Badge>
      <Badge color="gray">{{ t(`jobs.modes.${job.mode}`) }}</Badge>
      <Badge color="gray">{{ t(`jobs.levels.${job.level}`) }}</Badge>
      <Badge color="gray">{{ t(`jobs.regimes.${job.regime}`) }}</Badge>
    </div>

    <p class="mt-4 line-clamp-2 text-sm text-muted">{{ job.description }}</p>

    <p class="mt-4 text-sm font-semibold text-brand-600 dark:text-brand-400">
      {{ formatSalary(job.salaryFrom, job.salaryTo, locale) }}
    </p>

    <div class="mt-4 flex items-center justify-between border-t border-themed pt-4">
      <template v-if="variant === 'public'">
        <span class="flex items-center gap-1 text-xs text-muted">
          <IconBase name="clock" :size="13" />
          {{ timeAgo(job.postedAt, locale) }}
        </span>
        <RouterLink
          :to="`/vagas/${job.slug}`"
          class="flex items-center gap-1.5 rounded-lg bg-brand-500 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-brand-600"
        >
          {{ t('jobs.viewJob') }} <IconBase name="arrow-right" :size="14" />
        </RouterLink>
      </template>
      <template v-else>
        <span class="flex items-center gap-1.5 text-xs text-muted">
          <IconBase name="users" :size="14" />
          {{ t('jobs.candidates', candidateCount(jobsStore.candidates, job.id)) }}
        </span>
        <RouterLink
          :to="`/app/vagas/${job.id}`"
          class="flex items-center gap-1.5 rounded-lg border border-themed px-3.5 py-2 text-xs font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
        >
          {{ t('ats.openPipeline') }} <IconBase name="arrow-right" :size="14" />
        </RouterLink>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useJobsStore } from '@/stores/jobs'
import { candidateCount, companyById } from '@/data/query'
import { formatSalary, timeAgo } from '@/lib/format'
import IconBase from '@/components/ui/IconBase.vue'
import Badge from '@/components/ui/Badge.vue'
import Logo from './Logo.vue'
import StatusPill from './StatusPill.vue'
import type { Job } from '@/data/types'

const props = withDefaults(
  defineProps<{
    job: Job
    variant?: 'public' | 'admin'
  }>(),
  { variant: 'public' }
)

const { t, locale } = useI18n()
const jobsStore = useJobsStore()

const company = computed(() => companyById(jobsStore.companies, props.job.companyId))
</script>
