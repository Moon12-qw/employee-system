<template>
  <div class="help-container">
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
          <router-link to="/help" class="nav-item active">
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
          <h1 class="page-title">帮助中心</h1>
          <p class="page-subtitle">获取系统使用帮助和技术支持</p>
        </div>
      </header>

      <div class="search-hero">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="搜索问题或关键词..."
          class="hero-input"
          @input="filterContent"
        />
      </div>

      <div class="quick-links">
        <h3 class="section-title">快速入口</h3>
        <div class="quick-links-grid">
          <div class="quick-link-card" @click="activeCategory = 'getting-started'">
            <div class="quick-link-icon" style="background: rgba(94, 106, 210, 0.12); color: var(--accent-primary);">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
              </svg>
            </div>
            <h4>新手入门</h4>
            <p>快速了解系统基础功能</p>
          </div>
          <div class="quick-link-card" @click="activeCategory = 'employee'">
            <div class="quick-link-icon" style="background: rgba(62, 207, 142, 0.12); color: var(--success);">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
              </svg>
            </div>
            <h4>员工管理</h4>
            <p>添加、编辑和搜索员工</p>
          </div>
          <div class="quick-link-card" @click="activeCategory = 'approval'">
            <div class="quick-link-icon" style="background: rgba(245, 165, 36, 0.12); color: var(--warning);">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
              </svg>
            </div>
            <h4>审批流程</h4>
            <p>请假、报销审批指南</p>
          </div>
          <div class="quick-link-card" @click="showContactModal = true">
            <div class="quick-link-icon" style="background: rgba(161, 167, 193, 0.12); color: var(--lavender);">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <h4>联系客服</h4>
            <p>获取专业帮助支持</p>
          </div>
        </div>
      </div>

      <div class="help-content">
        <div class="category-tabs">
          <button class="cat-tab" :class="{ active: activeCategory === cat.id }" v-for="cat in categories" :key="cat.id" @click="activeCategory = cat.id">
            {{ cat.name }}
          </button>
        </div>

        <div class="faq-list">
          <div class="faq-item" v-for="faq in filteredFaqs" :key="faq.id" @click="toggleFaq(faq.id)">
            <div class="faq-question">
              <span class="faq-tag" :class="'tag-' + faq.category">{{ getCategoryName(faq.category) }}</span>
              <span class="faq-text">{{ faq.question }}</span>
              <svg class="faq-chevron" :class="{ open: openFaqs.includes(faq.id) }" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </div>
            <Transition name="expand">
              <div v-if="openFaqs.includes(faq.id)" class="faq-answer">
                <p>{{ faq.answer }}</p>
              </div>
            </Transition>
          </div>
        </div>
      </div>

      <section class="video-section">
        <h2 class="section-title">视频教程</h2>
        <div class="video-grid">
          <div class="video-card" v-for="video in videos" :key="video.id">
            <div class="video-thumbnail">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <polygon points="10 8 16 12 10 16 10 8" fill="currentColor"/>
              </svg>
              <span class="video-duration">{{ video.duration }}</span>
            </div>
            <div class="video-info">
              <h4>{{ video.title }}</h4>
              <p>{{ video.description }}</p>
            </div>
          </div>
        </div>
      </section>
    </main>

    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showContactModal" class="modal-overlay" @click.self="showContactModal = false">
          <div class="modal-content contact-modal">
            <div class="modal-header">
              <h3 class="modal-title">联系客服</h3>
              <button class="modal-close" @click="showContactModal = false">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div class="contact-body">
              <div class="contact-option">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" stroke-width="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                <div>
                  <h4>在线客服</h4>
                  <p>工作日 9:00-18:00 在线答疑</p>
                </div>
              </div>
              <div class="contact-option">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <div>
                  <h4>电话支持</h4>
                  <p>400-888-9999（工作日 8:30-17:30）</p>
                </div>
              </div>
              <div class="contact-option">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--warning)" stroke-width="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <div>
                  <h4>邮件反馈</h4>
                  <p>support@hrsystem.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import UserMenu from './UserMenu.vue'
import { useUserStore } from '../stores/user'

const router = useRouter()
const userStore = useUserStore()

const handleMenuToggle = (isOpen) => {
  console.log('用户菜单状态:', isOpen ? '打开' : '关闭')
}

const handleLogout = () => {
  userStore.logout()
  router.push('/login')
}

const searchQuery = ref('')
const activeCategory = ref('all')
const openFaqs = ref([])
const showContactModal = ref(false)

const categories = [
  { id: 'all', name: '全部' },
  { id: 'getting-started', name: '新手入门' },
  { id: 'employee', name: '员工管理' },
  { id: 'attendance', name: '考勤管理' },
  { id: 'approval', name: '审批流程' },
  { id: 'system', name: '系统相关' }
]

const faqList = ref([
  { id: 1, category: 'getting-started', question: '如何登录系统？', answer: '使用公司分配的邮箱和密码在登录页面输入即可。首次登录建议修改初始密码。如忘记密码可点击"忘记密码"链接进行找回。' },
  { id: 2, category: 'getting-started', question: '如何修改个人信息？', answer: '登录后点击右上角用户头像，选择"个人设置"即可修改姓名、联系方式、头像等信息。部分信息修改需管理员审批。' },
  { id: 3, category: 'employee', question: '如何添加新员工？', answer: '进入"员工管理"页面，点击"添加员工"按钮，填写员工基本信息、部门、职位、薪资等，保存后新员工即录入系统。' },
  { id: 4, category: 'employee', question: '如何批量导入员工数据？', answer: '在员工管理页面点击"导入数据"，下载Excel模板，填写数据后上传。系统会自动校验数据格式并提示错误信息。' },
  { id: 5, category: 'attendance', question: '如何申请请假？', answer: '在首页快捷服务中点击"请假申请"，或在考勤管理页面选择请假类型，填写请假日期、类型和事由，提交后等待审批。' },
  { id: 6, category: 'attendance', question: '忘记打卡怎么办？', answer: '在考勤管理页面点击"手动补卡"，选择日期和补卡时间，填写补卡原因后提交，由部门主管审批通过后生效。' },
  { id: 7, category: 'approval', question: '如何提交报销申请？', answer: '在审批流程页面点击"新建申请"，选择"报销申请"类型，填写报销事由、金额，上传发票照片后提交。' },
  { id: 8, category: 'approval', question: '审批流程是怎样的？', answer: '普通申请流程：提交 → 部门经理审批 → 人力资源审核 → 完成。金额超过10000元的报销需额外经过总经理审批。' },
  { id: 9, category: 'system', question: '系统支持哪些浏览器？', answer: '推荐使用 Chrome 90+、Firefox 88+、Edge 90+ 或 Safari 14+。系统不支持 IE 浏览器。' },
  { id: 10, category: 'system', question: '数据安全性如何保障？', answer: '系统采用 HTTPS 加密传输，数据定期备份，敏感信息加密存储。所有操作均有日志记录，确保数据安全和可追溯。' }
])

const videos = ref([
  { id: 1, title: '系统快速入门教程', description: '10分钟了解系统核心功能', duration: '10:24' },
  { id: 2, title: '员工管理操作指南', description: '如何高效管理员工信息', duration: '8:15' },
  { id: 3, title: '考勤与审批流程', description: '请假、报销操作演示', duration: '12:30' },
  { id: 4, title: '薪酬管理入门', description: '薪资核算与发放流程', duration: '9:45' }
])

const filteredFaqs = computed(() => {
  let result = faqList.value
  if (activeCategory.value !== 'all') {
    result = result.filter(f => f.category === activeCategory.value)
  }
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(f => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q))
  }
  return result
})

const getCategoryName = (catId) => {
  const cat = categories.find(c => c.id === catId)
  return cat ? cat.name : ''
}

const toggleFaq = (id) => {
  const idx = openFaqs.value.indexOf(id)
  if (idx > -1) openFaqs.value.splice(idx, 1)
  else openFaqs.value.push(id)
}

const filterContent = () => {
  // auto-filtered by computed
}
</script>

<style scoped>
.help-container {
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
  max-width: 1000px;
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

.search-hero {
  position: relative;
  margin-bottom: 32px;
}

.search-hero svg {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-tertiary);
}

.hero-input {
  width: 100%;
  padding: 14px 16px 14px 48px;
  font-size: 15px;
  color: var(--text-primary);
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  outline: none;
  transition: all 0.2s ease;
  font-family: inherit;
}

.hero-input:focus {
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 3px var(--accent-muted);
}

.hero-input::placeholder {
  color: var(--text-tertiary);
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.quick-links {
  margin-bottom: 32px;
}

.quick-links-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.quick-link-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  padding: 20px;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: center;
}

.quick-link-card:hover {
  border-color: var(--accent-primary);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.quick-link-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  margin: 0 auto 12px;
}

.quick-link-card h4 {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.quick-link-card p {
  font-size: 12px;
  color: var(--text-secondary);
}

.help-content {
  margin-bottom: 32px;
}

.category-tabs {
  display: flex;
  gap: 4px;
  margin-bottom: 16px;
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-md);
  padding: 4px;
  width: fit-content;
}

.cat-tab {
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-secondary);
  background: transparent;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.15s ease;
  font-family: inherit;
}

.cat-tab:hover {
  color: var(--text-primary);
}

.cat-tab.active {
  background: var(--accent-muted);
  color: var(--text-primary);
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.faq-item {
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  transition: all 0.15s ease;
}

.faq-item:hover {
  border-color: var(--border-secondary);
}

.faq-question {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  font-size: 13px;
  color: var(--text-primary);
  font-weight: 500;
}

.faq-tag {
  font-size: 10px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 4px;
  white-space: nowrap;
  flex-shrink: 0;
}

.tag-getting-started { background: rgba(94, 106, 210, 0.12); color: var(--accent-primary); }
.tag-employee { background: rgba(62, 207, 142, 0.12); color: var(--success); }
.tag-attendance { background: rgba(245, 165, 36, 0.12); color: var(--warning); }
.tag-approval { background: rgba(139, 92, 246, 0.12); color: #8B5CF6; }
.tag-system { background: rgba(161, 167, 193, 0.12); color: var(--lavender); }

.faq-text {
  flex: 1;
}

.faq-chevron {
  transition: transform 0.2s ease;
  color: var(--text-tertiary);
  flex-shrink: 0;
}

.faq-chevron.open {
  transform: rotate(180deg);
}

.faq-answer {
  padding: 0 16px 14px 42px;
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.expand-enter-active,
.expand-leave-active {
  transition: all 0.2s ease;
}

.expand-enter-from,
.expand-leave-to {
  opacity: 0;
  max-height: 0;
}

.video-section {
  margin-bottom: 32px;
}

.video-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.video-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  transition: all 0.15s ease;
}

.video-card:hover {
  border-color: var(--accent-primary);
}

.video-thumbnail {
  height: 100px;
  background: linear-gradient(135deg, var(--bg-surface-hover), var(--bg-primary));
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-tertiary);
  position: relative;
}

.video-duration {
  position: absolute;
  bottom: 8px;
  right: 8px;
  font-size: 11px;
  font-weight: 500;
  padding: 2px 6px;
  background: rgba(0,0,0,0.7);
  border-radius: 4px;
  color: white;
}

.video-info {
  padding: 12px;
}

.video-info h4 {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.video-info p {
  font-size: 12px;
  color: var(--text-secondary);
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
  width: 480px;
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

.contact-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.contact-option {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: var(--bg-primary);
  border-radius: var(--radius-md);
}

.contact-option h4 {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.contact-option p {
  font-size: 12px;
  color: var(--text-secondary);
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
  
  .quick-links-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }
  
  .video-grid {
    grid-template-columns: 1fr;
    gap: 8px;
  }
  
  .category-tabs {
    overflow-x: auto;
    width: 100%;
    gap: 4px;
  }
  
  .category-tab {
    padding: 8px 12px;
    font-size: 12px;
    white-space: nowrap;
  }
  
  .faq-item {
    padding: 12px;
  }
}
</style>
