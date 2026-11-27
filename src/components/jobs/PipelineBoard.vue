<template>
  <div class="flex gap-4 overflow-x-auto pb-4">
    <StageColumn
      v-for="stage in PIPELINE_STAGES"
      :key="stage.id"
      :stage="stage"
      :candidates="grouped[stage.id] ?? []"
      :drag-id="dragId"
      :is-over="overStage === stage.id"
      @dragstart="handleDragStart"
      @dragend="onDragEnd"
      @dragover="(ev) => onDragOver(ev, stage.id)"
      @dragleave="(ev) => onDragLeave(ev)"
      @drop="handleDrop"
      @card-click="(c) => emit('card-click', c)"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useJobsStore } from '@/stores/jobs'
import { useUiStore } from '@/stores/ui'
import { PIPELINE_STAGES, getStage } from '@/data/stages'
import { candidatesByStage } from '@/data/query'
import type { Candidate, StageId } from '@/data/types'
import StageColumn from './StageColumn.vue'

const props = withDefaults(
  defineProps<{
    jobId?: number | ''
  }>(),
  { jobId: '' }
)

const emit = defineEmits<{ (e: 'card-click', c: Candidate): void }>()

const { t } = useI18n()
const jobsStore = useJobsStore()
const ui = useUiStore()

const dragId = ref<number | null>(null)
const overStage = ref<StageId | null>(null)

const grouped = computed(() => candidatesByStage(jobsStore.candidates, props.jobId))

function handleDragStart(ev: DragEvent, id: number) {
  dragId.value = id
  if (ev.dataTransfer) {
    ev.dataTransfer.effectAllowed = 'move'
    ev.dataTransfer.setData('text/plain', String(id))
  }
}
function move(id: number, stage: StageId) {
  const cand = jobsStore.candidates.find((c) => c.id === id)
  if (cand && cand.stage !== stage) {
    jobsStore.moveStage(id, stage)
    ui.notifySuccess(t('ats.moved', { stage: t(`stages.${getStage(stage).id}`) }))
  }
}
function handleDrop(stage: StageId) {
  if (dragId.value != null) move(dragId.value, stage)
  dragId.value = null
  overStage.value = null
}
function onDragEnd() {
  dragId.value = null
  overStage.value = null
}
function onDragOver(ev: DragEvent, stage: StageId) {
  ev.preventDefault()
  if (ev.dataTransfer) ev.dataTransfer.dropEffect = 'move'
  if (overStage.value !== stage) overStage.value = stage
}
function onDragLeave(ev: DragEvent) {
  const target = ev.currentTarget as Node
  if (!target.contains(ev.relatedTarget as Node)) overStage.value = null
}
</script>
