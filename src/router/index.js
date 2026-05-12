import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import SimulatorView from '../views/SimulatorView.vue'
import LeaderboardView from '../views/LeaderboardView.vue'
import ProfileView from '../views/ProfileView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/simulator/:matchId', name: 'simulator', component: SimulatorView },
    { path: '/leaderboard', name: 'leaderboard', component: LeaderboardView },
    { path: '/profile', name: 'profile', component: ProfileView },
  ],
})

export default router
