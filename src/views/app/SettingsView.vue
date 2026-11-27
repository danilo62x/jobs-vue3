<template>
  <div>
    <PageHeader :title="t('settings.title')" :subtitle="t('settings.subtitle')" />
    <Tabs v-model="tab" :tabs="tabItems">
      <!-- Profile -->
      <template #tab-0>
        <div class="surface-card max-w-lg space-y-4 rounded-2xl border p-6">
          <div>
            <label class="mb-1.5 block text-sm font-medium text-heading">{{ t('settings.profile.name') }}</label>
            <input v-model="name" :class="inputClass" />
          </div>
          <div>
            <label class="mb-1.5 block text-sm font-medium text-heading">{{ t('settings.profile.email') }}</label>
            <input v-model="email" type="email" :class="inputClass" />
          </div>
          <div>
            <label class="mb-1.5 block text-sm font-medium text-heading">{{ t('settings.profile.role') }}</label>
            <input v-model="role" :class="inputClass" />
          </div>
          <button type="button" class="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600" @click="saveProfile">
            {{ t('settings.profile.save') }}
          </button>
        </div>
      </template>

      <!-- Company -->
      <template #tab-1>
        <div class="surface-card max-w-lg space-y-4 rounded-2xl border p-6">
          <div>
            <label class="mb-1.5 block text-sm font-medium text-heading">{{ t('settings.company.name') }}</label>
            <input v-model="companyName" :class="inputClass" />
          </div>
          <div>
            <label class="mb-1.5 block text-sm font-medium text-heading">{{ t('settings.company.website') }}</label>
            <input v-model="website" :class="inputClass" />
          </div>
          <div>
            <label class="mb-1.5 block text-sm font-medium text-heading">{{ t('settings.company.industry') }}</label>
            <input v-model="industry" :class="inputClass" />
          </div>
          <button type="button" class="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600" @click="saveCompany">
            {{ t('settings.company.save') }}
          </button>
        </div>
      </template>

      <!-- Notifications -->
      <template #tab-2>
        <div class="surface-card max-w-lg divide-y divide-themed rounded-2xl border">
          <div v-for="row in notifRows" :key="row.title" class="flex items-center justify-between gap-4 p-5">
            <div>
              <p class="text-sm font-medium text-heading">{{ row.title }}</p>
              <p class="mt-0.5 text-xs text-muted">{{ row.desc }}</p>
            </div>
            <SwitchToggle :model-value="row.value.value" @update:model-value="(v) => onToggle(row.value, v)" />
          </div>
        </div>
      </template>
    </Tabs>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, type Ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import PageHeader from '@/components/app/PageHeader.vue'
import Tabs, { type TabItem } from '@/components/ui/Tabs.vue'
import SwitchToggle from '@/components/ui/SwitchToggle.vue'

const inputClass = 'focus-ring h-11 w-full rounded-lg border border-themed bg-card-bg px-3.5 text-sm text-body surface-card'

const { t } = useI18n()
const auth = useAuthStore()
const ui = useUiStore()
const tab = ref(0)

const name = ref(auth.user?.name ?? '')
const email = ref(auth.user?.email ?? '')
const role = ref(auth.user?.role ?? '')

const companyName = ref(auth.user?.company ?? '')
const website = ref('vagas.com')
const industry = ref('Tecnologia')

const notifApps = ref(true)
const notifInterviews = ref(true)
const notifWeekly = ref(false)

const tabItems = computed<TabItem[]>(() => [
  { label: t('settings.tabs.profile'), icon: 'user' },
  { label: t('settings.tabs.company'), icon: 'building' },
  { label: t('settings.tabs.notifications'), icon: 'bell' },
])

const notifRows = computed(() => [
  { title: t('settings.notifications.newApplications'), desc: t('settings.notifications.newApplicationsDesc'), value: notifApps },
  { title: t('settings.notifications.interviews'), desc: t('settings.notifications.interviewsDesc'), value: notifInterviews },
  { title: t('settings.notifications.weekly'), desc: t('settings.notifications.weeklyDesc'), value: notifWeekly },
])

function saveProfile() {
  auth.updateProfile({ name: name.value, email: email.value, role: role.value })
  ui.notifySuccess(t('settings.saved'))
}
function saveCompany() {
  auth.updateProfile({ company: companyName.value })
  ui.notifySuccess(t('settings.saved'))
}
function onToggle(ref_: Ref<boolean>, v: boolean) {
  ref_.value = v
  ui.notifySuccess(t('settings.saved'))
}
</script>
