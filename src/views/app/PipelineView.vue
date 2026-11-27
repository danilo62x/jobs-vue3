<template>
  <EmptyState v-if="!job" icon="briefcase" :title="t('jobs.empty')">
    <template #action>
      <RouterLink to="/app/vagas" class="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
        {{ t('ats.backToJobs') }}
      </RouterLink>
    </template>
  </EmptyState>

  <div v-else>
    <PageHeader
      :title="job.title"
      :subtitle="`${companyName(jobsStore.companies, job.companyId)} · ${t('jobs.candidates', candidateCount(jobsStore.candidates, job.id))}`"
      :crumbs="[{ label: t('appNav.jobs'), to: '/app/vagas' }, { label: job.title }]"
    />

    <PipelineBoard :job-id="jobId" @card-click="(c) => (active = c)" />

    <ModalBase :model-value="active !== null" :title="t('ats.candidate.title')" size="md" @update:model-value="active = null">
      <div v-if="active" class="space-y-5">
        <div class="flex items-center gap-3">
          <Avatar :src="active.avatar" :name="active.name" size="lg" />
          <div class="min-w-0 flex-1">
            <p class="text-base font-semibold text-heading">{{ active.name }}</p>
            <p class="text-sm text-muted">{{ active.headline }}</p>
          </div>
          <ScoreBadge :score="active.score" size="md" />
        </div>

        <dl class="grid grid-cols-2 gap-4 text-sm">
          <div><dt class="text-xs text-muted">{{ t('ats.candidate.contact') }}</dt><dd class="font-medium text-heading">{{ active.email }}</dd></div>
          <div><dt class="text-xs text-muted">{{ t('ats.candidate.location') }}</dt><dd class="font-medium text-heading">{{ active.location }}</dd></div>
          <div><dt class="text-xs text-muted">{{ t('ats.candidate.source') }}</dt><dd class="font-medium text-heading">{{ active.source }}</dd></div>
          <div><dt class="text-xs text-muted">{{ t('ats.candidate.appliedAt') }}</dt><dd class="font-medium text-heading">{{ formatDate(active.appliedAt, locale) }}</dd></div>
        </dl>

        <div v-if="active.skills.length > 0">
          <p class="mb-2 text-xs text-muted">{{ t('ats.candidate.skills') }}</p>
          <div class="flex flex-wrap gap-1.5">
            <SkillTag v-for="s in active.skills" :key="s" :label="s" />
          </div>
        </div>

        <div>
          <p class="text-xs text-muted">{{ t('ats.candidate.resume') }}</p>
          <p class="mt-1 rounded-lg border border-themed p-3 text-sm text-body">{{ active.resume }}</p>
        </div>

        <div>
          <p class="mb-2 text-xs text-muted">{{ t('ats.moveTo') }}</p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="s in PIPELINE_STAGES"
              :key="s.id"
              type="button"
              :disabled="s.id === active.stage"
              class="disabled:opacity-40"
              @click="onMove(s.id)"
            >
              <Badge :color="s.id === active.stage ? 'brand' : 'gray'" dot>{{ t(`stages.${s.id}`) }}</Badge>
            </button>
          </div>
        </div>

        <RouterLink to="/app/vagas" class="flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700">
          <IconBase name="arrow-right" :size="14" class="rotate-180" /> {{ t('ats.backToJobs') }}
        </RouterLink>
      </div>
    </ModalBase>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useJobsStore } from '@/stores/jobs'
import { useUiStore } from '@/stores/ui'
import { PIPELINE_STAGES, getStage } from '@/data/stages'
import { companyName, candidateCount } from '@/data/query'
import { formatDate } from '@/lib/format'
import type { Candidate, StageId } from '@/data/types'
import PageHeader from '@/components/app/PageHeader.vue'
import PipelineBoard from '@/components/jobs/PipelineBoard.vue'
import ModalBase from '@/components/ui/ModalBase.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import Avatar from '@/components/ui/Avatar.vue'
import Badge from '@/components/ui/Badge.vue'
import ScoreBadge from '@/components/jobs/ScoreBadge.vue'
import SkillTag from '@/components/jobs/SkillTag.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t, locale } = useI18n()
const route = useRoute()
const jobsStore = useJobsStore()
const ui = useUiStore()

const jobId = computed(() => Number(route.params.id))
const job = computed(() => jobsStore.jobs.find((j) => j.id === jobId.value))

const active = ref<Candidate | null>(null)

function onMove(stage: StageId) {
  if (!active.value) return
  jobsStore.moveStage(active.value.id, stage)
  ui.notifySuccess(t('ats.moved', { stage: t(`stages.${getStage(stage).id}`) }))
  active.value = { ...active.value, stage }
}
</script>
