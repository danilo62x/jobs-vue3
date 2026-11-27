<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden">
      <div class="absolute inset-0 -z-10 bg-gradient-to-br from-brand-50 via-white to-brand-100/60 dark:from-gray-900 dark:via-gray-dark dark:to-gray-900" />
      <div class="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-28">
        <h1 class="text-4xl font-bold tracking-tight text-heading sm:text-5xl">{{ t('home.heroTitle') }}</h1>
        <p class="mx-auto mt-5 max-w-2xl text-lg text-muted">{{ t('home.heroSubtitle') }}</p>

        <form
          class="surface-card mx-auto mt-10 flex max-w-3xl flex-col gap-3 rounded-2xl border p-3 shadow-theme-lg sm:flex-row"
          @submit.prevent="handleSearch"
        >
          <div class="relative flex-1">
            <span class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">
              <IconBase name="search" :size="18" />
            </span>
            <input
              v-model="query"
              :placeholder="t('jobs.searchTitle')"
              class="focus-ring h-12 w-full rounded-lg border border-themed bg-transparent pl-11 pr-3 text-sm text-body"
            />
          </div>
          <div class="relative flex-1">
            <span class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">
              <IconBase name="map-pin" :size="18" />
            </span>
            <input
              v-model="location"
              :placeholder="t('jobs.locationPlaceholder')"
              class="focus-ring h-12 w-full rounded-lg border border-themed bg-transparent pl-11 pr-3 text-sm text-body"
            />
          </div>
          <button
            type="submit"
            class="flex h-12 items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-semibold text-white transition hover:bg-brand-600"
          >
            <IconBase name="search" :size="18" /> {{ t('home.searchButton') }}
          </button>
        </form>

        <div class="mx-auto mt-12 grid max-w-2xl grid-cols-3 gap-6">
          <div v-for="s in statCards" :key="s.label">
            <p class="text-3xl font-bold text-brand-600 dark:text-brand-400">{{ s.value }}</p>
            <p class="mt-1 text-sm text-muted">{{ s.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Popular areas -->
    <section class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h2 class="text-2xl font-bold text-heading">{{ t('home.popularAreas') }}</h2>
      <div class="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <button
          v-for="a in areas"
          :key="a.area"
          type="button"
          class="surface-card flex items-center justify-between rounded-xl border p-4 text-left transition hover:shadow-theme-md"
          @click="goArea(a.area)"
        >
          <div>
            <p class="text-sm font-semibold text-heading">{{ t(`areas.${a.area}`) }}</p>
            <p class="mt-0.5 text-xs text-muted">{{ t('jobs.results', a.count) }}</p>
          </div>
          <IconBase name="arrow-right" :size="16" class="text-brand-500" />
        </button>
      </div>
    </section>

    <!-- Featured jobs -->
    <section class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div class="flex items-end justify-between">
        <h2 class="text-2xl font-bold text-heading">{{ t('home.featuredJobs') }}</h2>
        <RouterLink to="/vagas" class="flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700">
          {{ t('common.viewAll') }} <IconBase name="arrow-right" :size="15" />
        </RouterLink>
      </div>
      <div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <JobCard v-for="j in featured" :key="j.id" :job="j" />
      </div>
    </section>

    <!-- Featured companies -->
    <section class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div class="flex items-end justify-between">
        <h2 class="text-2xl font-bold text-heading">{{ t('home.featuredCompanies') }}</h2>
        <RouterLink to="/empresas" class="flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700">
          {{ t('common.viewAll') }} <IconBase name="arrow-right" :size="15" />
        </RouterLink>
      </div>
      <div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <CompanyCard v-for="c in featuredCompanies" :key="c.id" :company="c" />
      </div>
    </section>

    <!-- How it works -->
    <section class="bg-card-bg surface-card border-y border-themed">
      <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 class="text-center text-2xl font-bold text-heading">{{ t('home.howItWorks') }}</h2>
        <div class="mt-10 grid gap-8 md:grid-cols-3">
          <div v-for="(s, i) in steps" :key="s.title" class="text-center">
            <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
              <IconBase :name="s.icon" :size="26" />
            </span>
            <p class="mt-4 text-xs font-semibold text-brand-500">0{{ i + 1 }}</p>
            <h3 class="mt-1 text-lg font-semibold text-heading">{{ s.title }}</h3>
            <p class="mt-2 text-sm text-muted">{{ s.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="relative overflow-hidden rounded-3xl bg-brand-500 px-6 py-14 text-center text-white sm:px-12">
        <h2 class="text-3xl font-bold">{{ t('home.ctaTitle') }}</h2>
        <p class="mx-auto mt-3 max-w-xl text-brand-50">{{ t('home.ctaDesc') }}</p>
        <RouterLink
          to="/registro"
          class="mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-white px-7 text-sm font-semibold text-brand-600 transition hover:bg-brand-50"
        >
          <IconBase name="file-text" :size="18" /> {{ t('home.ctaButton') }}
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useJobsStore } from '@/stores/jobs'
import { useSearchStore } from '@/stores/search'
import { jobAreas, openJobsCount, recentJobs } from '@/data/query'
import IconBase from '@/components/ui/IconBase.vue'
import JobCard from '@/components/jobs/JobCard.vue'
import CompanyCard from '@/components/jobs/CompanyCard.vue'

const { t } = useI18n()
const router = useRouter()
const jobsStore = useJobsStore()
const search = useSearchStore()

const query = ref('')
const location = ref('')

const openJobs = computed(() => jobsStore.jobs.filter((j) => j.status === 'aberta'))
const areas = computed(() => jobAreas(openJobs.value).slice(0, 8))
const featured = computed(() => recentJobs(openJobs.value, 6))
const featuredCompanies = computed(() => jobsStore.companies.slice(0, 6))

const statCards = computed(() => [
  { value: `${openJobsCount(jobsStore.jobs)}+`, label: t('home.stats.jobs') },
  { value: `${jobsStore.companies.length}+`, label: t('home.stats.companies') },
  { value: `${jobsStore.candidates.filter((c) => c.stage === 'contratado').length}+`, label: t('home.stats.hires') },
])

const steps = computed(() => [
  { icon: 'search', title: t('home.step1Title'), desc: t('home.step1Desc') },
  { icon: 'user-plus', title: t('home.step2Title'), desc: t('home.step2Desc') },
  { icon: 'award', title: t('home.step3Title'), desc: t('home.step3Desc') },
])

function handleSearch() {
  search.setMany({ query: query.value, location: location.value })
  router.push('/vagas')
}

function goArea(area: string) {
  search.setMany({ area, query: '', location: '' })
  router.push('/vagas')
}
</script>
