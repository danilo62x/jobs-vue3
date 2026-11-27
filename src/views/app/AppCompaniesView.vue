<template>
  <div>
    <PageHeader :title="t('appCompanies.title')" :subtitle="t('appCompanies.subtitle')">
      <template #action>
        <button
          type="button"
          class="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
          @click="openNew"
        >
          <IconBase name="plus" :size="16" /> {{ t('appCompanies.newCompany') }}
        </button>
      </template>
    </PageHeader>

    <DataTable :columns="columns" :data="jobsStore.companies" :page-size="10" />

    <ModalBase v-model="modalOpen" :title="editing ? t('appCompanies.editCompany') : t('appCompanies.newCompany')" size="md">
      <form class="space-y-4" @submit.prevent="onSubmit">
        <FormField name="name" :label="t('companies.fields.name')" />
        <div class="grid gap-4 sm:grid-cols-2">
          <FormField name="industry" :label="t('companies.fields.industry')" />
          <FormField name="size" as="select" :label="t('companies.fields.size')">
            <option v-for="s in SIZES" :key="s" :value="s">{{ t(`companies.sizes.${s}`) }}</option>
          </FormField>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <FormField name="location" :label="t('companies.fields.location')" />
          <FormField name="website" :label="t('companies.fields.website')" />
        </div>
        <FormField name="about" as="textarea" :label="t('companies.fields.about')" :rows="3" />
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
import { useI18n } from 'vue-i18n'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/yup'
import * as yup from 'yup'
import type { ColumnDef } from '@tanstack/vue-table'
import { useJobsStore } from '@/stores/jobs'
import { useUiStore } from '@/stores/ui'
import { openJobsCount } from '@/data/query'
import type { Company } from '@/data/types'
import PageHeader from '@/components/app/PageHeader.vue'
import DataTable from '@/components/ui/DataTable.vue'
import ModalBase from '@/components/ui/ModalBase.vue'
import IconBase from '@/components/ui/IconBase.vue'
import Logo from '@/components/jobs/Logo.vue'
import FormField from '@/components/ui/FormField.vue'

const SIZES: Company['size'][] = ['startup', 'pequena', 'media', 'grande']

const { t } = useI18n()
const jobsStore = useJobsStore()
const ui = useUiStore()

const modalOpen = ref(false)
const editing = ref<Company | null>(null)

const schema = toTypedSchema(
  yup.object({
    name: yup.string().required(),
    industry: yup.string(),
    size: yup.string().required(),
    location: yup.string(),
    website: yup.string(),
    about: yup.string(),
  })
)

function defaults() {
  return { name: '', industry: '', size: 'media', location: '', website: '', about: '' }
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
function openEdit(company: Company) {
  editing.value = company
  resetForm({
    values: {
      name: company.name,
      industry: company.industry,
      size: company.size,
      location: company.location,
      website: company.website,
      about: company.about,
    },
  })
  modalOpen.value = true
}

const onSubmit = handleSubmit((vals) => {
  if (editing.value) {
    jobsStore.updateCompany(editing.value.id, vals as Partial<Company>)
    ui.notifySuccess(t('appCompanies.updated'))
  } else {
    jobsStore.createCompany(vals as Omit<Company, 'id' | 'logo'>)
    ui.notifySuccess(t('appCompanies.created'))
  }
  modalOpen.value = false
})

const columns = computed<ColumnDef<Company, any>[]>(() => [
  {
    accessorKey: 'name',
    header: t('appCompanies.columns.name'),
    cell: ({ row }) =>
      h('div', { class: 'flex items-center gap-3' }, [
        h(Logo, { src: row.original.logo, name: row.original.name, size: 'sm' }),
        h('span', { class: 'font-medium text-heading' }, row.original.name),
      ]),
  },
  { accessorKey: 'industry', header: t('appCompanies.columns.industry') },
  { accessorKey: 'location', header: t('appCompanies.columns.location') },
  {
    id: 'openJobs',
    header: t('appCompanies.columns.openJobs'),
    accessorFn: (row) => openJobsCount(jobsStore.jobs, row.id),
    cell: ({ getValue }) => h('span', { class: 'text-muted' }, getValue<number>()),
  },
  {
    id: 'actions',
    header: t('appCompanies.columns.actions'),
    enableSorting: false,
    cell: ({ row }) =>
      h(
        'button',
        {
          type: 'button',
          class: 'rounded-lg p-1.5 text-muted hover:bg-gray-100 dark:hover:bg-gray-800',
          title: t('common.edit'),
          onClick: () => openEdit(row.original),
        },
        h(IconBase, { name: 'edit', size: 16 })
      ),
  },
])

watch(modalOpen, (open) => {
  if (!open) editing.value = null
})
</script>
