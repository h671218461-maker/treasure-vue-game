import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import GamePage from '../pages/GamePage.vue'
import LoginPage from '../pages/LoginPage.vue'
import RankPage from '../pages/RankPage.vue'

const routes = [
  { path: '/', component: HomePage },
  { path: '/game', component: GamePage },
  { path: '/login', component: LoginPage },
  { path: '/rank', component: RankPage }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
