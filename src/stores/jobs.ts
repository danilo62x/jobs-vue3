import { defineStore } from 'pinia'
import { ref } from 'vue'
import { APPLICATIONS, CANDIDATES, COMPANIES, JOBS } from '@/data/mock'
import type { Application, Candidate, Company, Job, StageId } from '@/data/types'

let seq = 9000
const nextId = () => ++seq
const _OFF = ['1497366216548-37526070297c','1497366811353-6870744d04b2','1542744173-8e7e53415bb0','1568992687947-868a62a9f521','1521737711867-e3b97375f902','1504384308090-c894fdcc538d','1560264280-88b68371db39','1486312338219-ce68d2c6f44d','1521791136064-7986c2920216','1560472354-b33ff0c44a43','1516321318423-f06f85e504b3','1600880292203-757bb62b4baf']
const _PEO = ['1500648767791-00dcc994a43e','1494790108377-be9c29b29330','1507003211169-0a1dd7228f2d','1438761681033-6461ffad8d80','1633332755192-727a05c4013d','1573496359142-b8d87734a5a2']
function _jh(s: string): number { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h }
const av = (id: number) => `https://images.unsplash.com/photo-${_PEO[_jh(`jbcand-${id}`) % _PEO.length]}?w=120&h=120&fit=crop&q=70&auto=format`
const colLogo = (id: number) => `https://images.unsplash.com/photo-${_OFF[_jh(`jbco-${id}`) % _OFF.length]}?w=120&h=120&fit=crop&q=70&auto=format`
const today = () => new Date().toISOString().slice(0, 10)
const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export const useJobsStore = defineStore(
  'jb-jobs',
  () => {
    const jobs = ref<Job[]>(JOBS)
    const companies = ref<Company[]>(COMPANIES)
    const candidates = ref<Candidate[]>(CANDIDATES)
    const applications = ref<Application[]>(APPLICATIONS)
    /** persisted ATS board filter (selected job, '' = all) */
    const jobFilter = ref<number | ''>('')

    // --- Jobs lifecycle ---
    function createJob(j: Omit<Job, 'id' | 'postedAt' | 'slug'>): Job {
      const id = nextId()
      const job: Job = { ...j, id, slug: `${slugify(j.title)}-${id}`, postedAt: today() }
      jobs.value = [job, ...jobs.value]
      return job
    }
    function updateJob(id: number, patch: Partial<Job>) {
      jobs.value = jobs.value.map((j) => (j.id === id ? { ...j, ...patch } : j))
    }
    function publishJob(id: number) {
      updateJob(id, { status: 'aberta' })
    }
    function pauseJob(id: number) {
      updateJob(id, { status: 'pausada' })
    }
    function closeJob(id: number) {
      updateJob(id, { status: 'encerrada' })
    }
    function removeJob(id: number) {
      jobs.value = jobs.value.filter((j) => j.id !== id)
    }

    // --- Companies ---
    function createCompany(c: Omit<Company, 'id' | 'logo'>): Company {
      const id = nextId()
      const company: Company = { ...c, id, logo: colLogo(id) }
      companies.value = [company, ...companies.value]
      return company
    }
    function updateCompany(id: number, patch: Partial<Company>) {
      companies.value = companies.value.map((c) => (c.id === id ? { ...c, ...patch } : c))
    }
    function removeCompany(id: number) {
      companies.value = companies.value.filter((c) => c.id !== id)
    }

    // --- Candidates / ATS ---
    function addCandidate(c: Omit<Candidate, 'id' | 'avatar' | 'appliedAt'>): Candidate {
      const id = nextId()
      const candidate: Candidate = { ...c, id, avatar: av(id), appliedAt: today() }
      candidates.value = [candidate, ...candidates.value]
      return candidate
    }
    function updateCandidate(id: number, patch: Partial<Candidate>) {
      candidates.value = candidates.value.map((c) => (c.id === id ? { ...c, ...patch } : c))
    }
    function removeCandidate(id: number) {
      candidates.value = candidates.value.filter((c) => c.id !== id)
    }
    /** Kanban: move a candidate to a new pipeline stage. */
    function moveStage(id: number, stage: StageId) {
      candidates.value = candidates.value.map((c) => (c.id === id ? { ...c, stage } : c))
      const app = applications.value.find((a) => a.candidateId === id)
      if (app) {
        applications.value = applications.value.map((a) =>
          a.candidateId === id ? { ...a, stage } : a
        )
      }
    }

    /** Public apply: create a candidate + application for a job. */
    function applyToJob(
      jobId: number,
      data: { name: string; email: string; phone?: string; resume?: string; skills?: string[] }
    ): Candidate {
      const candidate = addCandidate({
        name: data.name,
        headline: data.name,
        email: data.email,
        phone: data.phone ?? '',
        location: '—',
        jobId,
        stage: 'inscrito',
        score: 0,
        skills: data.skills ?? [],
        resume: data.resume || '—',
        source: 'Site de carreiras',
      })
      const application: Application = {
        id: nextId(),
        candidateId: candidate.id,
        jobId,
        stage: 'inscrito',
        appliedAt: candidate.appliedAt,
      }
      applications.value = [application, ...applications.value]
      return candidate
    }

    function setJobFilter(id: number | '') {
      jobFilter.value = id
    }

    return {
      jobs,
      companies,
      candidates,
      applications,
      jobFilter,
      createJob,
      updateJob,
      publishJob,
      pauseJob,
      closeJob,
      removeJob,
      createCompany,
      updateCompany,
      removeCompany,
      addCandidate,
      updateCandidate,
      removeCandidate,
      moveStage,
      applyToJob,
      setJobFilter,
    }
  },
  {
    persist: {
      pick: ['jobs', 'companies', 'candidates', 'applications', 'jobFilter'],
    },
  }
)
