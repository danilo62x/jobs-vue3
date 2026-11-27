<template>
  <div
    draggable="true"
    class="surface-card cursor-grab rounded-xl border p-3 shadow-theme-xs transition active:cursor-grabbing hover:shadow-theme-md"
    :class="dragging ? 'opacity-40' : ''"
    @dragstart="emit('dragstart', $event, candidate.id)"
    @dragend="emit('dragend')"
    @click="emit('click')"
  >
    <div class="flex items-center gap-2.5">
      <Avatar :src="candidate.avatar" :name="candidate.name" size="sm" />
      <div class="min-w-0 flex-1">
        <p class="truncate text-sm font-semibold text-heading">{{ candidate.name }}</p>
        <p class="truncate text-xs text-muted">{{ candidate.headline }}</p>
      </div>
      <ScoreBadge :score="candidate.score" />
    </div>

    <div v-if="candidate.skills.length > 0" class="mt-3 flex flex-wrap gap-1 border-t border-themed pt-3">
      <span
        v-for="s in candidate.skills.slice(0, 3)"
        :key="s"
        class="inline-flex items-center rounded-md bg-brand-50 px-1.5 py-0.5 text-[11px] font-medium text-brand-600 dark:bg-brand-500/15 dark:text-brand-400"
      >
        {{ s }}
      </span>
      <span v-if="candidate.skills.length > 3" class="inline-flex items-center gap-0.5 text-[11px] text-muted">
        <IconBase name="plus" :size="10" :stroke-width="2.5" />
        {{ candidate.skills.length - 3 }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import Avatar from '@/components/ui/Avatar.vue'
import IconBase from '@/components/ui/IconBase.vue'
import ScoreBadge from './ScoreBadge.vue'
import type { Candidate } from '@/data/types'

defineProps<{
  candidate: Candidate
  dragging?: boolean
}>()

const emit = defineEmits<{
  (e: 'dragstart', ev: DragEvent, id: number): void
  (e: 'dragend'): void
  (e: 'click'): void
}>()
</script>
