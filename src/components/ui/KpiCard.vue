<!--
  KpiCard is the dashboard metric tile. It reuses the shared StatsCard
  implementation so the visual language stays consistent across the template
  families; exported under the SPEC-mandated name.
-->
<template>
  <StatsCard
    :title="title"
    :value="value"
    :icon="icon"
    :accent="accent"
    :trend="trend"
    :trend-value="trendValue"
  />
</template>

<script setup lang="ts">
import StatsCard from './StatsCard.vue'

type Accent = 'brand' | 'success' | 'warning' | 'error' | 'info'

withDefaults(
  defineProps<{
    title: string
    value: string | number
    icon: string
    accent?: Accent
    trend?: 'up' | 'down'
    trendValue?: string
  }>(),
  { accent: 'brand' }
)
</script>
