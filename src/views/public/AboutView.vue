<template>
  <div class="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
    <div class="text-center">
      <h1 class="text-3xl font-bold text-heading sm:text-4xl">{{ t('about.title') }}</h1>
      <p class="mx-auto mt-4 max-w-2xl text-lg text-muted">{{ t('about.subtitle') }}</p>
    </div>

    <div class="surface-card mt-12 rounded-2xl border p-8">
      <h2 class="text-xl font-bold text-heading">{{ t('about.missionTitle') }}</h2>
      <p class="mt-3 text-muted">{{ t('about.missionBody') }}</p>
    </div>

    <div class="mt-12">
      <h2 class="text-center text-2xl font-bold text-heading">{{ t('about.valuesTitle') }}</h2>
      <div class="mt-8 grid gap-6 md:grid-cols-3">
        <div v-for="v in values" :key="v.title" class="surface-card rounded-2xl border p-6 text-center">
          <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
            <IconBase :name="v.icon" :size="26" />
          </span>
          <h3 class="mt-4 text-lg font-semibold text-heading">{{ v.title }}</h3>
          <p class="mt-2 text-sm text-muted">{{ v.desc }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import IconBase from '@/components/ui/IconBase.vue'

const { t } = useI18n()

const values = computed(() => [
  { icon: 'shield-check', title: t('about.values.transparency'), desc: t('about.values.transparencyDesc') },
  { icon: 'zap', title: t('about.values.speed'), desc: t('about.values.speedDesc') },
  { icon: 'users', title: t('about.values.diversity'), desc: t('about.values.diversityDesc') },
])
</script>
