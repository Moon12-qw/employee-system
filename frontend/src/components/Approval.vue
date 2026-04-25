<template>
  <div class="approvals-container">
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
          <router-link to="/approval" class="nav-item active">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
            </svg>
            <span>审批流程</span>
            <span class="nav-badge badge-warning">{{ pendingCount }}</span>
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
          <h1 class="page-title">审批流程</h1>
          <p class="page-subtitle">处理员工的请假、加班、调薪等申请</p>
        </div>
        <div class="page-actions">
          <button class="btn-secondary" @click="showExportModal = true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            导出
          </button>
        </div>
      </header>

      <div class="toolbar">
        <div class="search-box">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="搜索审批单..."
            class="search-input"
          />
        </div>

        <div class="filter-group">
          <select v-model="typeFilter" class="filter-select">
            <option value="">所有类型</option>
            <option value="leave">请假</option>
            <option value="expense">报销</option>
            <option value="salary">调薪</option>
            <option value="resign">离职</option>
            <option value="overtime">加班</option>
          </select>

          <select v-model="departmentFilter" class="filter-select">
            <option value="">所有部门</option>
            <option value="技术部">技术部</option>
            <option value="市场部">市场部</option>
            <option value="人力资源部">人力资源部</option>
            <option value="财务部">财务部</option>
            <option value="产品部">产品部</option>
          </select>
        </div>
      </div>

      <div class="approval-tabs">
        <button
          v-for="tab in [{key:'all',label:'全部',count:totalCount},{key:'pending',label:'待审批',count:pendingCount},{key:'approved',label:'已通过',count:approvedCount},{key:'rejected',label:'已驳回',count:rejectedCount}]"
          :key="tab.key"
          class="tab-btn"
          :class="{ active: activeTab === tab.key }"
          @click="activeTab = tab.key"
        >
          {{ tab.label }} <span class="tab-count">{{ tab.count }}</span>
        </button>
      </div>

      <div class="approval-cards">
        <div v-for="item in paginatedApprovals" :key="item.id" class="approval-card" :class="'card-' + item.status">
          <div class="card-top">
            <div class="card-header">
              <div class="card-avatar" :style="{ background: getAvatarColor(item.applicant) }">
                {{ item.applicant.charAt(0) }}
              </div>
              <div class="card-info">
                <h4 class="card-title">{{ item.title }}</h4>
                <p class="card-subtitle">
                  <span class="applicant-name">{{ item.applicant }}</span>
                  <span class="department-tag" :class="'dept-' + (item.department ? getDeptClass(item.department) : '')">{{ item.department }}</span>
                </p>
              </div>
              <span class="status-badge" :class="'badge-' + item.status">{{ getStatusText(item.status) }}</span>
            </div>
            <div class="card-body">
              <p class="card-description">{{ item.description }}</p>
              <div v-if="item.details && Object.keys(item.details).length" class="card-details-grid">
                <div v-for="(val, key) in item.details" :key="key" class="detail-row">
                  <span class="detail-label">{{ key }}</span>
                  <span class="detail-value">{{ val }}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="card-footer">
            <div class="card-meta">
              <span class="apply-date">申请日期：{{ item.applyDate }}</span>
              <span v-if="item.processTime" class="process-time">处理时间：{{ item.processTime }}</span>
            </div>
            <div v-if="item.status === 'pending'" class="card-actions">
              <button class="btn-reject" @click="rejectApproval(item)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
                驳回
              </button>
              <button class="btn-approve" @click="approveApprovalAction(item)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                通过
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="pagination">
        <button class="page-btn" :disabled="currentPage === 1" @click="currentPage--">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <span class="page-info">第 {{ currentPage }} / {{ totalPages }} 页</span>
        <button class="page-btn" :disabled="currentPage === totalPages" @click="currentPage++">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>
    </main>

    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showRejectModal" class="modal-overlay" @click.self="showRejectModal = false">
          <div class="modal-content reject-modal">
            <div class="modal-header">
              <h3 class="modal-title">驳回审批</h3>
              <button class="modal-close" @click="showRejectModal = false">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div class="modal-body">
              <p class="modal-desc">确定要驳回 <strong>{{ currentApproval?.applicant }}</strong> 的 <strong>{{ currentApproval?.title }}</strong> 吗？</p>
              <div class="form-group">
                <label class="form-label">驳回原因</label>
                <textarea v-model="rejectReason" class="form-textarea" rows="4" placeholder="请输入驳回原因..."></textarea>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn-modal-cancel" @click="showRejectModal = false">取消</button>
              <button class="btn-modal-confirm" @click="confirmReject">确认驳回</button>
            </div>
          </div>
        </div>
      </Transition>

      <Transition name="fade">
        <div v-if="showApproveModal" class="modal-overlay" @click.self="showApproveModal = false">
          <div class="modal-content approve-modal">
            <div class="modal-header">
              <h3 class="modal-title">通过审批</h3>
              <button class="modal-close" @click="showApproveModal = false">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div class="modal-body">
              <p class="modal-desc">确定要通过 <strong>{{ currentApproval?.applicant }}</strong> 的 <strong>{{ currentApproval?.title }}</strong> 吗？</p>
              <div class="form-group">
                <label class="form-label">审批备注（可选）</label>
                <textarea v-model="approveComment" class="form-textarea" rows="4" placeholder="请输入审批备注..."></textarea>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn-modal-cancel" @click="showApproveModal = false">取消</button>
              <button class="btn-modal-confirm approve" @click="confirmApprove">确认通过</button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import UserMenu from './UserMenu.vue'
import { useUserStore } from '../stores/user'
import { getApprovals, approveApproval as apiApprove, cancelApproval } from '../api/approvals'
import { getStatistics } from '../api/statistics'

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
const typeFilter = ref('')
const departmentFilter = ref('')
const activeTab = ref('all')
const currentPage = ref(1)
const pageSize = ref(6)
const showExportModal = ref(false)
const showRejectModal = ref(false)
const showApproveModal = ref(false)
const currentApproval = ref(null)
const rejectReason = ref('')
const approveComment = ref('')

const approvalRecords = ref([])
const isLoading = ref(false)
const mobileMenuOpen = ref(false)

const loadApprovals = async () => {
  try {
    isLoading.value = true
    const res = await getApprovals({
      page: currentPage.value,
      limit: pageSize.value,
      status: activeTab.value !== 'all' ? activeTab.value : undefined,
      approval_type: typeFilter.value || undefined
    })
    approvalRecords.value = (res.data.approvals || []).map(item => {
      const typeMap = {
        leave: '请假', expense: '报销', salary: '调薪',
        resign: '离职', overtime: '加班', other: '其他'
      }
      const titlePrefix = typeMap[item.type] || '审批'
      return {
        id: item.id,
        title: `${titlePrefix} - ${item.title || ''}`,
        applicant: item.applicant_name || '未知',
        department: item.department_name || '未分配',
        type: item.type,
        status: item.status,
        applyDate: item.created_at?.split('T')[0] || '-',
        description: item.description || '',
        details: {},
        processTime: item.updated_at ? item.updated_at.split('T')[0] : ''
      }
    })
  } catch (error) {
    console.error('加载审批记录失败:', error)
  } finally {
    isLoading.value = false
  }
}

watch([currentPage, pageSize, activeTab, typeFilter], () => {
  loadApprovals()
})

const filteredApprovals = computed(() => {
  let result = approvalRecords.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(item =>
      item.applicant.toLowerCase().includes(query) ||
      item.title.toLowerCase().includes(query) ||
      item.department.toLowerCase().includes(query)
    )
  }

  if (typeFilter.value) {
    result = result.filter(item => item.type === typeFilter.value)
  }

  if (departmentFilter.value) {
    result = result.filter(item => item.department === departmentFilter.value)
  }

  return result
})

const totalPages = computed(() => Math.ceil(filteredApprovals.value.length / pageSize.value))

const paginatedApprovals = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredApprovals.value.slice(start, start + pageSize.value)
})

const hasActiveFilters = computed(() => {
  return searchQuery.value || typeFilter.value || departmentFilter.value
})

const pendingCount = computed(() => approvalRecords.value.filter(r => r.status === 'pending').length)
const approvedCount = computed(() => approvalRecords.value.filter(r => r.status === 'approved').length)
const rejectedCount = computed(() => approvalRecords.value.filter(r => r.status === 'rejected').length)
const totalCount = computed(() => approvalRecords.value.length)

const getAvatarColor = (name) => {
  const colors = ['#5E6AD2', '#3ECF8E', '#F5A524', '#F25A5A', '#A1A7C1', '#8B5CF6', '#EC4899']
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return colors[Math.abs(hash) % colors.length]
}

const getDeptClass = (dept) => {
  const map = { '技术部': 'tech', '市场部': 'market', '人力资源部': 'hr', '财务部': 'finance', '产品部': 'product' }
  return map[dept] || ''
}

const getTypeText = (type) => {
  const map = { leave: '请假', expense: '报销', salary: '调薪', resign: '离职', overtime: '加班' }
  return map[type] || type
}

const getStatusText = (status) => {
  const map = { pending: '待审批', approved: '已通过', rejected: '已驳回' }
  return map[status] || status
}

const resetFilters = () => {
  searchQuery.value = ''
  typeFilter.value = ''
  departmentFilter.value = ''
  currentPage.value = 1
}

const rejectApproval = (item) => {
  currentApproval.value = item
  rejectReason.value = ''
  showRejectModal.value = true
}

const approveApprovalAction = (item) => {
  currentApproval.value = item
  approveComment.value = ''
  showApproveModal.value = true
}

const confirmReject = async () => {
  if (!rejectReason.value.trim()) {
    alert('请输入驳回原因')
    return
  }
  try {
    await cancelApproval(currentApproval.value.id)
    showRejectModal.value = false
    rejectReason.value = ''
    await loadApprovals()
  } catch (error) {
    alert('驳回失败: ' + (error.message || '未知错误'))
  }
}

const confirmApprove = async () => {
  try {
    await apiApprove(currentApproval.value.id, { comment: approveComment.value })
    showApproveModal.value = false
    approveComment.value = ''
    await loadApprovals()
  } catch (error) {
    alert('审批失败: ' + (error.message || '未知错误'))
  }
}

onMounted(() => {
  loadApprovals()
})
</script>

<style scoped>
.approvals-container {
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

.btn-secondary {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-secondary);
  background: transparent;
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s ease;
  font-family: inherit;
}

.btn-secondary:hover {
  background: var(--bg-surface-hover);
  border-color: var(--text-tertiary);
  color: var(--text-primary);
}

.toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.search-box {
  flex: 1;
  min-width: 250px;
  position: relative;
}

.search-box svg {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-tertiary);
}

.search-input {
  width: 100%;
  padding: 10px 14px 10px 36px;
  font-size: 13px;
  color: var(--text-primary);
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-md);
  outline: none;
  transition: all 0.2s ease;
  font-family: inherit;
}

.search-input:focus {
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 2px var(--accent-muted);
}

.filter-group {
  display: flex;
  gap: 8px;
  align-items: center;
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

.approval-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  border-bottom: 1px solid var(--border-primary);
  padding-bottom: 0;
}

.tab-btn {
  padding: 10px 16px;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-secondary);
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  transition: all 0.15s ease;
  font-family: inherit;
  display: flex;
  align-items: center;
  gap: 6px;
}

.tab-btn:hover {
  color: var(--text-primary);
}

.tab-btn.active {
  color: var(--accent-primary);
  border-bottom-color: var(--accent-primary);
}

.tab-count {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 10px;
  background: var(--bg-surface-hover);
  color: var(--text-secondary);
}

.tab-btn.active .tab-count {
  background: var(--accent-muted);
  color: var(--accent-primary);
}

.approval-cards {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.approval-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  padding: 16px;
  transition: all 0.2s ease;
}

.approval-card:hover {
  border-color: var(--accent-primary);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.card-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 600;
  color: white;
  flex-shrink: 0;
}

.card-info {
  flex: 1;
  min-width: 0;
}

.card-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.card-subtitle {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--text-secondary);
}

.applicant-name {
  font-weight: 500;
}

.status-badge {
  font-size: 11px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 12px;
  white-space: nowrap;
}

.badge-pending {
  background: rgba(245, 165, 36, 0.12);
  color: var(--warning);
}

.badge-approved {
  background: rgba(62, 207, 142, 0.12);
  color: var(--success);
}

.badge-rejected {
  background: rgba(242, 90, 90, 0.12);
  color: var(--error);
}

.card-description {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.5;
  margin-bottom: 12px;
}

.card-details-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 8px;
  margin-top: 12px;
}

.detail-row {
  display: flex;
  flex-direction: column;
  padding: 8px;
  background: var(--bg-primary);
  border-radius: var(--radius-sm);
}

.detail-label {
  font-size: 11px;
  color: var(--text-tertiary);
  margin-bottom: 2px;
}

.detail-value {
  font-size: 13px;
  color: var(--text-primary);
  font-weight: 500;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid var(--border-secondary);
}

.card-meta {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: var(--text-tertiary);
}

.card-actions {
  display: flex;
  gap: 8px;
}

.btn-reject,
.btn-approve {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 500;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.15s ease;
  font-family: inherit;
}

.btn-reject {
  color: var(--error);
  background: rgba(242, 90, 90, 0.1);
}

.btn-reject:hover {
  background: rgba(242, 90, 90, 0.2);
}

.btn-approve {
  color: var(--success);
  background: rgba(62, 207, 142, 0.1);
}

.btn-approve:hover {
  background: rgba(62, 207, 142, 0.2);
}

.department-tag {
  font-size: 12px;
  font-weight: 500;
  padding: 2px 8px;
  border-radius: 4px;
}

.dept-tech { background: rgba(94, 106, 210, 0.12); color: var(--accent-primary); }
.dept-market { background: rgba(236, 72, 153, 0.12); color: #EC4899; }
.dept-hr { background: rgba(62, 207, 142, 0.12); color: var(--success); }
.dept-finance { background: rgba(245, 165, 36, 0.12); color: var(--warning); }
.dept-product { background: rgba(161, 167, 193, 0.12); color: var(--lavender); }

.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-top: 20px;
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
  max-height: 90vh;
  overflow-y: auto;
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

.modal-body {
  padding: 20px;
}

.modal-desc {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 16px;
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

.form-textarea {
  padding: 10px 14px;
  font-size: 13px;
  color: var(--text-primary);
  background: var(--bg-primary);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-md);
  outline: none;
  transition: all 0.2s ease;
  font-family: inherit;
  resize: vertical;
}

.form-textarea:focus {
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 2px var(--accent-muted);
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 16px 20px;
  border-top: 1px solid var(--border-primary);
}

.btn-modal-cancel,
.btn-modal-confirm {
  padding: 10px 16px;
  font-size: 13px;
  font-weight: 500;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s ease;
  font-family: inherit;
  border: none;
}

.btn-modal-cancel {
  color: var(--text-secondary);
  background: var(--bg-surface-hover);
}

.btn-modal-cancel:hover {
  color: var(--text-primary);
}

.btn-modal-confirm {
  color: white;
  background: var(--error);
}

.btn-modal-confirm:hover {
  background: #DC2626;
}

.btn-modal-confirm.approve {
  background: var(--success);
}

.btn-modal-confirm.approve:hover {
  background: #059669;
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
  
  .toolbar {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }
  
  .approval-cards {
    grid-template-columns: 1fr;
    gap: 8px;
  }
  
  .modal-content {
    width: 95vw;
    margin: 0 10px;
    max-height: 90vh;
    overflow-y: auto;
  }
  
  .modal-actions {
    flex-direction: column;
  }
  
  .modal-actions .btn-primary,
  .modal-actions .btn-secondary {
    width: 100%;
    justify-content: center;
  }
}
</style>
