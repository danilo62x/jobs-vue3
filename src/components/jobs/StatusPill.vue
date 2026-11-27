<template>
  <!-- Job publication status pill -->
  <Badge v-if="status" :color="JOB_COLOR[status]" dot>
    {{ t(`jobs.statuses.${status}`) }}
  </Badge>

  <!-- Application pipeline-stage pill -->
  <span
    v-else-if="stage"
    class="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300"
  >
    <span class="h-1.5 w-1.5 rounded-full" :style="{ backgroundColor: getStage(stage).color }" />
    {{ t(`stages.${stage}`) }}
  </span>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Badge from '@/components/ui/Badge.vue'
import { getStage } from '@/data/stages'
import type { JobStatus, StageId } from '@/data/types'

type Color = 'brand' | 'success' | 'warning' | 'error' | 'gray'

defineProps<{
  status?: JobStatus
  stage?: StageId
}>()

const { t } = useI18n()

const JOB_COLOR: Record<JobStatus, Color> = {
  aberta: 'success',
  pausada: 'warning',
  encerrada: 'gray',
}
</script>
