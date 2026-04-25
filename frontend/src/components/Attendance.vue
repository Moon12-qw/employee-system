<template>
  <div class="attendance-container">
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
            <span class="nav-badge">{{ totalEmployees.toLocaleString() }}</span>
          </router-link>
          <router-link to="/attendance" class="nav-item active">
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
          <h1 class="page-title">考勤管理</h1>
          <p class="page-subtitle">查看和管理员工考勤记录，包括打卡时间、工作时长等</p>
        </div>
        <div class="page-actions">
          <button class="btn-secondary" @click="showManualCheckModal = true">手动补卡</button>
          <button class="btn-secondary">导出</button>
        </div>
      </header>

      <div class="stats-row">
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(62, 207, 142, 0.12); color: var(--success);">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ statistics.attendanceRate || 0 }}%</span>
            <span class="stat-label">今日出勤</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(245, 165, 36, 0.12); color: var(--warning);">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ statistics.lateCount || 0 }}</span>
            <span class="stat-label">迟到人数</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(94, 106, 210, 0.12); color: var(--accent-primary);">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ statistics.avgWorkHours || 0 }}h</span>
            <span class="stat-label">平均工时</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(242, 90, 90, 0.12); color: var(--error);">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="15" y1="9" x2="9" y2="15"/>
              <line x1="9" y1="9" x2="15" y2="15"/>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ statistics.absentCount || 0 }}</span>
            <span class="stat-label">缺勤人数</span>
          </div>
        </div>
      </div>

      <div class="toolbar">
        <div class="search-box">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="搜索员工姓名、工号..."
            class="search-input"
          />
        </div>
        <div class="filter-group">
          <select v-model="statusFilter" class="filter-select">
            <option value="">所有状态</option>
            <option value="normal">正常</option>
            <option value="late">迟到</option>
            <option value="early">早退</option>
            <option value="absent">缺勤</option>
          </select>
          <input v-model="dateFilter" type="date" class="filter-select" />
        </div>
      </div>

      <div class="table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>员工</th>
              <th>部门</th>
              <th>日期</th>
              <th>上班时间</th>
              <th>下班时间</th>
              <th>工时</th>
              <th>状态</th>
              <th>备注</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in paginatedRecords" :key="item.id">
              <td>
                <div class="table-user">
                  <div class="table-avatar" :style="{ background: getAvatarColor(item.name) }">
                    {{ item.name.charAt(0) }}
                  </div>
                  <div>
                    <span class="table-name">{{ item.name }}</span>
                    <span class="table-id">{{ item.employeeId }}</span>
                  </div>
                </div>
              </td>
              <td>{{ item.department }}</td>
              <td>{{ item.date }}</td>
              <td>{{ item.checkIn }}</td>
              <td>{{ item.checkOut }}</td>
              <td>{{ item.workHours }}h</td>
              <td>
                <span :class="['status-tag', `tag-${item.status}`]">{{ getStatusText(item.status) }}</span>
              </td>
              <td class="remark-cell">{{ item.remark || '-' }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="pagination">
        <button class="page-btn" :disabled="currentPage <= 1" @click="currentPage--">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <span class="page-info">第 {{ currentPage }} / {{ totalPages }} 页</span>
        <button class="page-btn" :disabled="currentPage >= totalPages" @click="currentPage++">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>

      <!-- 手动补卡弹窗 -->
      <div v-if="showManualCheckModal" class="modal-overlay" @click.self="showManualCheckModal = false">
        <div class="modal">
          <div class="modal-header">
            <h3>手动补卡</h3>
            <button class="modal-close" @click="showManualCheckModal = false">×</button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label>员工</label>
              <input v-model="manualForm.employeeId" placeholder="输入员工ID" />
            </div>
            <div class="form-group">
              <label>日期</label>
              <input v-model="manualForm.date" type="date" />
            </div>
            <div class="form-group">
              <label>上班时间</label>
              <input v-model="manualForm.checkIn" type="time" />
            </div>
            <div class="form-group">
              <label>下班时间</label>
              <input v-model="manualForm.checkOut" type="time" />
            </div>
            <div class="form-group">
              <label>备注</label>
              <textarea v-model="manualForm.remark" placeholder="请输入备注"></textarea>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-secondary" @click="showManualCheckModal = false">取消</button>
            <button class="btn-primary" @click="submitManualCheck">确认补卡</button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import UserMenu from './UserMenu.vue'
import { useUserStore } from '../stores/user'
import { getAttendanceRecords, updateAttendanceRecord } from '../api/attendance'
import { getStatistics } from '../api/statistics'

const router = useRouter()
const userStore = useUserStore()

const totalEmployees = ref(0)
const pendingApprovals = ref(0)

const searchQuery = ref('')
const statusFilter = ref('')
const dateFilter = ref('')
const currentPage = ref(1)
const pageSize = ref(8)
const showManualCheckModal = ref(false)

const manualForm = ref({
  employeeId: '',
  date: '',
  checkIn: '',
  checkOut: '',
  remark: ''
})

const attendanceRecords = ref([])
const isLoading = ref(false)
const mobileMenuOpen = ref(false)
const statistics = ref({
  attendanceRate: 0,
  lateCount: 0,
  avgWorkHours: 0,
  absentCount: 0
})

const handleMenuToggle = (isOpen) => {}

const loadAttendance = async () => {
  try {
    isLoading.value = true
    const res = await getAttendanceRecords({
      page: currentPage.value,
      limit: pageSize.value,
      status: statusFilter.value || undefined,
      date: dateFilter.value || undefined
    })
    const records = res.data?.records || []
    attendanceRecords.value = records.map(record => {
      const formatTime = (datetime) => {
        if (!datetime) return '—'
        return datetime.split(' ')[1]?.substring(0, 5) || '—'
      }
      return {
        id: record.id,
        employeeId: record.employee_no || `EMP${record.employee_id}`,
        name: `${record.first_name || ''}${record.last_name || ''}` || '未知',
        department: record.department_name || '未分配',
        date: record.date,
        checkIn: formatTime(record.check_in_time),
        checkOut: formatTime(record.check_out_time),
        workHours: parseFloat(record.work_hours) || 0,
        status: record.status || 'normal',
        remark: record.remark || ''
      }
    })
  } catch (error) {
    console.error('加载考勤记录失败:', error)
  } finally {
    isLoading.value = false
  }
}

const loadStatistics = async () => {
  try {
    const res = await getStatistics()
    statistics.value = {
      attendanceRate: res.data?.attendanceRate || 0,
      lateCount: res.data?.lateCount || 0,
      avgWorkHours: res.data?.avgWorkHours || 0,
      absentCount: res.data?.absentCount || 0
    }
    totalEmployees.value = res.data?.totalEmployees || 0
    pendingApprovals.value = res.data?.pendingApprovals || 0
  } catch (error) {
    console.error('加载统计数据失败:', error)
    statistics.value = {
      attendanceRate: 0,
      lateCount: 0,
      avgWorkHours: 0,
      absentCount: 0
    }
    totalEmployees.value = 0
    pendingApprovals.value = 0
  }
}

onMounted(() => {
  loadAttendance()
  loadStatistics()
})

const filteredRecords = computed(() => {
  let result = attendanceRecords.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(item =>
      item.name.toLowerCase().includes(query) ||
      item.employeeId.toLowerCase().includes(query)
    )
  }

  return result
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredRecords.value.length / pageSize.value)))
const paginatedRecords = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredRecords.value.slice(start, start + pageSize.value)
})

const getStatusText = (status) => {
  const map = { normal: '正常', late: '迟到', early: '早退', absent: '缺勤' }
  return map[status] || status
}

const getAvatarColor = (name) => {
  const colors = ['#3A82F2', '#3ECF8E', '#F5A524', '#F25A5A', '#8B5CF6', '#EC4899']
  const index = name.charCodeAt(0) % colors.length
  return colors[index]
}

const handleLogout = () => {
  userStore.logout()
  router.push('/login')
}

const submitManualCheck = async () => {
  try {
    const record = attendanceRecords.value.find(r => r.employeeId === manualForm.value.employeeId)
    if (!record) {
      alert('未找到该员工记录')
      return
    }
    await updateAttendanceRecord(record.id, {
      check_in_time: manualForm.value.checkIn ? `${manualForm.value.date} ${manualForm.value.checkIn}:00` : undefined,
      check_out_time: manualForm.value.checkOut ? `${manualForm.value.date} ${manualForm.value.checkOut}:00` : undefined,
      remark: manualForm.value.remark
    })
    showManualCheckModal.value = false
    await loadAttendance()
  } catch (error) {
    alert('补卡失败: ' + (error.message || '未知错误'))
  }
}

onMounted(() => {
  loadAttendance()
})
</script>

<style scoped>
.attendance-container {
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

.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 20px;
}

.stat-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: all 0.2s ease;
}

.stat-card:hover {
  border-color: var(--accent-primary);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.stat-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  flex-shrink: 0;
}

.stat-info {
  flex: 1;
}

.stat-label {
  font-size: 12px;
  color: var(--text-secondary);
}

.stat-value {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: -0.5px;
  line-height: 1.2;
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

.search-input::placeholder {
  color: var(--text-tertiary);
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

.filter-select:focus {
  border-color: var(--accent-primary);
}

.table-container {
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table th {
  padding: 12px 16px;
  font-size: 12px;
  font-weight: 500;
  color: var(--text-tertiary);
  text-align: left;
  border-bottom: 1px solid var(--border-primary);
  background: var(--bg-primary);
  text-transform: uppercase;
  letter-spacing: 0.3px;
  position: relative;
  white-space: nowrap;
}

.data-table th span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.data-table td {
  padding: 12px 16px;
  font-size: 13px;
  color: var(--text-secondary);
  white-space: nowrap;
}

.data-table tbody tr:last-child td {
  border-bottom: none;
}

.data-table tbody tr:hover {
  background: var(--bg-surface-hover);
}

.table-user {
  display: flex;
  align-items: center;
  gap: 10px;
}

.table-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
  color: white;
  flex-shrink: 0;
}

.table-name {
  display: block;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-primary);
}

.table-id {
  display: block;
  font-size: 11px;
  color: var(--text-tertiary);
}

.status-tag {
  font-size: 11px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 10px;
  white-space: nowrap;
  display: inline-block;
}

.tag-normal {
  background: rgba(62, 207, 142, 0.12);
  color: var(--success);
}

.tag-late {
  background: rgba(245, 165, 36, 0.12);
  color: var(--warning);
}

.tag-early {
  background: rgba(245, 165, 36, 0.12);
  color: var(--warning);
}

.tag-absent {
  background: rgba(242, 90, 90, 0.12);
  color: var(--error);
}

.remark-cell {
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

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
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
}

.modal {
  background: var(--bg-surface);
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

.modal-header h3 {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.modal-close {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: var(--text-tertiary);
  background: none;
  border: none;
  cursor: pointer;
  border-radius: var(--radius-sm);
}

.modal-close:hover {
  background: var(--bg-surface-hover);
  color: var(--text-primary);
}

.modal-body {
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

.form-group label {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-secondary);
}

.form-group input,
.form-group textarea {
  padding: 10px 12px;
  font-size: 13px;
  background: var(--bg-primary);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  outline: none;
}

.form-group input:focus,
.form-group textarea:focus {
  border-color: var(--accent-primary);
}

.form-group textarea {
  resize: vertical;
  min-height: 80px;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 16px 20px;
  border-top: 1px solid var(--border-primary);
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

@media (max-width: 1200px) {
  .stats-row {
    grid-template-columns: repeat(2, 1fr);
  }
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
  
  .filter-group {
    flex-wrap: wrap;
  }
  
  .stats-row {
    grid-template-columns: 1fr;
    gap: 8px;
  }
  
  .stat-card {
    padding: 12px;
  }
  
  .stat-value {
    font-size: 20px;
  }
  
  .data-table {
    display: block;
    overflow-x: auto;
  }
  
  .pagination {
    justify-content: center;
  }
  
  .modal-content {
    width: 95vw;
    margin: 0 10px;
    max-height: 90vh;
    overflow-y: auto;
  }
}
</style>
