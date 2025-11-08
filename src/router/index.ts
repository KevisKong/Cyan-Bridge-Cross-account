import NavTab from '@/components/navTab.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: "",
      path: "",
      components: NavTab
    }
  ],
})

export default router
