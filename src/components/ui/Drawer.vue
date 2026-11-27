<template>
  <Teleport to="body">
    <div v-if="modelValue" class="fixed inset-0 z-[80]">
      <div class="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" @click="close" />
      <aside
        :style="{ width: `min(${width}, 100%)` }"
        class="surface-card absolute right-0 top-0 flex h-full flex-col border-l shadow-theme-xl"
      >
        <header class="flex items-start justify-between gap-3 border-b border-themed px-5 py-4">
          <div>
            <h3 v-if="title" class="text-base font-semibold text-heading">{{ title }}</h3>
            <p v-if="subtitle" class="mt-0.5 text-xs text-muted">{{ subtitle }}</p>
          </div>
          <button
            type="button"
            aria-label="Fechar"
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            @click="close"
          >
            <IconBase name="x" :size="20" />
          </button>
        </header>
        <div class="flex-1 overflow-y-auto px-5 py-5"><slot /></div>
        <footer v-if="$slots.footer" class="border-t border-themed px-5 py-3"><slot name="footer" /></footer>
      </aside>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, watch } from 'vue'
import IconBase from './IconBase.vue'

const props = withDefaults(
  defineProps<{
    modelValue: boolean
    title?: string
    subtitle?: string
    width?: string
  }>(),
  { width: '440px' }
)

const emit = defineEmits<{ (e: 'update:modelValue', val: boolean): void }>()

function close() {
  emit('update:modelValue', false)
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.modelValue) close()
}

watch(
  () => props.modelValue,
  (open) => {
    document.body.style.overflow = open ? 'hidden' : ''
  }
)

onMounted(() => document.addEventListener('keydown', onKey))
onUnmounted(() => {
  document.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>
