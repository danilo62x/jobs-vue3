<template>
  <component :is="layoutComponent">
    <RouterView />
  </component>
  <ToastStack />
  <CookieBanner />
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useTheme } from '@/composables/useTheme'
import PublicLayout from '@/components/layout/PublicLayout.vue'
import AppLayout from '@/components/layout/AppLayout.vue'
import BlankLayout from '@/components/layout/BlankLayout.vue'
import ToastStack from '@/components/ui/ToastStack.vue'
import CookieBanner from '@/components/ui/CookieBanner.vue'

const route = useRoute()
const { init } = useTheme()

const layoutComponent = computed(() => {
  const layout = route.meta.layout as string | undefined
  if (layout === 'app') return AppLayout
  if (layout === 'public') return PublicLayout
  return BlankLayout
})

onMounted(() => {
  init()
})
</script>
