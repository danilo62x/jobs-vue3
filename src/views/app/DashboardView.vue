<template>
  <div>
    <PageHeader :title="t('dashboard.title')" :subtitle="t('dashboard.subtitle')" />

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <KpiCard :title="t('dashboard.kpis.openJobs')" :value="metrics.openJobs" icon="briefcase" accent="brand" trend="up" trend-value="+12%" />
      <KpiCard :title="t('dashboard.kpis.candidates')" :value="metrics.candidates" icon="users" accent="info" trend="up" trend-value="+8%" />
      <KpiCard :title="t('dashboard.kpis.hires')" :value="metrics.hires" icon="award" accent="success" trend="up" trend-value="+2" />
      <KpiCard
        :title="t('dashboard.kpis.avgTime')"
        :value="t('dashboard.kpis.days', metrics.avgTimeToHire)"
        icon="clock"
        accent="warning"
        trend="down"
        trend-value="-3d"
      />
    </div>

    <div class="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div class="surface-card rounded-2xl border p-5 lg:col-span-2">
        <h3 class="mb-4 text-base font-semibold text-heading">{{ t('dashboard.applicationsChart') }}</h3>
        <ApexChart type="area" :series="areaSeries" :options="areaOptions" :height="300" />
      </div>
      <div class="surface-card rounded-2xl border p-5">
        <h3 class="mb-4 text-base font-semibold text-heading">{{ t('dashboard.funnelChart') }}</h3>
        <FunnelChart :data="funnelData" :height="300" />
      </div>
    </div>

    <div class="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
      <!-- Recent jobs -->
      <div class="surface-card rounded-2xl border p-5">
        <div class="mb-4 flex items-center justify-between">
          <h3 class="text-base font-semibold text-heading">{{ t('dashboard.recentJobs') }}</h3>
          <RouterLink to="/app/vagas" class="text-sm font-medium text-brand-600 hover:text-brand-700">
            {{ t('common.viewAll') }}
          </RouterLink>
        </div>
        <ul class="divide-y divide-themed">
          <li v-for="j in recent" :key="j.id" class="flex items-center justify-between gap-3 py-3">
            <div class="min-w-0">
              <RouterLink :to="`/app/vagas/${j.id}`" class="truncate text-sm font-medium text-heading hover:text-brand-600">
                {{ j.title }}
              </RouterLink>
              <p class="mt-0.5 flex items-center gap-1 text-xs text-muted">
                <IconBase name="clock" :size="12" /> {{ timeAgo(j.postedAt, locale) }}
              </p>
            </div>
            <StatusPill :status="j.status" />
          </li>
        </ul>
      </div>

      <!-- Candidates to advance -->
      <div class="surface-card rounded-2xl border p-5">
        <h3 class="mb-4 text-base font-semibold text-heading">{{ t('dashboard.toAdvance') }}</h3>
        <p v-if="advance.length === 0" class="py-8 text-center text-sm text-muted">{{ t('dashboard.noToAdvance') }}</p>
        <ul v-else class="divide-y divide-themed">
          <li v-for="c in advance" :key="c.id" class="flex items-center gap-3 py-3">
            <Avatar :src="c.avatar" :name="c.name" size="sm" />
            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-medium text-heading">{{ c.name }}</p>
              <p class="truncate text-xs text-muted">
                {{ jobTitle(jobsStore.jobs, c.jobId) }} · {{ t(`stages.${getStage(c.stage).id}`) }}
              </p>
            </div>
            <ScoreBadge :score="c.score" />
            <button
              type="button"
              class="flex items-center gap-1 rounded-lg border border-themed px-2.5 py-1.5 text-xs font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
              @click="advanceCandidate(c.id, c.stage)"
            >
              {{ t('dashboard.advance') }} <IconBase name="arrow-right" :size="13" />
            </button>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import type { ApexOptions } from 'apexcharts'
import { useJobsStore } from '@/stores/jobs'
import { applicationsSeries, computeMetrics, funnel, jobTitle, candidatesToAdvance, recentJobs } from '@/data/query'
import { getStage, STAGES } from '@/data/stages'
import { timeAgo } from '@/lib/format'
import type { StageId } from '@/data/types'
import PageHeader from '@/components/app/PageHeader.vue'
import KpiCard from '@/components/ui/KpiCard.vue'
import ApexChart from '@/components/ui/ApexChart.vue'
import FunnelChart from '@/components/jobs/FunnelChart.vue'
import Avatar from '@/components/ui/Avatar.vue'
import ScoreBadge from '@/components/jobs/ScoreBadge.vue'
import IconBase from '@/components/ui/IconBase.vue'
import StatusPill from '@/components/jobs/StatusPill.vue'

const { t, locale } = useI18n()
const jobsStore = useJobsStore()

const metrics = computed(() => computeMetrics(jobsStore.jobs, jobsStore.candidates))
const series = applicationsSeries()
const funnelData = computed(() => funnel(jobsStore.candidates))
const recent = computed(() => recentJobs(jobsStore.jobs, 5))
const advance = computed(() => candidatesToAdvance(jobsStore.candidates, 5))

const areaOptions: ApexOptions = {
  chart: { type: 'area', stacked: false },
  xaxis: { categories: series.categories },
  fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
  stroke: { curve: 'smooth', width: 2 },
}
const areaSeries = computed(() => [
  { name: t('dashboard.applicationsChart'), data: series.applications },
  { name: t('dashboard.kpis.hires'), data: series.hires },
])

function advanceCandidate(id: number, current: StageId) {
  const idx = STAGES.findIndex((s) => s.id === current)
  const next = STAGES[Math.min(idx + 1, STAGES.length - 1)]
  jobsStore.moveStage(id, next.id)
}
</script>
