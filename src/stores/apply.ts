import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface ApplyDraft {
  name: string
  email: string
  phone: string
  linkedin: string
  message: string
}

const EMPTY: ApplyDraft = { name: '', email: '', phone: '', linkedin: '', message: '' }

/** Persisted in-progress job application draft (per job slug). */
export const useApplyStore = defineStore(
  'jb-apply',
  () => {
    const jobSlug = ref<string | null>(null)
    const draft = ref<ApplyDraft>({ ...EMPTY })

    function setDraft(slug: string, patch: Partial<ApplyDraft>) {
      // starting a draft for a different job resets the previous one
      const base = jobSlug.value === slug ? draft.value : EMPTY
      jobSlug.value = slug
      draft.value = { ...base, ...patch }
    }
    function clearDraft() {
      jobSlug.value = null
      draft.value = { ...EMPTY }
    }

    return { jobSlug, draft, setDraft, clearDraft }
  },
  {
    persist: { pick: ['jobSlug', 'draft'] },
  }
)
