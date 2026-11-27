<template>
  <div>
    <PageHeader :title="t('appJobs.title')" :subtitle="t('appJobs.subtitle')">
      <template #action>
        <button
          type="button"
          class="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
          @click="openNew"
        >
          <IconBase name="plus" :size="16" /> {{ t('appJobs.newJob') }}
        </button>
      </template>
    </PageHeader>

    <DataTable :columns="columns" :data="jobsStore.jobs" :page-size="10" />

    <ModalBase v-model="modalOpen" :title="editing ? t('appJobs.editJob') : t('appJobs.createJob')" size="lg">
      <form class="space-y-4" @submit.prevent="onSubmit">
        <FormField name="title" :label="t('appJobs.fields.title')" />
        <div class="grid gap-4 sm:grid-cols-2">
          <FormField name="companyId" as="select" :label="t('appJobs.fields.company')">
            <option v-for="c in jobsStore.companies" :key="c.id" :value="c.id">{{ c.name }}</option>
          </FormField>
          <FormField name="area" as="select" :label="t('appJobs.fields.area')">
            <option v-for="a in JOB_AREAS" :key="a" :value="a">{{ t(`areas.${a}`) }}</option>
          </FormField>
        </div>
        <div class="grid gap-4 sm:grid-cols-3">
          <FormField name="level" as="select" :label="t('appJobs.fields.level')">
            <option v-for="l in JOB_LEVELS" :key="l" :value="l">{{ t(`jobs.levels.${l}`) }}</option>
          </FormField>
          <FormField name="regime" as="select" :label="t('appJobs.fields.regime')">
            <option v-for="r in JOB_REGIMES" :key="r" :value="r">{{ t(`jobs.regimes.${r}`) }}</option>
          </FormField>
          <FormField name="mode" as="select" :label="t('appJobs.fields.mode')">
            <option v-for="m in JOB_MODES" :key="m" :value="m">{{ t(`jobs.modes.${m}`) }}</option>
          </FormField>
        </div>
        <div class="grid gap-4 sm:grid-cols-3">
          <FormField name="location" :label="t('appJobs.fields.location')" />
          <FormField name="salaryFrom" :label="t('appJobs.fields.salaryFrom')" type="number" />
          <FormField name="salaryTo" :label="t('appJobs.fields.salaryTo')" type="number" />
        </div>
        <FormField name="description" as="textarea" :label="t('appJobs.fields.description')" :rows="3" />
        <div class="flex justify-end gap-2 pt-2">
          <button
            type="button"
            class="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
            @click="modalOpen = false"
          >
            {{ t('common.cancel') }}
          </button>
          <button type="submit" class="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600">
            {{ t('common.save') }}
          </button>
        </div>
      </form>
    </ModalBase>
  </div>
</template>

<script setup lang="ts">
import { computed, h, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/yup'
import * as yup from 'yup'
import type { ColumnDef } from '@tanstack/vue-table'
import { useJobsStore } from '@/stores/jobs'
import { useUiStore } from '@/stores/ui'
import { candidateCount } from '@/data/query'
import { JOB_AREAS, JOB_LEVELS, JOB_MODES, JOB_REGIMES } from '@/data/options'
import type { Job } from '@/data/types'
import PageHeader from '@/components/app/PageHeader.vue'
import DataTable from '@/components/ui/DataTable.vue'
import ModalBase from '@/components/ui/ModalBase.vue'
import IconBase from '@/components/ui/IconBase.vue'
import StatusPill from '@/components/jobs/StatusPill.vue'
import FormField from '@/components/ui/FormField.vue'

const { t } = useI18n()
const jobsStore = useJobsStore()
const ui = useUiStore()

const modalOpen = ref(false)
const editing = ref<Job | null>(null)

const schema = toTypedSchema(
  yup.object({
    title: yup.string().required(),
    companyId: yup.number().required(),
    area: yup.string().required(),
    level: yup.string().required(),
    regime: yup.string().required(),
    mode: yup.string().required(),
    location: yup.string(),
    salaryFrom: yup.number().min(0).required(),
    salaryTo: yup.number().min(0).required(),
    description: yup.string(),
  })
)

function defaults() {
  return {
    title: '',
    companyId: jobsStore.companies[0]?.id ?? 1,
    area: 'engenharia',
    level: 'pleno',
    regime: 'clt',
    mode: 'hibrido',
    location: '',
    salaryFrom: 0,
    salaryTo: 0,
    description: '',
  }
}

const { handleSubmit, resetForm } = useForm({
  validationSchema: schema,
  initialValues: defaults(),
})

function openNew() {
  editing.value = null
  resetForm({ values: defaults() })
  modalOpen.value = true
}
function openEdit(job: Job) {
  editing.value = job
  resetForm({
    values: {
      title: job.title,
      companyId: job.companyId,
      area: job.area,
      level: job.level,
      regime: job.regime,
      mode: job.mode,
      location: job.location,
      salaryFrom: job.salaryFrom,
      salaryTo: job.salaryTo,
      description: job.description,
    },
  })
  modalOpen.value = true
}

const onSubmit = handleSubmit((vals) => {
  const payload = {
    ...vals,
    companyId: Number(vals.companyId),
    salaryFrom: Number(vals.salaryFrom),
    salaryTo: Number(vals.salaryTo),
  } as Omit<Job, 'id' | 'slug' | 'postedAt' | 'status' | 'requirements' | 'benefits'>
  if (editing.value) {
    jobsStore.updateJob(editing.value.id, payload)
    ui.notifySuccess(t('appJobs.updated'))
  } else {
    jobsStore.createJob({ ...payload, requirements: [], benefits: [], status: 'aberta' } as any)
    ui.notifySuccess(t('appJobs.created'))
  }
  modalOpen.value = false
})

function publish(id: number) {
  jobsStore.publishJob(id)
  ui.notifySuccess(t('appJobs.published'))
}
function pause(id: number) {
  jobsStore.pauseJob(id)
  ui.notifySuccess(t('appJobs.paused'))
}
function close(id: number) {
  jobsStore.closeJob(id)
  ui.notifySuccess(t('appJobs.closed'))
}

const columns = computed<ColumnDef<Job, any>[]>(() => [
  {
    accessorKey: 'title',
    header: t('appJobs.columns.title'),
    cell: ({ row }) =>
      h(
        RouterLink,
        { to: `/app/vagas/${row.original.id}`, class: 'font-medium text-heading hover:text-brand-600' },
        () => row.original.title
      ),
  },
  { accessorKey: 'area', header: t('appJobs.columns.area'), cell: ({ getValue }) => t(`areas.${getValue<string>()}`) },
  { accessorKey: 'level', header: t('appJobs.columns.level'), cell: ({ getValue }) => t(`jobs.levels.${getValue<string>()}`) },
  {
    id: 'candidates',
    header: t('appJobs.columns.candidates'),
    accessorFn: (row) => candidateCount(jobsStore.candidates, row.id),
    cell: ({ getValue }) => h('span', { class: 'text-muted' }, getValue<number>()),
  },
  {
    accessorKey: 'status',
    header: t('appJobs.columns.status'),
    cell: ({ getValue }) => h(StatusPill, { status: getValue<Job['status']>() }),
  },
  {
    id: 'actions',
    header: t('appJobs.columns.actions'),
    enableSorting: false,
    cell: ({ row }) => {
      const job = row.original
      const btns = [
        h(
          'button',
          {
            type: 'button',
            class: 'rounded-lg p-1.5 text-muted hover:bg-gray-100 dark:hover:bg-gray-800',
            title: t('common.edit'),
            onClick: () => openEdit(job),
          },
          h(IconBase, { name: 'edit', size: 16 })
        ),
      ]
      if (job.status !== 'aberta')
        btns.push(
          h(
            'button',
            {
              type: 'button',
              class: 'rounded-lg p-1.5 text-success-600 hover:bg-success-50 dark:hover:bg-success-500/10',
              title: t('appJobs.actions.publish'),
              onClick: () => publish(job.id),
            },
            h(IconBase, { name: 'check-circle', size: 16 })
          )
        )
      if (job.status === 'aberta')
        btns.push(
          h(
            'button',
            {
              type: 'button',
              class: 'rounded-lg p-1.5 text-warning-600 hover:bg-warning-50 dark:hover:bg-warning-500/10',
              title: t('appJobs.actions.pause'),
              onClick: () => pause(job.id),
            },
            h(IconBase, { name: 'minus', size: 16 })
          )
        )
      if (job.status !== 'encerrada')
        btns.push(
          h(
            'button',
            {
              type: 'button',
              class: 'rounded-lg p-1.5 text-error-500 hover:bg-error-50 dark:hover:bg-error-500/10',
              title: t('appJobs.actions.close'),
              onClick: () => close(job.id),
            },
            h(IconBase, { name: 'x', size: 16 })
          )
        )
      return h('div', { class: 'flex items-center gap-1' }, btns)
    },
  },
])

watch(modalOpen, (open) => {
  if (!open) editing.value = null
})
</script>
