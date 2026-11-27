<template>
  <button
    type="button"
    class="flex w-full items-center gap-3 rounded-xl border border-themed bg-card-bg p-3 text-left transition surface-card hover:shadow-theme-md"
    @click="emit('click')"
  >
    <Avatar :src="candidate.avatar" :name="candidate.name" size="md" />
    <div class="min-w-0 flex-1">
      <p class="truncate text-sm font-semibold text-heading">{{ candidate.name }}</p>
      <p class="truncate text-xs text-muted">{{ jobTitle(jobsStore.jobs, candidate.jobId) }}</p>
    </div>
    <span class="hidden text-xs text-muted sm:block">{{ formatDate(candidate.appliedAt, locale) }}</span>
    <StatusPill :stage="candidate.stage" />
    <ScoreBadge :score="candidate.score" />
  </button>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useJobsStore } from '@/stores/jobs'
import { jobTitle } from '@/data/query'
import { formatDate } from '@/lib/format'
import Avatar from '@/components/ui/Avatar.vue'
import ScoreBadge from './ScoreBadge.vue'
import StatusPill from './StatusPill.vue'
import type { Candidate } from '@/data/types'

defineProps<{ candidate: Candidate }>()
const emit = defineEmits<{ (e: 'click'): void }>()

const { locale } = useI18n()
const jobsStore = useJobsStore()
</script>
