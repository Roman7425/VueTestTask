import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/accounts' },
    { path: '/accounts', component: () => import('../components/account-list/AccountList.vue') },
  ],
})

export default router
