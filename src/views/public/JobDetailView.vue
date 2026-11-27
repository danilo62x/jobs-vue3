<template>
  <div v-if="!job" class="mx-auto max-w-3xl px-4 py-20">
    <EmptyState icon="briefcase" :title="t('jobs.empty')">
      <template #action>
        <RouterLink to="/vagas" class="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
          {{ t('jobs.title') }}
        </RouterLink>
      </template>
    </EmptyState>
  </div>

  <div v-else class="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
    <Breadcrumb :items="[{ label: t('nav.jobs'), to: '/vagas' }, { label: job.title }]" />

    <div class="surface-card mt-6 rounded-2xl border p-6 md:p-8">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div class="flex items-start gap-4">
          <Logo :src="company?.logo" :name="company?.name ?? '?'" size="lg" />
          <div>
            <h1 class="text-2xl font-bold text-heading md:text-3xl">{{ job.title }}</h1>
            <p class="mt-1 text-sm text-muted">{{ company?.name }}</p>
            <p class="mt-1 flex items-center gap-1 text-xs text-muted">
              <IconBase name="clock" :size="13" /> {{ t('jobs.postedAt') }} {{ timeAgo(job.postedAt, locale) }}
            </p>
          </div>
        </div>
        <StatusPill :status="job.status" />
      </div>

      <div class="mt-5 flex flex-wrap gap-2">
        <Badge color="gray" icon="map-pin">{{ job.location }}</Badge>
        <Badge color="gray">{{ t(`jobs.modes.${job.mode}`) }}</Badge>
        <Badge color="gray">{{ t(`jobs.levels.${job.level}`) }}</Badge>
        <Badge color="gray">{{ t(`jobs.regimes.${job.regime}`) }}</Badge>
        <Badge color="brand">{{ t(`areas.${job.area}`) }}</Badge>
      </div>

      <div class="mt-6 rounded-xl border border-themed p-4">
        <p class="text-xs text-muted">{{ t('jobs.salaryRange') }}</p>
        <p class="mt-1 text-lg font-bold text-brand-600 dark:text-brand-400">
          {{ formatSalary(job.salaryFrom, job.salaryTo, locale) }}
        </p>
      </div>

      <div class="mt-6">
        <h2 class="text-base font-semibold text-heading">{{ t('jobs.about') }}</h2>
        <p class="mt-2 text-sm text-muted">{{ job.description }}</p>
      </div>

      <div class="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <h2 class="text-base font-semibold text-heading">{{ t('jobs.requirements') }}</h2>
          <ul class="mt-3 space-y-2">
            <li v-for="r in job.requirements" :key="r" class="flex items-start gap-2 text-sm text-body">
              <IconBase name="check" :size="16" class="mt-0.5 text-brand-500" /> {{ r }}
            </li>
          </ul>
        </div>
        <div>
          <h2 class="text-base font-semibold text-heading">{{ t('jobs.benefits') }}</h2>
          <ul class="mt-3 space-y-2">
            <li v-for="b in job.benefits" :key="b" class="flex items-start gap-2 text-sm text-body">
              <IconBase name="heart" :size="16" class="mt-0.5 text-success-500" /> {{ b }}
            </li>
          </ul>
        </div>
      </div>

      <div v-if="company" class="mt-6 rounded-xl border border-themed p-4">
        <h2 class="text-base font-semibold text-heading">{{ t('jobs.aboutCompany') }}</h2>
        <div class="mt-3 flex items-start gap-3">
          <Logo :src="company.logo" :name="company.name" size="md" />
          <div>
            <p class="text-sm font-medium text-heading">{{ company.name }}</p>
            <p class="mt-0.5 text-sm text-muted">{{ company.about }}</p>
          </div>
        </div>
      </div>

      <button
        type="button"
        :disabled="job.status !== 'aberta'"
        class="mt-8 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-500 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:opacity-50 sm:w-auto sm:px-8"
        @click="modalOpen = true"
      >
        <IconBase name="user-plus" :size="18" />
        {{ job.status === 'aberta' ? t('jobs.apply') : t('jobs.applyForm.closed') }}
      </button>
    </div>

    <ModalBase v-model="modalOpen" :title="t('jobs.applyForm.title', { job: job.title })" size="md">
      <form class="space-y-4" @submit.prevent="onSubmit" @blur.capture="persistDraft">
        <FormField name="name" :label="t('jobs.applyForm.name')" />
        <div class="grid gap-4 sm:grid-cols-2">
          <FormField name="email" :label="t('jobs.applyForm.email')" type="email" />
          <FormField name="phone" :label="t('jobs.applyForm.phone')" :hint="t('common.optional')" />
        </div>
        <FormField
          name="linkedin"
          :label="t('jobs.applyForm.linkedin')"
          placeholder="https://linkedin.com/in/..."
          :hint="t('common.optional')"
        />
        <FormField
          name="message"
          as="textarea"
          :label="t('jobs.applyForm.message')"
          :rows="3"
          :hint="t('jobs.applyForm.draftSaved')"
        />
        <div class="flex justify-end gap-2 pt-2">
          <button
            type="button"
            class="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
            @click="modalOpen = false"
          >
            {{ t('common.cancel') }}
          </button>
          <button type="submit" class="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600">
            {{ t('jobs.applyForm.submit') }}
          </button>
        </div>
      </form>
    </ModalBase>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/yup'
import * as yup from 'yup'
import { useJobsStore } from '@/stores/jobs'
import { useUiStore } from '@/stores/ui'
import { useApplyStore } from '@/stores/apply'
import { companyById } from '@/data/query'
import { formatSalary, timeAgo } from '@/lib/format'
import IconBase from '@/components/ui/IconBase.vue'
import Badge from '@/components/ui/Badge.vue'
import ModalBase from '@/components/ui/ModalBase.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import FormField from '@/components/ui/FormField.vue'
import Logo from '@/components/jobs/Logo.vue'
import StatusPill from '@/components/jobs/StatusPill.vue'

const { t, locale } = useI18n()
const route = useRoute()
const jobsStore = useJobsStore()
const ui = useUiStore()
const applyStore = useApplyStore()

const modalOpen = ref(false)

const job = computed(() => jobsStore.jobs.find((j) => j.slug === route.params.slug))
const company = computed(() => (job.value ? companyById(jobsStore.companies, job.value.companyId) : undefined))

const schema = toTypedSchema(
  yup.object({
    name: yup.string().required(),
    email: yup.string().email().required(),
    phone: yup.string(),
    linkedin: yup.string(),
    message: yup.string(),
  })
)

function initialValues() {
  if (job.value && applyStore.jobSlug === job.value.slug) return { ...applyStore.draft }
  return { name: '', email: '', phone: '', linkedin: '', message: '' }
}

const { handleSubmit, values, resetForm } = useForm({
  validationSchema: schema,
  initialValues: initialValues(),
})

watch(modalOpen, (open) => {
  if (open) resetForm({ values: initialValues() })
})

function persistDraft() {
  if (job.value) applyStore.setDraft(job.value.slug, values)
}

const onSubmit = handleSubmit((vals) => {
  if (!job.value) return
  jobsStore.applyToJob(job.value.id, {
    name: vals.name,
    email: vals.email,
    phone: vals.phone,
    resume: vals.message,
  })
  ui.notifySuccess(t('jobs.applyForm.success'))
  applyStore.clearDraft()
  resetForm()
  modalOpen.value = false
})
</script>
