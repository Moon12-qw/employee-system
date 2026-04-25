import { createRouter, createWebHistory } from 'vue-router'
import Landing from '../components/Landing.vue'
import Login from '../components/Login.vue'
import Register from '../components/Register.vue'
import ForgotPassword from '../components/ForgotPassword.vue'
import Home from '../components/Home.vue'
import Employees from '../components/Employees.vue'
import Attendance from '../components/Attendance.vue'
import Performance from '../components/Performance.vue'
import Salary from '../components/Salary.vue'
import Approval from '../components/Approval.vue'
import HelpCenter from '../components/HelpCenter.vue'
import Settings from '../components/Settings.vue'
import NotificationDetail from '../components/NotificationDetail.vue'
import NotificationList from '../components/NotificationList.vue'

const routes = [
  { path: '/', component: Landing },
  { path: '/landing', component: Landing },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/forgot-password', component: ForgotPassword },
  { path: '/home', component: Home },
  { path: '/employees', component: Employees },
  { path: '/attendance', component: Attendance },
  { path: '/performance', component: Performance },
  { path: '/salary', component: Salary },
  { path: '/approval', component: Approval },
  { path: '/help', component: HelpCenter },
  { path: '/settings', component: Settings },
  { path: '/notification/:id', component: NotificationDetail },
  { path: '/notifications', component: NotificationList }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
