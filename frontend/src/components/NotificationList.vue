<template>
  <div class="notifications-container">
    <aside :class="['sidebar', { 'sidebar-open': mobileMenuOpen }]">
      <div class="sidebar-header">
        <svg width="24" height="24" viewBox="0 0 40 40" fill="none">
          <rect width="40" height="40" rx="8" fill="#5E6AD2"/>
          <path d="M20 10L28 16V28H12V16L20 10Z" fill="white"/>
          <path d="M20 18L24 21V26H16V21L20 18Z" fill="#5E6AD2"/>
        </svg>
        <span class="sidebar-title">员工管理系统</span>
        <button class="sidebar-close-btn" @click="mobileMenuOpen = false">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      <nav class="sidebar-nav">
        <div class="nav-section">
          <span class="nav-section-title">主导航</span>
          <router-link to="/home" class="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7" rx="1"/>
              <rect x="14" y="3" width="7" height="7" rx="1"/>
              <rect x="3" y="14" width="7" height="7" rx="1"/>
              <rect x="14" y="14" width="7" height="7" rx="1"/>
            </svg>
            <span>仪表盘</span>
          </router-link>
          <router-link to="/employees" class="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            <span>员工管理</span>
            <span class="nav-badge">{{ (totalEmployees || 0).toLocaleString() }}</span>
          </router-link>
          <router-link to="/attendance" class="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            <span>考勤管理</span>
          </router-link>
          <router-link to="/performance" class="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
            <span>绩效评估</span>
          </router-link>
          <router-link to="/salary" class="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="1" x2="12" y2="23"/>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
            <span>薪酬管理</span>
          </router-link>
          <router-link to="/approval" class="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
            </svg>
            <span>审批流程</span>
            <span class="nav-badge badge-warning">{{ pendingApprovals }}</span>
          </router-link>
        </div>

        <div class="nav-section">
          <span class="nav-section-title">支持</span>
          <router-link to="/help" class="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
            <span>帮助中心</span>
          </router-link>
          <router-link to="/settings" class="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
            <span>系统设置</span>
          </router-link>
        </div>
      </nav>

      <UserMenu
        :user="{
          name: userStore.displayName,
          email: userStore.userInfo?.email || '',
          role: userStore.roleLabel
        }"
        @menu-toggle="handleMenuToggle"
        @logout="handleLogout"
      />
    </aside>

    <div :class="['sidebar-overlay', { active: mobileMenuOpen }]" @click="mobileMenuOpen = false"></div>

    <main class="main-content">
      <header class="page-header">
        <button class="hamburger-btn" @click="mobileMenuOpen = !mobileMenuOpen">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
        <div class="page-title-section">
          <h1 class="page-title">通知管理</h1>
          <p class="page-subtitle">查看系统通知、审批提醒和重要公告</p>
        </div>
        <div class="page-actions">
          <button class="btn-secondary" @click="markAllAsRead" v-if="unreadCount > 0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 11 12 14 22 4"/>
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
            </svg>
            全部已读
          </button>
        </div>
      </header>

      <div class="toolbar">
        <div class="filter-group">
          <select v-model="typeFilter" class="filter-select" @change="handleFilterChange">
            <option value="">所有类型</option>
            <option value="system">系统通知</option>
            <option value="approval">审批通知</option>
            <option value="attendance">考勤通知</option>
            <option value="salary">薪酬通知</option>
            <option value="performance">绩效通知</option>
          </select>
          <select v-model="readFilter" class="filter-select" @change="handleFilterChange">
            <option value="">所有状态</option>
            <option value="false">未读</option>
            <option value="true">已读</option>
          </select>
        </div>
      </div>

      <div v-if="isLoading" class="loading-state">
        <div class="loading-spinner"></div>
        <p>加载中...</p>
      </div>

      <div v-else-if="notifications.length === 0" class="empty-state">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
          <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
        </svg>
        <h3>暂无通知</h3>
        <p>当前没有任何系统通知</p>
      </div>

      <div v-else class="notification-list">
        <div
          v-for="notif in notifications"
          :key="notif.id"
          :class="['notification-item', { 'is-unread': !notif.is_read }]"
          @click="viewNotification(notif.id)"
        >
          <div class="notification-icon" :style="{ background: getTypeIconColor(notif.type).background, color: getTypeIconColor(notif.type).color }">
            <component :is="getTypeIcon(notif.type)" />
          </div>
          <div class="notification-body">
            <div class="notification-header">
              <h3 class="notification-title">{{ notif.title }}</h3>
              <span :class="['status-tag', notif.is_read ? 'tag-read' : 'tag-unread']">
                {{ notif.is_read ? '已读' : '未读' }}
              </span>
            </div>
            <p class="notification-text">{{ notif.content }}</p>
            <div class="notification-footer">
              <span class="notification-type" :style="{ color: getTypeIconColor(notif.type).color }">{{ getTypeLabel(notif.type) }}</span>
              <span class="notification-time">{{ formatTime(notif.created_at) }}</span>
            </div>
          </div>
        </div>
      </div>

      <div v-if="totalPages > 1" class="pagination">
        <button class="page-btn" :disabled="currentPage <= 1" @click="goToPage(currentPage - 1)">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <span class="page-info">第 {{ currentPage }} / {{ totalPages }} 页</span>
        <button class="page-btn" :disabled="currentPage >= totalPages" @click="goToPage(currentPage + 1)">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, h } from 'vue'
import { useRouter } from 'vue-router'
import UserMenu from './UserMenu.vue'
import { useUserStore } from '../stores/user'
import { getNotifications, getUnreadCount, markAllAsRead as apiMarkAllAsRead } from '../api/notifications'
import { getStatistics } from '../api/statistics'

const router = useRouter()
const userStore = useUserStore()

const notifications = ref([])
const unreadCount = ref(0)
const isLoading = ref(false)
const mobileMenuOpen = ref(false)
const currentPage = ref(1)
const totalPages = ref(1)
const typeFilter = ref('')
const readFilter = ref('')
const totalEmployees = ref(0)
const pendingApprovals = ref(0)

const handleMenuToggle = () => {}

const handleLogout = () => {
  userStore.logout()
  router.push('/login')
}

const loadNotifications = async () => {
  try {
    isLoading.value = true
    const params = { page: currentPage.value, limit: 10 }
    if (typeFilter.value) params.type = typeFilter.value
    if (readFilter.value) params.is_read = readFilter.value

    const res = await getNotifications(params)
    notifications.value = res?.data?.records || []
    totalPages.value = res?.data?.pagination?.totalPages || 1

    const countRes = await getUnreadCount()
    unreadCount.value = countRes?.data?.count || 0
  } catch (error) {
    console.error('加载通知失败:', error)
  } finally {
    isLoading.value = false
  }
}

const loadStatistics = async () => {
  try {
    const res = await getStatistics()
    totalEmployees.value = res.data?.totalEmployees || 0
    pendingApprovals.value = res.data?.pendingApprovals || 0
  } catch (error) {
    console.error('加载统计数据失败:', error)
    totalEmployees.value = 0
    pendingApprovals.value = 0
  }
}

const handleFilterChange = () => {
  currentPage.value = 1
  loadNotifications()
}

const goToPage = (page) => {
  currentPage.value = page
  loadNotifications()
}

const viewNotification = (id) => {
  router.push(`/notification/${id}`)
}

const markAllAsRead = async () => {
  try {
    await apiMarkAllAsRead()
    unreadCount.value = 0
    loadNotifications()
  } catch (error) {
    console.error('标记全部已读失败:', error)
  }
}

const formatTime = (time) => {
  if (!time) return ''
  const date = new Date(time)
  const now = new Date()
  const diff = now - date
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes} 分钟前`
  if (hours < 24) return `${hours} 小时前`
  if (days < 7) return `${days} 天前`
  return date.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })
}

const getTypeIcon = (type) => {
  const icons = {
    system: {
      render() {
        return h('svg', { width: '18', height: '18', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
          h('circle', { cx: '12', cy: '12', r: '10' }),
          h('line', { x1: '12', y1: '8', x2: '12', y2: '12' }),
          h('line', { x1: '12', y1: '16', x2: '12.01', y2: '16' })
        ])
      }
    },
    approval: {
      render() {
        return h('svg', { width: '18', height: '18', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
          h('path', { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }),
          h('polyline', { points: '14 2 14 8 20 8' }),
          h('line', { x1: '16', y1: '13', x2: '8', y2: '13' }),
          h('line', { x1: '16', y1: '17', x2: '8', y2: '17' })
        ])
      }
    },
    attendance: {
      render() {
        return h('svg', { width: '18', height: '18', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
          h('rect', { x: '3', y: '4', width: '18', height: '18', rx: '2', ry: '2' }),
          h('line', { x1: '16', y1: '2', x2: '16', y2: '6' }),
          h('line', { x1: '8', y1: '2', x2: '8', y2: '6' }),
          h('line', { x1: '3', y1: '10', x2: '21', y2: '10' })
        ])
      }
    },
    salary: {
      render() {
        return h('svg', { width: '18', height: '18', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
          h('line', { x1: '12', y1: '1', x2: '12', y2: '23' }),
          h('path', { d: 'M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6' })
        ])
      }
    },
    performance: {
      render() {
        return h('svg', { width: '18', height: '18', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
          h('polyline', { points: '22 12 18 12 15 21 9 3 6 12 2 12' })
        ])
      }
    }
  }
  return icons[type] || icons.system
}

const getTypeIconColor = (type) => {
  const colors = {
    system: { background: 'rgba(94, 106, 210, 0.12)', color: 'var(--accent-primary)' },
    approval: { background: 'rgba(245, 165, 36, 0.12)', color: 'var(--warning)' },
    attendance: { background: 'rgba(62, 207, 142, 0.12)', color: 'var(--success)' },
    salary: { background: 'rgba(161, 167, 193, 0.12)', color: 'var(--lavender)' },
    performance: { background: 'rgba(236, 72, 153, 0.12)', color: '#EC4899' }
  }
  return colors[type] || colors.system
}

const getTypeLabel = (type) => {
  const labels = {
    system: '系统',
    approval: '审批',
    attendance: '考勤',
    salary: '薪酬',
    performance: '绩效'
  }
  return labels[type] || '通知'
}

onMounted(() => {
  loadNotifications()
  loadStatistics()
})
</script>

<style scoped>
.notifications-container {
  display: flex;
  min-height: 100vh;
  background: var(--bg-primary);
}

.sidebar {
  width: var(--sidebar-width);
  background: var(--bg-surface);
  border-right: 1px solid var(--border-primary);
  display: flex;
  flex-direction: column;
  position: fixed;
  height: 100vh;
  left: 0;
  top: 0;
  z-index: 100;
}

.sidebar-header {
  padding: 16px;
  border-bottom: 1px solid var(--border-primary);
  display: flex;
  align-items: center;
  gap: 10px;
}

.sidebar-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: -0.2px;
}

.sidebar-nav {
  flex: 1;
  padding: 12px 0;
  overflow-y: auto;
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.sidebar-nav::-webkit-scrollbar {
  width: 0;
  display: none;
}

.nav-section {
  margin-bottom: 16px;
}

.nav-section-title {
  display: block;
  padding: 8px 16px;
  font-size: 11px;
  font-weight: 500;
  color: var(--text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.15s ease;
  position: relative;
  margin: 2px 8px;
  border-radius: var(--radius-md);
}

.nav-item:hover {
  color: var(--text-primary);
  background: var(--bg-surface-hover);
}

.nav-item.active,
.nav-item.router-link-active {
  color: var(--text-primary);
  background: var(--accent-muted);
  font-weight: 500;
}

.nav-badge {
  margin-left: auto;
  font-size: 11px;
  font-weight: 500;
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--accent-muted);
  color: var(--accent-primary);
}

.badge-warning {
  background: rgba(245, 165, 36, 0.15);
  color: var(--warning);
}

.main-content {
  flex: 1;
  margin-left: var(--sidebar-width);
  padding: 24px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: -0.5px;
  margin-bottom: 4px;
}

.page-subtitle {
  font-size: 13px;
  color: var(--text-secondary);
}

.page-actions {
  display: flex;
  gap: 10px;
}

.btn-secondary,
.btn-primary {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  font-size: 13px;
  font-weight: 500;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;
  font-family: inherit;
}

.btn-secondary {
  background: transparent;
  border: 1px solid var(--border-primary);
  color: var(--text-secondary);
}

.btn-secondary:hover {
  background: var(--bg-surface-hover);
  border-color: var(--text-tertiary);
  color: var(--text-primary);
}

.btn-primary {
  background: var(--accent-primary);
  border: none;
  color: white;
}

.btn-primary:hover {
  background: var(--accent-hover);
  box-shadow: var(--shadow-glow);
}

.toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.filter-group {
  display: flex;
  gap: 8px;
}

.filter-select {
  padding: 10px 14px;
  font-size: 13px;
  color: var(--text-primary);
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-md);
  outline: none;
  cursor: pointer;
  font-family: inherit;
}

.filter-select:focus {
  border-color: var(--accent-primary);
}

.loading-state,
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  text-align: center;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--border-primary);
  border-top-color: var(--accent-primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin-bottom: 16px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.loading-state p {
  font-size: 13px;
  color: var(--text-secondary);
}

.empty-state svg {
  color: var(--text-tertiary);
  margin-bottom: 16px;
}

.empty-state h3 {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.empty-state p {
  font-size: 13px;
  color: var(--text-secondary);
}

.notification-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.notification-item {
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  padding: 16px;
  display: flex;
  gap: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.notification-item:hover {
  border-color: var(--accent-primary);
  box-shadow: var(--shadow-sm);
}

.notification-item.is-unread {
  background: var(--bg-surface-hover);
  border-left: 3px solid var(--accent-primary);
  padding-left: 13px;
}

.notification-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  flex-shrink: 0;
}

.notification-body {
  flex: 1;
  min-width: 0;
}

.notification-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.notification-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.status-tag {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 10px;
  flex-shrink: 0;
}

.tag-unread {
  background: rgba(94, 106, 210, 0.12);
  color: var(--accent-primary);
}

.tag-read {
  background: rgba(62, 207, 142, 0.12);
  color: var(--success);
}

.notification-text {
  font-size: 13px;
  color: var(--text-secondary);
  margin: 0 0 10px 0;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.notification-footer {
  display: flex;
  align-items: center;
  gap: 12px;
}

.notification-type {
  font-size: 12px;
  font-weight: 500;
}

.notification-time {
  font-size: 12px;
  color: var(--text-tertiary);
}

.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-top: 24px;
}

.page-btn {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-md);
  cursor: pointer;
  color: var(--text-secondary);
  transition: all 0.15s ease;
}

.page-btn:hover:not(:disabled) {
  background: var(--bg-surface-hover);
  color: var(--text-primary);
}

.page-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.page-info {
  font-size: 13px;
  color: var(--text-secondary);
}

@media (max-width: 768px) {
  .hamburger-btn {
    display: flex;
  }
  
  .sidebar {
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }
  
  .sidebar.sidebar-open {
    transform: translateX(0);
  }
  
  .sidebar-close-btn {
    display: flex;
  }
  
  .sidebar-overlay {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 99;
  }
  
  .sidebar-overlay.active {
    display: block;
  }
  
  .main-content {
    margin-left: 0;
    padding: 16px 12px;
  }
  
  .page-header {
    flex-direction: column;
    gap: 12px;
    margin-bottom: 12px;
  }
  
  .page-actions {
    width: 100%;
  }
  
  .page-actions .btn-primary {
    width: 100%;
    justify-content: center;
  }
  
  .notification-list {
    gap: 8px;
  }
  
  .notification-item {
    flex-direction: column;
    gap: 8px;
    padding: 12px;
  }
  
  .notification-icon {
    width: 28px;
    height: 28px;
  }
  
  .notification-badge {
    align-self: flex-start;
  }
  
  .toolbar {
    flex-direction: column;
    gap: 8px;
  }
  
  .filter-group {
    flex-wrap: wrap;
  }
  
  .pagination {
    justify-content: center;
  }
}
</style>
