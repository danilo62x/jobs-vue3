<template>
  <div>
    <PageHeader :title="t('candidates.title')" :subtitle="t('candidates.subtitle')" />

    <FilterBar
      :query="query"
      :query-placeholder="t('candidates.searchPlaceholder')"
      :selects="selects"
      @update:query="(v) => (query = v)"
      @select-change="onSelectChange"
      @reset="reset"
    />

    <div class="surface-card mt-6 overflow-hidden rounded-2xl border">
      <EmptyState v-if="filtered.length === 0" icon="users" :title="t('candidates.empty')" />
      <div v-else class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead>
            <tr class="border-b border-themed text-muted">
              <th class="px-5 py-3 font-medium">{{ t('candidates.columns.name') }}</th>
              <th class="px-5 py-3 font-medium">{{ t('candidates.columns.job') }}</th>
              <th class="px-5 py-3 font-medium">{{ t('candidates.columns.stage') }}</th>
              <th class="px-5 py-3 font-medium">{{ t('candidates.columns.score') }}</th>
              <th class="px-5 py-3 font-medium">{{ t('candidates.columns.applied') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="c in filtered"
              :key="c.id"
              class="cursor-pointer border-b border-themed last:border-0 hover:bg-gray-50 dark:hover:bg-white/5"
              @click="active = c"
            >
              <td class="px-5 py-3">
                <div class="flex items-center gap-3">
                  <Avatar :src="c.avatar" :name="c.name" size="sm" />
                  <div>
                    <p class="font-medium text-heading">{{ c.name }}</p>
                    <p class="text-xs text-muted">{{ c.headline }}</p>
                  </div>
                </div>
              </td>
              <td class="px-5 py-3 text-body">{{ jobTitle(jobsStore.jobs, c.jobId) }}</td>
              <td class="px-5 py-3"><StatusPill :stage="c.stage" /></td>
              <td class="px-5 py-3"><ScoreBadge :score="c.score" /></td>
              <td class="px-5 py-3 text-muted">{{ formatDate(c.appliedAt, locale) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Drawer :model-value="active !== null" :title="t('candidates.detail')" @update:model-value="active = null">
      <div v-if="active" class="space-y-6">
        <div class="flex items-center gap-3">
          <Avatar :src="active.avatar" :name="active.name" size="lg" />
          <div class="min-w-0 flex-1">
            <p class="text-base font-semibold text-heading">{{ active.name }}</p>
            <p class="text-sm text-muted">{{ active.headline }}</p>
          </div>
          <ScoreBadge :score="active.score" size="md" />
        </div>

        <div class="space-y-3 text-sm">
          <div class="flex items-center gap-2 text-body"><IconBase name="briefcase" :size="15" class="text-muted" /> {{ jobTitle(jobsStore.jobs, active.jobId) }}</div>
          <div class="flex items-center gap-2 text-body"><IconBase name="mail" :size="15" class="text-muted" /> {{ active.email }}</div>
          <div class="flex items-center gap-2 text-body"><IconBase name="phone" :size="15" class="text-muted" /> {{ active.phone }}</div>
          <div class="flex items-center gap-2 text-body"><IconBase name="map-pin" :size="15" class="text-muted" /> {{ active.location }}</div>
          <div class="flex items-center gap-2 text-body"><StatusPill :stage="active.stage" /> <span class="text-muted">· {{ getStage(active.stage).nameKey }}</span></div>
        </div>

        <div v-if="active.skills.length > 0">
          <p class="mb-2 text-xs font-medium text-muted">{{ t('ats.candidate.skills') }}</p>
          <div class="flex flex-wrap gap-1.5">
            <SkillTag v-for="s in active.skills" :key="s" :label="s" />
          </div>
        </div>

        <div>
          <p class="mb-1 text-xs font-medium text-muted">{{ t('ats.candidate.resume') }}</p>
          <p class="rounded-lg border border-themed p-3 text-sm text-body">{{ active.resume }}</p>
        </div>
      </div>
    </Drawer>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useJobsStore } from '@/stores/jobs'
import { allSkills, filterCandidates, jobTitle } from '@/data/query'
import { STAGES, getStage } from '@/data/stages'
import { formatDate } from '@/lib/format'
import type { Candidate } from '@/data/types'
import PageHeader from '@/components/app/PageHeader.vue'
import FilterBar, { type FilterSelect } from '@/components/jobs/FilterBar.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import Drawer from '@/components/ui/Drawer.vue'
import Avatar from '@/components/ui/Avatar.vue'
import ScoreBadge from '@/components/jobs/ScoreBadge.vue'
import SkillTag from '@/components/jobs/SkillTag.vue'
import StatusPill from '@/components/jobs/StatusPill.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t, locale } = useI18n()
const jobsStore = useJobsStore()

const query = ref('')
const jobFilter = ref('')
const stageFilter = ref('')
const skillFilter = ref('')
const active = ref<Candidate | null>(null)

const skills = computed(() => allSkills(jobsStore.candidates))

const filtered = computed(() =>
  filterCandidates(jobsStore.candidates, {
    query: query.value,
    jobId: jobFilter.value ? Number(jobFilter.value) : '',
    stage: stageFilter.value,
    skill: skillFilter.value,
  })
)

const selects = computed<FilterSelect[]>(() => [
  { key: 'job', value: jobFilter.value, placeholder: t('candidates.filters.job'), options: jobsStore.jobs.map((j) => ({ value: String(j.id), label: j.title })) },
  { key: 'stage', value: stageFilter.value, placeholder: t('candidates.filters.stage'), options: STAGES.map((s) => ({ value: s.id, label: t(`stages.${s.id}`) })) },
  { key: 'skill', value: skillFilter.value, placeholder: t('candidates.filters.skill'), options: skills.value.map((s) => ({ value: s, label: s })) },
])

function onSelectChange(key: string, value: string) {
  if (key === 'job') jobFilter.value = value
  else if (key === 'stage') stageFilter.value = value
  else if (key === 'skill') skillFilter.value = value
}
function reset() {
  query.value = ''
  jobFilter.value = ''
  stageFilter.value = ''
  skillFilter.value = ''
}
</script>
