<template>
  <div class="performance-container">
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
          <router-link to="/attendance" class="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            <span>考勤管理</span>
          </router-link>
          <router-link to="/performance" class="nav-item active">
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
          <h1 class="page-title">绩效评估</h1>
          <p class="page-subtitle">管理员工绩效考核，设定评估标准和目标</p>
        </div>
        <div class="page-actions">
          <button class="btn-secondary" @click="showExportModal = true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            导出报表
          </button>
          <button class="btn-primary" @click="openAddEvaluation">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            新建评估
          </button>
        </div>
      </header>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(94, 106, 210, 0.12); color: var(--accent-primary);">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-value">{{ avgScore || '0' }}</p>
            <p class="stat-label">平均绩效分</p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(62, 207, 142, 0.12); color: var(--success);">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
              <polyline points="17 6 23 6 23 12"/>
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-value">{{ countA || 0 }}</p>
            <p class="stat-label">优秀 (A级)</p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(245, 165, 36, 0.12); color: var(--warning);">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-value">{{ pendingCount || 0 }}</p>
            <p class="stat-label">待评估</p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(242, 90, 90, 0.12); color: var(--error);">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
              <line x1="12" y1="9" x2="12" y2="13"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-value">{{ countD || 0 }}</p>
            <p class="stat-label">需改进 (D级)</p>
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
          <select v-model="periodFilter" class="filter-select">
            <option value="">所有周期</option>
            <option value="2026-Q1">2026年 Q1</option>
            <option value="2025-Q4">2025年 Q4</option>
            <option value="2025-Q3">2025年 Q3</option>
            <option value="2025-Annual">2025年度</option>
          </select>
          <select v-model="departmentFilter" class="filter-select">
            <option value="">所有部门</option>
            <option value="技术部">技术部</option>
            <option value="市场部">市场部</option>
            <option value="人力资源部">人力资源部</option>
            <option value="财务部">财务部</option>
            <option value="产品部">产品部</option>
          </select>
          <select v-model="gradeFilter" class="filter-select">
            <option value="">所有等级</option>
            <option value="A">A - 优秀</option>
            <option value="B">B - 良好</option>
            <option value="C">C - 合格</option>
            <option value="D">D - 需改进</option>
          </select>
          <select v-model="statusFilter" class="filter-select">
            <option value="">所有状态</option>
            <option value="completed">已完成</option>
            <option value="pending">待评估</option>
            <option value="draft">草稿</option>
          </select>
          <button class="btn-icon" @click="resetFilters" :disabled="!hasActiveFilters">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="1 4 1 10 7 10"/>
              <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
            </svg>
          </button>
        </div>
      </div>

      <div class="table-container">
        <table class="performance-table">
          <thead>
            <tr>
              <th class="col-employee">
                <span>员工</span>
              </th>
              <th class="col-department">
                <span>部门</span>
              </th>
              <th class="col-period">
                <span>评估周期</span>
              </th>
              <th class="col-score">
                <span>绩效得分</span>
              </th>
              <th class="col-grade">
                <span>等级</span>
              </th>
              <th class="col-evaluator">
                <span>评估人</span>
              </th>
              <th class="col-status">
                <span>状态</span>
              </th>
              <th class="col-actions">
                <span>操作</span>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="record in paginatedRecords" :key="record.id" class="performance-row">
              <td class="col-employee">
                <div class="employee-cell">
                  <div class="employee-avatar" :style="{ background: getAvatarColor(record.name) }">
                    {{ record.name.charAt(0) }}
                  </div>
                  <div class="employee-info">
                    <span class="employee-name">{{ record.name }}</span>
                    <span class="employee-position">{{ record.position }}</span>
                  </div>
                </div>
              </td>
              <td class="col-department">
                <span class="department-tag" :class="'dept-' + getDeptClass(record.department)">
                  {{ record.department }}
                </span>
              </td>
              <td class="col-period">{{ record.period }}</td>
              <td class="col-score">
                <div class="score-bar">
                  <div class="score-fill" :style="{ width: (record.score / 10 * 100) + '%', background: getScoreColor(record.score) }"></div>
                  <span class="score-value">{{ record.score }}</span>
                </div>
              </td>
              <td class="col-grade">
                <span class="grade-badge" :class="'grade-' + record.grade.toLowerCase()">
                  {{ record.grade }} - {{ getGradeText(record.grade) }}
                </span>
              </td>
              <td class="col-evaluator">{{ record.evaluator }}</td>
              <td class="col-status">
                <span class="status-badge" :class="'status-' + record.status">
                  {{ getStatusText(record.status) }}
                </span>
              </td>
              <td class="col-actions">
                <div class="action-buttons">
                  <button class="action-btn" @click="viewEvaluation(record)" title="查看">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  </button>
                  <button class="action-btn" @click="editEvaluation(record)" title="编辑">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="pagination">
        <button class="page-btn" :disabled="currentPage === 1" @click="currentPage--">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <span class="page-info">第 {{ currentPage }} / {{ totalPages }} 页，共 {{ filteredRecords.length }} 条记录</span>
        <button class="page-btn" :disabled="currentPage === totalPages" @click="currentPage++">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>
    </main>

    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showEvaluationModal" class="modal-overlay" @click.self="showEvaluationModal = false">
          <div class="modal-content evaluation-modal">
            <div class="modal-header">
              <h3 class="modal-title">{{ modalTitle }}</h3>
              <button class="modal-close" @click="showEvaluationModal = false">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            <div v-if="modalMode === 'view'" class="evaluation-detail">
              <div class="detail-header">
                <div class="detail-avatar" :style="{ background: getAvatarColor(currentRecord.name) }">
                  {{ currentRecord.name?.charAt(0) || '' }}
                </div>
                <div class="detail-title">
                  <h2>{{ currentRecord.name || '-' }}</h2>
                  <p>{{ currentRecord.position || '-' }} · {{ currentRecord.department || '-' }}</p>
                </div>
                <span class="grade-badge" :class="'grade-' + (currentRecord.grade || '').toLowerCase()">
                  {{ currentRecord.grade }} - {{ getGradeText(currentRecord.grade) }}
                </span>
              </div>

              <div class="detail-section">
                <h3 class="section-title">评估信息</h3>
                <div class="detail-fields">
                  <div class="field">
                    <span class="field-label">评估周期</span>
                    <span class="field-value">{{ currentRecord.period || '-' }}</span>
                  </div>
                  <div class="field">
                    <span class="field-label">绩效得分</span>
                    <span class="field-value">
                      <span class="score-inline" :style="{ color: getScoreColor(currentRecord.score) }">{{ currentRecord.score || '-' }}</span>
                      <span class="score-max"> / 10</span>
                    </span>
                  </div>
                  <div class="field">
                    <span class="field-label">评估人</span>
                    <span class="field-value">{{ currentRecord.evaluator || '-' }}</span>
                  </div>
                  <div class="field">
                    <span class="field-label">评估日期</span>
                    <span class="field-value">{{ currentRecord.evalDate || '-' }}</span>
                  </div>
                  <div class="field">
                    <span class="field-label">状态</span>
                    <span class="field-value">
                      <span class="status-badge" :class="'status-' + currentRecord.status">
                        {{ getStatusText(currentRecord.status) }}
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              <div class="detail-section">
                <h3 class="section-title">评估维度</h3>
                <div class="dimension-list">
                  <div class="dimension-item" v-for="dim in currentRecord.dimensions" :key="dim.name">
                    <div class="dimension-header">
                      <span class="dimension-name">{{ dim.name }}</span>
                      <span class="dimension-score">{{ dim.score }} / {{ dim.max }}</span>
                    </div>
                    <div class="dimension-bar">
                      <div class="dimension-fill" :style="{ width: (dim.score / dim.max * 100) + '%', background: getScoreColor(dim.score / dim.max * 10) }"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="detail-section" v-if="currentRecord.comment">
                <h3 class="section-title">评语</h3>
                <p class="comment-text">{{ currentRecord.comment }}</p>
              </div>
            </div>

            <form v-else class="evaluation-form" @submit.prevent="saveEvaluation">
              <div class="form-grid">
                <div class="form-group">
                  <label class="form-label">选择员工 *</label>
                  <select v-model="formData.employeeId" class="form-select" required>
                    <option value="">请选择员工</option>
                    <option v-for="emp in employees" :key="emp.id" :value="emp.id">
                      {{ emp.name }}（{{ emp.employeeId }}）
                    </option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">评估周期 *</label>
                  <select v-model="formData.period" class="form-select" required>
                    <option value="">请选择周期</option>
                    <option value="2026-Q1">2026年 Q1</option>
                    <option value="2025-Q4">2025年 Q4</option>
                    <option value="2025-Q3">2025年 Q3</option>
                    <option value="2025-Annual">2025年度</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">评估人 *</label>
                  <input v-model="formData.evaluator" type="text" class="form-input" placeholder="评估人姓名" required />
                </div>
                <div class="form-group">
                  <label class="form-label">评估日期</label>
                  <input v-model="formData.evalDate" type="date" class="form-input" />
                </div>
                <div class="form-group">
                  <label class="form-label">绩效得分 *</label>
                  <input v-model.number="formData.score" type="number" min="0" max="10" step="0.1" class="form-input" placeholder="0-10" required />
                </div>
                <div class="form-group">
                  <label class="form-label">等级</label>
                  <select v-model="formData.grade" class="form-select">
                    <option value="A">A - 优秀</option>
                    <option value="B">B - 良好</option>
                    <option value="C">C - 合格</option>
                    <option value="D">D - 需改进</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">状态</label>
                  <select v-model="formData.status" class="form-select">
                    <option value="completed">已完成</option>
                    <option value="pending">待评估</option>
                    <option value="draft">草稿</option>
                  </select>
                </div>
              </div>
              <div class="form-group full-width">
                <label class="form-label">评语</label>
                <textarea v-model="formData.comment" class="form-textarea" placeholder="请输入评估评语" rows="3"></textarea>
              </div>
              <div class="form-actions">
                <button type="button" class="btn-secondary" @click="showEvaluationModal = false">取消</button>
                <button type="submit" class="btn-primary">保存</button>
              </div>
            </form>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import UserMenu from './UserMenu.vue'
import { useUserStore } from '../stores/user'
import { getPerformanceReviews, createPerformanceReview, updatePerformanceReview, deletePerformanceReview } from '../api/performance'
import { getStatistics } from '../api/statistics'
import { getPerformanceStatistics } from '../api/performance'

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
const periodFilter = ref('')
const departmentFilter = ref('')
const gradeFilter = ref('')
const statusFilter = ref('')
const currentPage = ref(1)
const pageSize = ref(8)
const showExportModal = ref(false)
const showEvaluationModal = ref(false)
const modalMode = ref('view')
const currentRecord = reactive({})
const formData = reactive({
  id: null,
  employeeId: '',
  period: '',
  evaluator: '',
  evalDate: '',
  score: '',
  grade: 'B',
  status: 'pending',
  comment: ''
})

const evaluations = ref([])
const isLoading = ref(false)
const mobileMenuOpen = ref(false)
const totalEmployees = ref(0)
const pendingApprovals = ref(0)
const avgScore = ref(0)
const countA = ref(0)
const countD = ref(0)
const pendingCount = ref(0)

const loadPerformanceStatistics = async () => {
  try {
    const res = await getPerformanceStatistics()
    avgScore.value = res.data?.avg_score ? parseFloat(res.data.avg_score).toFixed(1) : 0
    countA.value = res.data?.count_a || 0
    countD.value = res.data?.count_d || 0
    pendingCount.value = res.data?.total_reviews ? res.data.total_reviews - (res.data?.count_a || 0) - (res.data?.count_b || 0) - (res.data?.count_c || 0) - (res.data?.count_d || 0) : 0
  } catch (error) {
    console.error('加载绩效统计数据失败:', error)
  }
}

const loadStatistics = async () => {
  try {
    const res = await getStatistics()
    totalEmployees.value = res.data?.totalEmployees || 0
    pendingApprovals.value = res.data?.pendingApprovals || 0
  } catch (error) {
    console.error('加载统计数据失败:', error)
  }
}

const loadReviews = async () => {
  try {
    isLoading.value = true
    const res = await getPerformanceReviews({
      page: currentPage.value,
      limit: pageSize.value,
      period: periodFilter.value || undefined,
      status: statusFilter.value || undefined
    })
    evaluations.value = (res.data.reviews || []).map(review => ({
      id: review.id,
      employeeId: review.employee_no || `EMP${review.employee_id}`,
      name: `${review.first_name || ''}${review.last_name || ''}` || '未知',
      department: review.department_name || '未分配',
      position: review.position || '-',
      period: review.period,
      score: parseFloat(review.total_score) || 0,
      grade: review.rating || 'B',
      evaluator: review.reviewer_name || '-',
      evalDate: review.updated_at ? review.updated_at.split('T')[0] : '-',
      status: review.status || 'pending',
      comment: review.manager_evaluation || '',
      dimensions: review.metrics ? review.metrics.map(m => ({ name: m.name, score: parseFloat(m.score) || 0, max: 10 })) : [
        { name: '工作业绩', score: parseFloat(review.total_score) * 0.9 || 0, max: 10 },
        { name: '专业能力', score: parseFloat(review.total_score) * 0.95 || 0, max: 10 },
        { name: '团队协作', score: parseFloat(review.total_score) * 0.88 || 0, max: 10 },
        { name: '创新能力', score: parseFloat(review.total_score) * 0.92 || 0, max: 10 }
      ]
    }))
  } catch (error) {
    console.error('加载绩效评估失败:', error)
  } finally {
    isLoading.value = false
  }
}

watch([currentPage, pageSize, periodFilter, statusFilter], () => {
  loadReviews()
  loadPerformanceStatistics()
})

const employees = ref([])

const filteredRecords = computed(() => {
  let result = evaluations.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(r =>
      r.name.toLowerCase().includes(query) ||
      r.employeeId.toLowerCase().includes(query)
    )
  }

  if (periodFilter.value) {
    result = result.filter(r => r.period === periodFilter.value)
  }

  if (departmentFilter.value) {
    result = result.filter(r => r.department === departmentFilter.value)
  }

  if (gradeFilter.value) {
    result = result.filter(r => r.grade === gradeFilter.value)
  }

  if (statusFilter.value) {
    result = result.filter(r => r.status === statusFilter.value)
  }

  return result
})

const totalPages = computed(() => Math.ceil(filteredRecords.value.length / pageSize.value))

const paginatedRecords = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredRecords.value.slice(start, start + pageSize.value)
})

const hasActiveFilters = computed(() => {
  return searchQuery.value || periodFilter.value || departmentFilter.value || gradeFilter.value || statusFilter.value
})

const modalTitle = computed(() => {
  if (modalMode.value === 'view') return '评估详情'
  if (modalMode.value === 'add') return '新建评估'
  return '编辑评估'
})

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

const getGradeText = (grade) => {
  const map = { A: '优秀', B: '良好', C: '合格', D: '需改进' }
  return map[grade] || grade
}

const getStatusText = (status) => {
  const map = { completed: '已完成', pending: '待评估', draft: '草稿' }
  return map[status] || status
}

const getScoreColor = (score) => {
  if (score >= 8.5) return 'var(--success)'
  if (score >= 7) return 'var(--accent-primary)'
  if (score >= 5.5) return 'var(--warning)'
  return 'var(--error)'
}

const resetFilters = () => {
  searchQuery.value = ''
  periodFilter.value = ''
  departmentFilter.value = ''
  gradeFilter.value = ''
  statusFilter.value = ''
  currentPage.value = 1
}

const viewEvaluation = (record) => {
  Object.assign(currentRecord, record)
  modalMode.value = 'view'
  showEvaluationModal.value = true
}

const editEvaluation = (record) => {
  Object.keys(formData).forEach(key => {
    formData[key] = record[key] || ''
  })
  modalMode.value = 'edit'
  showEvaluationModal.value = true
}

const openAddEvaluation = () => {
  Object.keys(formData).forEach(key => {
    formData[key] = key === 'grade' ? 'B' : key === 'status' ? 'pending' : key === 'evalDate' ? new Date().toISOString().split('T')[0] : ''
  })
  formData.id = null
  modalMode.value = 'add'
  showEvaluationModal.value = true
}

const deleteEval = async (record) => {
  if (confirm(`确定要删除 ${record.name} 的评估记录吗？`)) {
    try {
      await deletePerformanceReview(record.id)
      await loadReviews()
    } catch (error) {
      alert('删除失败: ' + (error.message || '未知错误'))
    }
  }
}

const saveEvaluation = async () => {
  try {
    const data = {
      employee_id: formData.employeeId,
      period: formData.period,
      evaluator_id: 1,
      total_score: formData.score,
      grade: formData.grade,
      status: formData.status,
      comments: formData.comment,
      review_date: formData.evalDate || null
    }

    if (modalMode.value === 'add') {
      await createPerformanceReview(data)
    } else {
      await updatePerformanceReview(formData.id, data)
    }

    showEvaluationModal.value = false
    await loadReviews()
  } catch (error) {
    alert('保存失败: ' + (error.message || '未知错误'))
  }
}

onMounted(() => {
  loadReviews()
  loadStatistics()
  loadPerformanceStatistics()
})
</script>

<style scoped>
.performance-container {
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

.stats-grid {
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

.stat-value {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: -0.5px;
  line-height: 1.2;
}

.stat-label {
  font-size: 12px;
  color: var(--text-secondary);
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
  font-family: inherit;
}

.filter-select:focus {
  border-color: var(--accent-primary);
}

.btn-icon {
  width: 40px;
  height: 40px;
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

.btn-icon:hover:not(:disabled) {
  background: var(--bg-surface-hover);
  color: var(--text-primary);
}

.btn-icon:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.table-container {
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.performance-table {
  width: 100%;
  border-collapse: collapse;
}

.performance-table th {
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
}

.performance-table th span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.col-employee { width: 200px; }
.col-department { width: 120px; }
.col-period { width: 110px; }
.col-score { width: 140px; }
.col-grade { width: 130px; }
.col-evaluator { width: 100px; }
.col-status { width: 90px; }
.col-actions { width: 90px; }

.performance-row {
  border-bottom: 1px solid var(--border-secondary);
  transition: background 0.15s ease;
}

.performance-row:last-child {
  border-bottom: none;
}

.performance-row:hover {
  background: var(--bg-surface-hover);
}

.performance-table td {
  padding: 12px 16px;
  font-size: 13px;
  color: var(--text-secondary);
}

.employee-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.employee-avatar {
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

.employee-info {
  display: flex;
  flex-direction: column;
}

.employee-name {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-primary);
}

.employee-position {
  font-size: 11px;
  color: var(--text-tertiary);
}

.department-tag {
  font-size: 12px;
  font-weight: 500;
  padding: 3px 8px;
  border-radius: 4px;
}

.dept-tech { background: rgba(94, 106, 210, 0.12); color: var(--accent-primary); }
.dept-market { background: rgba(236, 72, 153, 0.12); color: #EC4899; }
.dept-hr { background: rgba(62, 207, 142, 0.12); color: var(--success); }
.dept-finance { background: rgba(245, 165, 36, 0.12); color: var(--warning); }
.dept-product { background: rgba(161, 167, 193, 0.12); color: var(--lavender); }

.score-bar {
  display: flex;
  align-items: center;
  gap: 8px;
}

.score-fill {
  height: 4px;
  border-radius: 2px;
  min-width: 20px;
  transition: width 0.3s ease;
}

.score-value {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  min-width: 28px;
}

.grade-badge {
  font-size: 11px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 4px;
  white-space: nowrap;
}

.grade-a { background: rgba(62, 207, 142, 0.12); color: var(--success); }
.grade-b { background: rgba(94, 106, 210, 0.12); color: var(--accent-primary); }
.grade-c { background: rgba(245, 165, 36, 0.12); color: var(--warning); }
.grade-d { background: rgba(242, 90, 90, 0.12); color: var(--error); }

.status-badge {
  font-size: 11px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 10px;
  white-space: nowrap;
}

.status-completed { background: rgba(62, 207, 142, 0.12); color: var(--success); }
.status-pending { background: rgba(245, 165, 36, 0.12); color: var(--warning); }
.status-draft { background: rgba(161, 167, 193, 0.12); color: var(--lavender); }

.action-buttons {
  display: flex;
  gap: 6px;
}

.action-btn {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  cursor: pointer;
  color: var(--text-tertiary);
  transition: all 0.15s ease;
}

.action-btn:hover {
  background: var(--bg-surface-hover);
  border-color: var(--border-primary);
  color: var(--text-primary);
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
  width: 560px;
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

.evaluation-detail {
  padding: 20px;
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border-primary);
}

.detail-avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: 600;
  color: white;
  flex-shrink: 0;
}

.detail-title {
  flex: 1;
}

.detail-title h2 {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.detail-title p {
  font-size: 13px;
  color: var(--text-secondary);
}

.detail-section {
  margin-bottom: 24px;
}

.section-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 12px;
}

.detail-fields {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field {
  display: flex;
  padding: 8px 0;
  border-bottom: 1px solid var(--border-secondary);
}

.field:last-child {
  border-bottom: none;
}

.field-label {
  width: 100px;
  font-size: 13px;
  color: var(--text-tertiary);
  flex-shrink: 0;
}

.field-value {
  font-size: 13px;
  color: var(--text-primary);
}

.score-inline {
  font-weight: 600;
  font-size: 16px;
}

.score-max {
  color: var(--text-tertiary);
  font-size: 13px;
}

.dimension-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dimension-item {
  padding: 10px 0;
}

.dimension-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.dimension-name {
  font-size: 13px;
  color: var(--text-secondary);
}

.dimension-score {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.dimension-bar {
  width: 100%;
  height: 4px;
  background: var(--bg-primary);
  border-radius: 2px;
  overflow: hidden;
}

.dimension-fill {
  height: 100%;
  border-radius: 2px;
  transition: width 0.5s ease;
}

.comment-text {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
  padding: 12px;
  background: var(--bg-primary);
  border-radius: var(--radius-md);
  border: 1px solid var(--border-secondary);
}

.evaluation-form {
  padding: 20px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group.full-width {
  grid-column: 1 / -1;
}

.form-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
}

.form-input,
.form-select,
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

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 2px var(--accent-muted);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 16px;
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

@media (max-width: 1200px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .form-grid {
    grid-template-columns: 1fr;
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
  
  .stats-grid {
    grid-template-columns: 1fr;
    gap: 8px;
  }
  
  .stat-card {
    padding: 12px;
  }
  
  .stat-value {
    font-size: 20px;
  }
  
  .performance-table {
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
  
  .form-grid {
    grid-template-columns: 1fr;
  }
}
</style>
