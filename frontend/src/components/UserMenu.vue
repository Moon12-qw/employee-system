<template>
  <div class="sidebar-footer">
    <div class="user-profile" @click="toggleMenu">
      <div class="user-avatar">{{ userStore.userInitial }}</div>
      <div class="user-info">
        <p class="user-name">{{ userStore.displayName }}</p>
        <p class="user-role">{{ userStore.roleLabel }}</p>
      </div>
    </div>
  </div>

  <Teleport to="body">
    <Transition name="slide-up">
      <div v-if="showMenu" class="user-menu-teleported">
        <div class="user-menu">
          <div class="user-menu-header">
            <div class="user-menu-avatar">{{ userStore.userInitial }}</div>
            <div class="user-menu-info">
              <p class="user-menu-name">{{ userStore.displayName }}</p>
              <p class="user-menu-email">{{ userInfo?.email || '' }}</p>
              <p class="user-menu-role">{{ userStore.roleLabel }}</p>
            </div>
          </div>
          <div class="user-menu-divider"></div>
          <div class="role-switch-section">
            <p class="role-switch-label">切换角色</p>
            <div class="role-options">
              <div 
                v-for="r in roles" 
                :key="r.value"
                :class="['role-option', { active: userInfo.role === r.value }]"
                @click="switchRole(r.value)"
              >
                <span>{{ r.label }}</span>
                <svg v-if="userInfo.role === r.value" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
            </div>
          </div>
          <div class="user-menu-divider"></div>
          <div class="user-menu-items">
            <div class="user-menu-item" @click="navigateTo('general')">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              <span>个人设置</span>
            </div>
            <div class="user-menu-item" @click="navigateTo('notifications')">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
              <span>通知中心</span>
            </div>
            <div class="user-menu-item" @click="navigateTo('security')">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              <span>安全设置</span>
            </div>
          </div>
          <div class="user-menu-divider"></div>
          <div class="user-menu-item user-menu-logout" @click="handleLogout">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            <span>退出登录</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>

  <div v-if="showMenu" class="menu-backdrop" @click="showMenu = false"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const emit = defineEmits(['menu-toggle', 'logout'])

const router = useRouter()
const userStore = useUserStore()
const showMenu = ref(false)

const userInfo = ref(userStore.userInfo)

const roles = [
  { value: 'admin', label: '系统管理员' },
  { value: 'manager', label: '部门经理' },
  { value: 'employee', label: '普通员工' }
]

const toggleMenu = () => {
  showMenu.value = !showMenu.value
  emit('menu-toggle', showMenu.value)
}

const navigateTo = (tab) => {
  showMenu.value = false
  if (tab === 'notifications') {
    router.push('/notifications')
  } else if (tab === 'security') {
    router.push('/settings?tab=security')
  } else if (tab === 'general') {
    router.push('/settings?tab=general')
  } else {
    router.push('/settings')
  }
}

const switchRole = async (role) => {
  try {
    await userStore.switchUserRole(role)
    userInfo.value = userStore.userInfo
  } catch (error) {
    alert('切换角色失败: ' + (error.message || '未知错误'))
  }
}

const handleLogout = () => {
  showMenu.value = false
  emit('logout')
  router.push('/login')
}

const handleClickOutside = (event) => {
  if (showMenu.value && !event.target.closest('.user-menu') && !event.target.closest('.user-profile')) {
    showMenu.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.sidebar-footer {
  padding: 12px 16px;
  position: relative;
  z-index: 101;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  padding: 8px;
  border-radius: var(--radius-md);
  transition: background 0.15s ease;
}

.user-profile:hover {
  background: var(--bg-surface-hover);
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--accent-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
  color: white;
  flex-shrink: 0;
}

.user-info {
  flex: 1;
  min-width: 0;
}

.user-name {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-role {
  font-size: 11px;
  color: var(--text-tertiary);
}

.menu-backdrop {
  position: fixed;
  inset: 0;
  z-index: 199;
}

.user-menu-teleported {
  position: fixed;
  bottom: 16px;
  left: 16px;
  width: 280px;
  z-index: 200;
}

.user-menu {
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  padding: 12px;
  box-shadow: var(--shadow-lg);
}

.user-menu-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px 0;
}

.user-menu-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--accent-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 600;
  color: white;
  flex-shrink: 0;
}

.user-menu-info {
  flex: 1;
  min-width: 0;
}

.user-menu-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.user-menu-email {
  font-size: 11px;
  color: var(--text-tertiary);
  margin-bottom: 2px;
}

.user-menu-role {
  font-size: 11px;
  color: var(--text-secondary);
}

.user-menu-divider {
  height: 1px;
  background: var(--border-secondary);
  margin: 8px 0;
}

.role-switch-section {
  padding: 4px 0;
}

.role-switch-label {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.role-options {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.role-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 10px;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-secondary);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s ease;
}

.role-option:hover {
  background: var(--bg-surface-hover);
  color: var(--text-primary);
}

.role-option.active {
  background: rgba(58, 130, 242, 0.1);
  color: var(--accent-primary);
}

.user-menu-items {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.user-menu-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-secondary);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s ease;
}

.user-menu-item:hover {
  background: var(--bg-surface-hover);
  color: var(--text-primary);
}

.user-menu-logout {
  color: var(--error);
}

.user-menu-logout:hover {
  background: rgba(242, 90, 90, 0.12);
  color: var(--error);
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.2s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
