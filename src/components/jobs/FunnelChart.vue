<template>
  <ApexChart type="bar" :series="series" :options="options" :height="height" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { ApexOptions } from 'apexcharts'
import ApexChart from '@/components/ui/ApexChart.vue'
import type { StageId } from '@/data/types'

const props = withDefaults(
  defineProps<{
    data: { stage: StageId; nameKey: string; count: number }[]
    height?: number
  }>(),
  { height: 300 }
)

const { t } = useI18n()

const series = computed(() => [{ name: t('ats.candidatesLabel'), data: props.data.map((d) => d.count) }])

const options = computed<ApexOptions>(() => ({
  chart: { type: 'bar' },
  plotOptions: {
    bar: { horizontal: true, borderRadius: 4, barHeight: '60%', distributed: true },
  },
  colors: ['#7592ff', '#465fff', '#0ba5ec', '#f79009', '#9b8afb', '#12b76a'],
  dataLabels: { enabled: true },
  legend: { show: false },
  xaxis: { categories: props.data.map((d) => t(`stages.${d.stage}`)) },
  grid: { strokeDashArray: 4 },
}))
</script>
