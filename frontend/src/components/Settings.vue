<template>
  <div class="settings-container">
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
            <span class="nav-badge">1,248</span>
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
            <span class="nav-badge badge-warning">5</span>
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
          <router-link to="/settings" class="nav-item active">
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
          <h1 class="page-title">系统设置</h1>
          <p class="page-subtitle">管理系统的各项配置和参数</p>
        </div>
      </header>

      <div class="settings-layout">
        <div class="settings-tabs">
          <button class="settings-tab" :class="{ active: activeTab === tab.id }" v-for="tab in tabs" :key="tab.id" @click="activeTab = tab.id">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" v-html="tab.icon"></svg>
            <span>{{ tab.name }}</span>
          </button>
        </div>

        <div class="settings-panel">
          <div v-if="activeTab === 'general'" class="panel-section">
            <h2 class="panel-title">基本设置</h2>
            <div class="settings-card">
              <div class="setting-row">
                <div class="setting-info">
                  <h4>系统名称</h4>
                  <p>设置系统的显示名称</p>
                </div>
                <input v-model="generalSettings.systemName" @change="autoSaveGeneral" class="setting-input" type="text" />
              </div>
              <div class="setting-row">
                <div class="setting-info">
                  <h4>系统语言</h4>
                  <p>选择界面显示语言</p>
                </div>
                <select v-model="generalSettings.language" @change="autoSaveGeneral" class="setting-select">
                  <option value="zh-CN">简体中文</option>
                  <option value="en-US">English</option>
                </select>
              </div>
              <div class="setting-row">
                <div class="setting-info">
                  <h4>时区设置</h4>
                  <p>设置系统默认时区</p>
                </div>
                <select v-model="generalSettings.timezone" @change="autoSaveGeneral" class="setting-select">
                  <option value="Asia/Shanghai">北京时间 (UTC+8)</option>
                  <option value="America/New_York">纽约时间 (UTC-5)</option>
                  <option value="Europe/London">伦敦时间 (UTC+0)</option>
                </select>
              </div>
            </div>
          </div>

          <div v-if="activeTab === 'appearance'" class="panel-section">
            <h2 class="panel-title">外观设置</h2>
            <div class="settings-card">
              <div class="setting-row">
                <div class="setting-info">
                  <h4>主题模式</h4>
                  <p>选择界面主题风格</p>
                </div>
                <div class="toggle-group">
                  <button class="toggle-btn" :class="{ active: theme === 'dark' }" @click="theme = 'dark'">深色</button>
                  <button class="toggle-btn" :class="{ active: theme === 'light' }" @click="theme = 'light'">浅色</button>
                </div>
              </div>
              <div class="setting-row">
                <div class="setting-info">
                  <h4>侧边栏紧凑模式</h4>
                  <p>缩小侧边栏宽度以显示更多内容</p>
                </div>
                <label class="switch">
                  <input type="checkbox" v-model="compactSidebar" />
                  <span class="slider"></span>
                </label>
              </div>
              <div class="setting-row">
                <div class="setting-info">
                  <h4>字体大小</h4>
                  <p>调整界面字体大小</p>
                </div>
                <select v-model="fontSize" class="setting-select">
                  <option value="small">小</option>
                  <option value="medium">中</option>
                  <option value="large">大</option>
                </select>
              </div>
            </div>
          </div>

          <div v-if="activeTab === 'notification'" class="panel-section">
            <h2 class="panel-title">通知设置</h2>
            <div class="settings-card">
              <div class="setting-row">
                <div class="setting-info">
                  <h4>邮件通知</h4>
                  <p>接收审批结果、系统公告等邮件通知</p>
                </div>
                <label class="switch">
                  <input type="checkbox" v-model="notificationSettings.emailNotification" @change="autoSaveNotification" />
                  <span class="slider"></span>
                </label>
              </div>
              <div class="setting-row">
                <div class="setting-info">
                  <h4>浏览器通知</h4>
                  <p>在浏览器中弹出实时通知</p>
                </div>
                <label class="switch">
                  <input type="checkbox" v-model="notificationSettings.browserNotification" @change="autoSaveNotification" />
                  <span class="slider"></span>
                </label>
              </div>
              <div class="setting-row">
                <div class="setting-info">
                  <h4>审批通知</h4>
                  <p>有新的审批申请时通知</p>
                </div>
                <label class="switch">
                  <input type="checkbox" v-model="notificationSettings.approvalNotification" @change="autoSaveNotification" />
                  <span class="slider"></span>
                </label>
              </div>
              <div class="setting-row">
                <div class="setting-info">
                  <h4>考勤提醒</h4>
                  <p>忘记打卡时发送提醒</p>
                </div>
                <label class="switch">
                  <input type="checkbox" v-model="notificationSettings.attendanceReminder" @change="autoSaveNotification" />
                  <span class="slider"></span>
                </label>
              </div>
            </div>
          </div>

          <div v-if="activeTab === 'security'" class="panel-section">
            <h2 class="panel-title">安全设置</h2>
            <div class="settings-card">
              <div class="setting-row">
                <div class="setting-info">
                  <h4>修改密码</h4>
                  <p>定期修改密码提高账户安全</p>
                </div>
                <button class="btn-secondary" @click="showPasswordModal = true">修改密码</button>
              </div>
              <div class="setting-row">
                <div class="setting-info">
                  <h4>双因素认证</h4>
                  <p>启用额外安全验证层</p>
                </div>
                <label class="switch">
                  <input type="checkbox" v-model="securitySettings.twoFactor" @change="autoSaveSecurity" />
                  <span class="slider"></span>
                </label>
              </div>
              <div class="setting-row">
                <div class="setting-info">
                  <h4>登录超时</h4>
                  <p>无操作自动退出登录时间</p>
                </div>
                <select v-model="securitySettings.sessionTimeout" @change="autoSaveSecurity" class="setting-select">
                  <option value="30">30分钟</option>
                  <option value="60">1小时</option>
                  <option value="120">2小时</option>
                  <option value="0">永不</option>
                </select>
              </div>
            </div>
          </div>

          <div v-if="activeTab === 'backup'" class="panel-section">
            <h2 class="panel-title">数据管理</h2>
            <div class="settings-card">
              <div class="setting-row">
                <div class="setting-info">
                  <h4>自动备份</h4>
                  <p>每日自动备份系统数据</p>
                </div>
                <label class="switch">
                  <input type="checkbox" v-model="backupSettings.autoBackup" @change="autoSaveBackup" />
                  <span class="slider"></span>
                </label>
              </div>
              <div class="setting-row">
                <div class="setting-info">
                  <h4>导出员工数据</h4>
                  <p>将员工信息导出为Excel文件</p>
                </div>
                <button class="btn-secondary">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="7 10 12 15 17 10"/>
                    <line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  导出数据
                </button>
              </div>
              <div class="setting-row">
                <div class="setting-info">
                  <h4>操作日志</h4>
                  <p>查看系统操作记录</p>
                </div>
                <button class="btn-secondary">查看日志</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showPasswordModal" class="modal-overlay" @click.self="showPasswordModal = false">
          <div class="modal-content">
            <div class="modal-header">
              <h3 class="modal-title">修改密码</h3>
              <button class="modal-close" @click="showPasswordModal = false">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div v-if="passwordError" class="form-error">{{ passwordError }}</div>
            <div v-if="passwordSuccess" class="form-success">{{ passwordSuccess }}</div>
            <form class="password-form" @submit.prevent="changePassword">
              <div class="form-group">
                <label class="form-label">当前密码</label>
                <input v-model="passwordForm.current" type="password" class="form-input" required />
              </div>
              <div class="form-group">
                <label class="form-label">新密码</label>
                <input v-model="passwordForm.new" type="password" class="form-input" required />
              </div>
              <div class="form-group">
                <label class="form-label">确认新密码</label>
                <input v-model="passwordForm.confirm" type="password" class="form-input" required />
              </div>
              <div class="modal-actions">
                <button type="button" class="btn-secondary" @click="showPasswordModal = false">取消</button>
                <button type="submit" class="btn-primary">确认修改</button>
              </div>
            </form>
          </div>
        </div>
      </Transition>
    </Teleport>

    <Transition name="toast">
      <div v-if="showSaveToast" class="save-toast">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
        <span>{{ toastMessage }}</span>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import UserMenu from './UserMenu.vue'
import { useTheme } from '../composables/useTheme'
import { useUserStore } from '../stores/user'
import { changePassword as apiChangePassword } from '../api/auth'

const router = useRouter()
const route = useRoute()

const { theme, compactSidebar, fontSize } = useTheme()
const userStore = useUserStore()

onMounted(async () => {
  if (userStore.isLoggedIn && !userStore.userInfo) {
    await userStore.loadUserInfo()
  }
})

const handleMenuToggle = (isOpen) => {
  console.log('用户菜单状态:', isOpen ? '打开' : '关闭')
}

const handleLogout = () => {
  userStore.logout()
  router.push('/login')
}

const activeTab = ref(route.query.tab || 'general')
const showPasswordModal = ref(false)
const showSaveToast = ref(false)
const toastMessage = ref('')

const tabs = [
  { id: 'general', name: '基本设置', icon: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>' },
  { id: 'appearance', name: '外观', icon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>' },
  { id: 'notification', name: '通知', icon: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>' },
  { id: 'security', name: '安全', icon: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>' },
  { id: 'backup', name: '数据', icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>' }
]

const generalSettings = reactive({
  systemName: localStorage.getItem('systemName') || '员工管理系统',
  language: localStorage.getItem('language') || 'zh-CN',
  timezone: localStorage.getItem('timezone') || 'Asia/Shanghai'
})

const notificationSettings = reactive({
  emailNotification: localStorage.getItem('emailNotification') !== 'false',
  browserNotification: localStorage.getItem('browserNotification') !== 'false',
  approvalNotification: localStorage.getItem('approvalNotification') !== 'false',
  attendanceReminder: localStorage.getItem('attendanceReminder') === 'true'
})

const securitySettings = reactive({
  twoFactor: localStorage.getItem('twoFactor') === 'true',
  sessionTimeout: localStorage.getItem('sessionTimeout') || '60'
})

const backupSettings = reactive({
  autoBackup: localStorage.getItem('autoBackup') !== 'false'
})

const passwordForm = reactive({
  current: '',
  new: '',
  confirm: ''
})

const passwordError = ref('')
const passwordSuccess = ref('')

const showToast = (message) => {
  toastMessage.value = message
  showSaveToast.value = true
  setTimeout(() => {
    showSaveToast.value = false
  }, 2000)
}

const autoSaveGeneral = () => {
  localStorage.setItem('systemName', generalSettings.systemName)
  localStorage.setItem('language', generalSettings.language)
  localStorage.setItem('timezone', generalSettings.timezone)
  document.title = generalSettings.systemName
  showToast('基本设置已保存')
}

const autoSaveNotification = () => {
  localStorage.setItem('emailNotification', notificationSettings.emailNotification)
  localStorage.setItem('browserNotification', notificationSettings.browserNotification)
  localStorage.setItem('approvalNotification', notificationSettings.approvalNotification)
  localStorage.setItem('attendanceReminder', notificationSettings.attendanceReminder)
  showToast('通知设置已保存')
}

const autoSaveSecurity = () => {
  localStorage.setItem('twoFactor', securitySettings.twoFactor)
  localStorage.setItem('sessionTimeout', securitySettings.sessionTimeout)
  showToast('安全设置已保存')
}

const autoSaveBackup = () => {
  localStorage.setItem('autoBackup', backupSettings.autoBackup)
  showToast('数据设置已保存')
}

const changePassword = async () => {
  passwordError.value = ''
  passwordSuccess.value = ''

  if (!passwordForm.current || !passwordForm.new || !passwordForm.confirm) {
    passwordError.value = '请填写所有密码字段'
    return
  }

  if (passwordForm.new.length < 6) {
    passwordError.value = '新密码长度不能少于6位'
    return
  }

  if (passwordForm.new !== passwordForm.confirm) {
    passwordError.value = '两次输入的新密码不一致'
    return
  }

  if (passwordForm.current === passwordForm.new) {
    passwordError.value = '新密码不能与旧密码相同'
    return
  }

  try {
    const res = await apiChangePassword({
      oldPassword: passwordForm.current,
      newPassword: passwordForm.new
    })
    
    if (res.success) {
      passwordSuccess.value = '密码修改成功'
      passwordForm.current = ''
      passwordForm.new = ''
      passwordForm.confirm = ''

      setTimeout(() => {
        showPasswordModal.value = false
        passwordSuccess.value = ''
        passwordError.value = ''
      }, 1500)
    }
  } catch (error) {
    passwordError.value = error.message || '密码修改失败，请重试'
  }
}

onMounted(() => {
  document.title = generalSettings.systemName
})

watch(
  () => route.query.tab,
  (newTab) => {
    if (newTab) {
      activeTab.value = newTab
    }
  }
)
</script>

<style scoped>
.settings-container {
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

.sidebar-footer {
  border-top: 1px solid var(--border-primary);
  padding: 12px 16px;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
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
}

.user-role {
  font-size: 11px;
  color: var(--text-tertiary);
}

.main-content {
  flex: 1;
  margin-left: var(--sidebar-width);
  padding: 24px;
  max-width: 900px;
}

.page-header {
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

.settings-layout {
  display: flex;
  gap: 24px;
}

.settings-tabs {
  width: 180px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.settings-tab {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-secondary);
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s ease;
  text-align: left;
  font-family: inherit;
}

.settings-tab:hover {
  background: var(--bg-surface-hover);
  color: var(--text-primary);
}

.settings-tab.active {
  background: var(--accent-muted);
  color: var(--text-primary);
}

.settings-panel {
  flex: 1;
}

.panel-section {
  margin-bottom: 24px;
}

.panel-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.settings-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-secondary);
  gap: 16px;
}

.setting-row:last-child {
  border-bottom: none;
}

.setting-info h4 {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.setting-info p {
  font-size: 12px;
  color: var(--text-secondary);
}

.setting-input,
.setting-select {
  padding: 8px 12px;
  font-size: 13px;
  color: var(--text-primary);
  background: var(--bg-primary);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-md);
  outline: none;
  transition: all 0.2s ease;
  font-family: inherit;
  min-width: 200px;
}

.setting-input:focus,
.setting-select:focus {
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 2px var(--accent-muted);
}

.toggle-group {
  display: flex;
  background: var(--bg-primary);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-md);
  padding: 2px;
}

.toggle-btn {
  padding: 6px 16px;
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
  background: transparent;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.15s ease;
  font-family: inherit;
}

.toggle-btn.active {
  background: var(--accent-primary);
  color: white;
}

.btn-primary {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  font-size: 13px;
  font-weight: 500;
  color: white;
  background: var(--accent-primary);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;
  font-family: inherit;
}

.btn-primary:hover {
  background: var(--accent-hover);
  box-shadow: var(--shadow-glow);
}

.btn-secondary {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
  background: transparent;
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s ease;
  font-family: inherit;
  white-space: nowrap;
}

.btn-secondary:hover {
  background: var(--bg-surface-hover);
  border-color: var(--text-tertiary);
  color: var(--text-primary);
}

.switch {
  position: relative;
  display: inline-block;
  width: 40px;
  height: 22px;
  flex-shrink: 0;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  inset: 0;
  background: var(--bg-primary);
  border: 1px solid var(--border-primary);
  border-radius: 22px;
  transition: all 0.3s ease;
}

.slider:before {
  position: absolute;
  content: "";
  height: 16px;
  width: 16px;
  left: 2px;
  bottom: 2px;
  background: var(--text-tertiary);
  border-radius: 50%;
  transition: all 0.3s ease;
}

input:checked + .slider {
  background: var(--accent-primary);
  border-color: var(--accent-primary);
}

input:checked + .slider:before {
  transform: translateX(18px);
  background: white;
}

.form-error {
  margin: 16px 20px 0;
  padding: 10px 14px;
  font-size: 12px;
  color: var(--error);
  background: rgba(242, 90, 90, 0.1);
  border: 1px solid rgba(242, 90, 90, 0.2);
  border-radius: var(--radius-md);
}

.form-success {
  margin: 16px 20px 0;
  padding: 10px 14px;
  font-size: 12px;
  color: var(--success);
  background: rgba(62, 207, 142, 0.1);
  border: 1px solid rgba(62, 207, 142, 0.2);
  border-radius: var(--radius-md);
}

.save-toast {
  position: fixed;
  top: 24px;
  right: 24px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  font-size: 13px;
  font-weight: 500;
  color: var(--success);
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  z-index: 2000;
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(20px);
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
}

.modal-content {
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  width: 400px;
  max-width: 90vw;
  box-shadow: var(--shadow-lg);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-primary);
}

.modal-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.modal-close {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  border-radius: var(--radius-sm);
  transition: all 0.15s ease;
}

.modal-close:hover {
  background: var(--bg-surface-hover);
  color: var(--text-primary);
}

.password-form {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
}

.form-input {
  padding: 10px 14px;
  font-size: 13px;
  color: var(--text-primary);
  background: var(--bg-primary);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-md);
  outline: none;
  transition: all 0.2s ease;
  font-family: inherit;
}

.form-input:focus {
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 2px var(--accent-muted);
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 16px 20px;
  border-top: 1px solid var(--border-primary);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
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
  
  .settings-layout {
    flex-direction: column;
  }
  
  .settings-tabs {
    width: 100%;
    flex-direction: row;
    overflow-x: auto;
    gap: 4px;
  }
  
  .settings-tab {
    padding: 8px 12px;
    font-size: 12px;
    white-space: nowrap;
  }
  
  .setting-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .setting-info {
    width: 100%;
  }
  
  .setting-control {
    width: 100%;
  }
  
  .modal-content {
    width: 95vw;
    margin: 0 10px;
    max-height: 90vh;
    overflow-y: auto;
  }
}
</style>
