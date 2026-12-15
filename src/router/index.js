import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/games', name: 'games', component: () => import('../views/GamesView.vue') },
    { path: '/dispatches', name: 'news', component: () => import('../views/NewsView.vue') },
    { path: '/community', name: 'community', component: () => import('../views/CommunityView.vue') },
    { path: '/submit', name: 'submit', component: () => import('../views/SubmitView.vue') },
    { path: '/saved', name: 'saved', component: () => import('../views/SavedView.vue') },
  ],
  scrollBehavior: () => ({ top: 0 }),
})
export default router
