import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // Public site (navbar + footer)
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/public/HomeView.vue'),
      meta: { layout: 'public', requiresAuth: false },
    },
    {
      path: '/vagas',
      name: 'jobs',
      component: () => import('@/views/public/JobsView.vue'),
      meta: { layout: 'public', requiresAuth: false },
    },
    {
      path: '/vagas/:slug',
      name: 'job-detail',
      component: () => import('@/views/public/JobDetailView.vue'),
      meta: { layout: 'public', requiresAuth: false },
    },
    {
      path: '/empresas',
      name: 'companies',
      component: () => import('@/views/public/CompaniesView.vue'),
      meta: { layout: 'public', requiresAuth: false },
    },
    {
      path: '/sobre',
      name: 'about',
      component: () => import('@/views/public/AboutView.vue'),
      meta: { layout: 'public', requiresAuth: false },
    },
    {
      path: '/contato',
      name: 'contact',
      component: () => import('@/views/public/ContactView.vue'),
      meta: { layout: 'public', requiresAuth: false },
    },

    // Auth (blank layout)
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/public/LoginView.vue'),
      meta: { layout: 'blank', requiresAuth: false },
    },
    {
      path: '/registro',
      name: 'register',
      component: () => import('@/views/public/RegisterView.vue'),
      meta: { layout: 'blank', requiresAuth: false },
    },

    // App (recruiter — sidebar layout, guarded)
    {
      path: '/app',
      name: 'dashboard',
      component: () => import('@/views/app/DashboardView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/vagas',
      name: 'app-jobs',
      component: () => import('@/views/app/AppJobsView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/vagas/:id',
      name: 'app-pipeline',
      component: () => import('@/views/app/PipelineView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/candidatos',
      name: 'app-candidates',
      component: () => import('@/views/app/CandidatesView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/empresas',
      name: 'app-companies',
      component: () => import('@/views/app/AppCompaniesView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/configuracoes',
      name: 'app-settings',
      component: () => import('@/views/app/SettingsView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },

    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/app/NotFoundView.vue'),
      meta: { layout: 'blank', requiresAuth: false },
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

router.beforeEach((to, _from, next) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next({ name: 'login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router
