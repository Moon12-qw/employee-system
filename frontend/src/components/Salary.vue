<template>
  <div class="salary-container">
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
          <router-link to="/performance" class="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
            <span>绩效评估</span>
          </router-link>
          <router-link to="/salary" class="nav-item active">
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
          <h1 class="page-title">薪酬管理</h1>
          <p class="page-subtitle">管理员工薪资、奖金、福利和调薪记录</p>
        </div>
        <div class="page-actions">
          <button class="btn-secondary" @click="showExportModal = true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            导出工资条
          </button>
          <button class="btn-primary" @click="openAddSalary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            添加薪酬
          </button>
        </div>
      </header>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(94, 106, 210, 0.12); color: var(--accent-primary);">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="1" x2="12" y2="23"/>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-value">¥{{ statistics.avgSalary?.toLocaleString() || 0 }}</p>
            <p class="stat-label">平均月薪</p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(62, 207, 142, 0.12); color: var(--success);">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-value">¥{{ formatMillion(statistics.totalSalary) }}</p>
            <p class="stat-label">本月薪酬总额</p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(245, 165, 36, 0.12); color: var(--warning);">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-value">{{ statistics.adjustCount }}</p>
            <p class="stat-label">调薪申请</p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(242, 90, 90, 0.12); color: var(--error);">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-value">{{ statistics.pendingSalaryCount }}</p>
            <p class="stat-label">待发放</p>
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
          <select v-model="departmentFilter" class="filter-select">
            <option value="">所有部门</option>
            <option value="技术部">技术部</option>
            <option value="市场部">市场部</option>
            <option value="人力资源部">人力资源部</option>
            <option value="财务部">财务部</option>
            <option value="产品部">产品部</option>
          </select>

          <select v-model="salaryLevelFilter" class="filter-select">
            <option value="">所有薪资等级</option>
            <option value="P1">P1 初级</option>
            <option value="P2">P2 中级</option>
            <option value="P3">P3 高级</option>
            <option value="P4">P4 资深</option>
            <option value="P5">P5 专家</option>
          </select>

          <select v-model="statusFilter" class="filter-select">
            <option value="">所有状态</option>
            <option value="pending">待发放</option>
            <option value="paid">已发放</option>
            <option value="adjusting">调整中</option>
          </select>

          <button class="btn-icon" @click="resetFilters" :disabled="!hasActiveFilters">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="1 4 1 10 7 10"/>
              <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
            </svg>
          </button>
        </div>
      </div>

      <div class="content-stats">
        <span class="result-count">共 {{ filteredSalaries.length }} 条记录</span>
        <div class="status-summary">
          <span class="status-tag status-paid">已发放 {{ getCountByStatus('paid') }}</span>
          <span class="status-tag status-pending">待发放 {{ getCountByStatus('pending') }}</span>
          <span class="status-tag status-adjusting">调整中 {{ getCountByStatus('adjusting') }}</span>
        </div>
      </div>

      <div class="table-container">
        <table class="salary-table">
          <thead>
            <tr>
              <th class="col-employee">
                <span>员工</span>
              </th>
              <th class="col-department">
                <span>部门</span>
              </th>
              <th class="col-salarylevel">
                <span>薪资等级</span>
              </th>
              <th class="col-basesalary">
                <span>基本工资</span>
              </th>
              <th class="col-allowance">
                <span>津贴</span>
              </th>
              <th class="col-bonus">
                <span>奖金</span>
              </th>
              <th class="col-total">
                <span>应发总额</span>
              </th>
              <th class="col-deduction">
                <span>扣款</span>
              </th>
              <th class="col-net">
                <span>实发工资</span>
              </th>
              <th class="col-status">
                <span>状态</span>
              </th>
              <th class="col-actions">操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="record in paginatedSalaries" :key="record.id" class="salary-row">
              <td class="col-employee">
                <div class="employee-cell">
                  <div class="employee-avatar" :style="{ background: getAvatarColor(record.name) }">
                    {{ record.name.charAt(0) }}
                  </div>
                  <div class="employee-info">
                    <span class="employee-name">{{ record.name }}</span>
                    <span class="employee-id">{{ record.employeeId }}</span>
                  </div>
                </div>
              </td>
              <td class="col-department">
                <span class="department-tag" :class="'dept-' + getDeptClass(record.department)">
                  {{ record.department }}
                </span>
              </td>
              <td class="col-salarylevel">
                <span class="level-badge" :class="'level-' + record.salaryLevel.toLowerCase()">
                  {{ record.salaryLevel }}
                </span>
              </td>
              <td class="col-basesalary">¥{{ formatMoney(record.baseSalary) }}</td>
              <td class="col-allowance">¥{{ formatMoney(record.allowance) }}</td>
              <td class="col-bonus">¥{{ formatMoney(record.bonus) }}</td>
              <td class="col-total">¥{{ formatMoney(record.totalSalary) }}</td>
              <td class="col-deduction">-¥{{ formatMoney(record.deduction) }}</td>
              <td class="col-net">¥{{ formatMoney(record.netSalary) }}</td>
              <td class="col-status">
                <span class="status-badge" :class="'status-' + record.status">
                  {{ getStatusText(record.status) }}
                </span>
              </td>
              <td class="col-actions">
                <div class="action-buttons">
                  <button class="action-btn" @click="viewSalary(record)" title="查看">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  </button>
                  <button class="action-btn" @click="editSalary(record)" title="编辑">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                  </button>
                  <button class="action-btn action-success" @click="paySalary(record)" title="发放" v-if="record.status === 'pending'">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="20 6 9 17 4 12"/>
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
        <div v-if="showSalaryModal" class="modal-overlay" @click.self="showSalaryModal = false">
          <div class="modal-content salary-modal">
            <div class="modal-header">
              <h3 class="modal-title">{{ modalTitle }}</h3>
              <button class="modal-close" @click="showSalaryModal = false">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            <div v-if="modalMode === 'view'" class="salary-detail">
              <div class="detail-header">
                <div class="detail-avatar" :style="{ background: getAvatarColor(currentSalary.name) }">
                  {{ currentSalary.name?.charAt(0) || '' }}
                </div>
                <div class="detail-title">
                  <h2>{{ currentSalary.name || '-' }}</h2>
                  <p>{{ currentSalary.department }} - {{ currentSalary.position }}</p>
                </div>
                <span class="status-badge" :class="'status-' + currentSalary.status">
                  {{ getStatusText(currentSalary.status) }}
                </span>
              </div>

              <div class="detail-grid">
                <div class="detail-section">
                  <h3 class="section-title">薪酬信息</h3>
                  <div class="detail-fields">
                    <div class="field">
                      <span class="field-label">工号</span>
                      <span class="field-value">{{ currentSalary.employeeId || '-' }}</span>
                    </div>
                    <div class="field">
                      <span class="field-label">薪资等级</span>
                      <span class="field-value">{{ currentSalary.salaryLevel || '-' }}</span>
                    </div>
                    <div class="field">
                      <span class="field-label">基本工资</span>
                      <span class="field-value highlight">¥{{ formatMoney(currentSalary.baseSalary) }}</span>
                    </div>
                    <div class="field">
                      <span class="field-label">津贴</span>
                      <span class="field-value">¥{{ formatMoney(currentSalary.allowance) }}</span>
                    </div>
                    <div class="field">
                      <span class="field-label">奖金</span>
                      <span class="field-value">¥{{ formatMoney(currentSalary.bonus) }}</span>
                    </div>
                    <div class="field total">
                      <span class="field-label">应发总额</span>
                      <span class="field-value highlight">¥{{ formatMoney(currentSalary.totalSalary) }}</span>
                    </div>
                    <div class="field">
                      <span class="field-label">扣款</span>
                      <span class="field-value error">-¥{{ formatMoney(currentSalary.deduction) }}</span>
                    </div>
                    <div class="field total">
                      <span class="field-label">实发工资</span>
                      <span class="field-value highlight net">¥{{ formatMoney(currentSalary.netSalary) }}</span>
                    </div>
                  </div>
                </div>

                <div class="detail-section">
                  <h3 class="section-title">发放记录</h3>
                  <div class="pay-history">
                    <div class="history-item" v-for="(h, i) in payHistory" :key="i">
                      <span class="history-month">{{ h.month }}</span>
                      <span class="history-amount">¥{{ formatMoney(h.amount) }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <form v-else class="salary-form" @submit.prevent="saveSalary">
              <div class="form-grid">
                <div class="form-group">
                  <label class="form-label">选择员工 *</label>
                  <select v-model="formData.employeeId" class="form-select" required @change="onEmployeeChange">
                    <option value="">请选择员工</option>
                    <option v-for="emp in employees" :key="emp.id" :value="emp.id">
                      {{ emp.name }}（{{ emp.employeeId }}）
                    </option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">薪资等级 *</label>
                  <select v-model="formData.salaryLevel" class="form-select" required>
                    <option value="">请选择等级</option>
                    <option value="P1">P1 初级</option>
                    <option value="P2">P2 中级</option>
                    <option value="P3">P3 高级</option>
                    <option value="P4">P4 资深</option>
                    <option value="P5">P5 专家</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">基本工资 *</label>
                  <input v-model.number="formData.baseSalary" type="number" class="form-input" placeholder="请输入基本工资" required @input="calculateTotal" />
                </div>
                <div class="form-group">
                  <label class="form-label">津贴</label>
                  <input v-model.number="formData.allowance" type="number" class="form-input" placeholder="请输入津贴" @input="calculateTotal" />
                </div>
                <div class="form-group">
                  <label class="form-label">奖金</label>
                  <input v-model.number="formData.bonus" type="number" class="form-input" placeholder="请输入奖金" @input="calculateTotal" />
                </div>
                <div class="form-group">
                  <label class="form-label">扣款</label>
                  <input v-model.number="formData.deduction" type="number" class="form-input" placeholder="请输入扣款" @input="calculateTotal" />
                </div>
                <div class="form-group">
                  <label class="form-label">应发总额</label>
                  <input :value="formData.totalSalary" type="text" class="form-input" disabled />
                </div>
                <div class="form-group">
                  <label class="form-label">实发工资</label>
                  <input :value="formData.netSalary" type="text" class="form-input" disabled />
                </div>
                <div class="form-group">
                  <label class="form-label">状态</label>
                  <select v-model="formData.status" class="form-select">
                    <option value="pending">待发放</option>
                    <option value="paid">已发放</option>
                    <option value="adjusting">调整中</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">备注</label>
                  <textarea v-model="formData.remark" class="form-textarea" placeholder="请输入备注信息" rows="2"></textarea>
                </div>
              </div>
              <div class="form-actions">
                <button type="button" class="btn-secondary" @click="showSalaryModal = false">取消</button>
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
import { getSalaryRecords, createSalaryRecord, updateSalaryRecord, deleteSalaryRecord } from '../api/salary'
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
const departmentFilter = ref('')
const salaryLevelFilter = ref('')
const statusFilter = ref('')
const currentPage = ref(1)
const pageSize = ref(8)
const showExportModal = ref(false)
const showSalaryModal = ref(false)
const modalMode = ref('view')
const currentSalary = reactive({})
const formData = reactive({
  id: null,
  employeeId: '',
  salaryLevel: '',
  baseSalary: 0,
  allowance: 0,
  bonus: 0,
  deduction: 0,
  totalSalary: 0,
  netSalary: 0,
  status: 'pending',
  remark: ''
})

const salaryRecords = ref([])
const employees = ref([])
const isLoading = ref(false)
const mobileMenuOpen = ref(false)
const totalEmployees = ref(0)
const pendingApprovals = ref(0)
const statistics = ref({
  avgSalary: 0,
  totalSalary: 0,
  adjustCount: 0,
  pendingSalaryCount: 0
})

const formatMillion = (num) => {
  if (!num) return '0'
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`
  } else if (num >= 10000) {
    return `${(num / 10000).toFixed(1)}万`
  }
  return num.toLocaleString()
}

const loadSalaries = async () => {
  try {
    isLoading.value = true
    const res = await getSalaryRecords({
      page: currentPage.value,
      limit: pageSize.value,
      status: statusFilter.value || undefined
    })
    const records = res.data?.records || []
    salaryRecords.value = records.map(record => ({
      id: record.id,
      employeeId: record.employee_no || `EMP${record.employee_id}`,
      name: `${record.first_name || ''}${record.last_name || ''}` || '未知',
      department: record.department_name || '未分配',
      position: record.position || '-',
      salaryLevel: record.salary_level || 'P1',
      baseSalary: parseFloat(record.base_salary) || 0,
      allowance: parseFloat(record.allowance) || 0,
      bonus: parseFloat(record.performance_bonus) || 0,
      deduction: parseFloat(record.deduction) || 0,
      status: record.status || 'pending',
      remark: record.remark || '',
      period: record.period,
      totalSalary: parseFloat(record.total_salary) || 0,
      netSalary: parseFloat(record.net_salary) || 0
    }))
  } catch (error) {
    console.error('加载薪酬记录失败:', error)
  } finally {
    isLoading.value = false
  }
}

watch([currentPage, pageSize, statusFilter], () => {
  loadSalaries()
})

const payHistory = ref([
  { month: '2026-03', amount: 18500 },
  { month: '2026-02', amount: 18500 },
  { month: '2026-01', amount: 18500 },
  { month: '2025-12', amount: 21500 },
  { month: '2025-11', amount: 18500 }
])

const calculateTotal = () => {
  formData.totalSalary = (formData.baseSalary || 0) + (formData.allowance || 0) + (formData.bonus || 0)
  formData.netSalary = formData.totalSalary - (formData.deduction || 0)
}

const filteredSalaries = computed(() => {
  let result = salaryRecords.value.map(record => ({
    ...record,
    totalSalary: record.baseSalary + record.allowance + record.bonus,
    netSalary: record.baseSalary + record.allowance + record.bonus - record.deduction
  }))

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(r =>
      r.name.toLowerCase().includes(query) ||
      r.employeeId.toLowerCase().includes(query)
    )
  }

  if (departmentFilter.value) {
    result = result.filter(r => r.department === departmentFilter.value)
  }

  if (salaryLevelFilter.value) {
    result = result.filter(r => r.salaryLevel === salaryLevelFilter.value)
  }

  if (statusFilter.value) {
    result = result.filter(r => r.status === statusFilter.value)
  }

  return result
})

const totalPages = computed(() => Math.ceil(filteredSalaries.value.length / pageSize.value))

const paginatedSalaries = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredSalaries.value.slice(start, start + pageSize.value)
})

const hasActiveFilters = computed(() => {
  return searchQuery.value || departmentFilter.value || salaryLevelFilter.value || statusFilter.value
})

const modalTitle = computed(() => {
  if (modalMode.value === 'view') return '薪酬详情'
  if (modalMode.value === 'add') return '添加薪酬'
  return '编辑薪酬'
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

const getStatusText = (status) => {
  const map = { paid: '已发放', pending: '待发放', adjusting: '调整中' }
  return map[status] || status
}

const getCountByStatus = (status) => {
  return salaryRecords.value.filter(r => r.status === status).length
}

const formatMoney = (amount) => {
  return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

const resetFilters = () => {
  searchQuery.value = ''
  departmentFilter.value = ''
  salaryLevelFilter.value = ''
  statusFilter.value = ''
  currentPage.value = 1
}

const viewSalary = (record) => {
  Object.assign(currentSalary, record, {
    totalSalary: record.baseSalary + record.allowance + record.bonus,
    netSalary: record.baseSalary + record.allowance + record.bonus - record.deduction
  })
  modalMode.value = 'view'
  showSalaryModal.value = true
}

const editSalary = (record) => {
  Object.assign(formData, {
    id: record.id,
    employeeId: record.employeeId,
    salaryLevel: record.salaryLevel,
    baseSalary: record.baseSalary,
    allowance: record.allowance,
    bonus: record.bonus,
    deduction: record.deduction,
    totalSalary: record.baseSalary + record.allowance + record.bonus,
    netSalary: record.baseSalary + record.allowance + record.bonus - record.deduction,
    status: record.status,
    remark: record.remark || ''
  })
  modalMode.value = 'edit'
  showSalaryModal.value = true
}

const openAddSalary = () => {
  Object.keys(formData).forEach(key => {
    if (typeof formData[key] === 'number') formData[key] = 0
    else if (typeof formData[key] === 'string') formData[key] = key === 'status' ? 'pending' : ''
  })
  formData.id = null
  modalMode.value = 'add'
  showSalaryModal.value = true
}

const onEmployeeChange = () => {
  const emp = employees.value.find(e => e.id === parseInt(formData.employeeId))
  if (emp) {
    formData.department = emp.department
    formData.position = emp.position
  }
}

const saveSalary = async () => {
  calculateTotal()
  try {
    const data = {
      employee_id: formData.employeeId,
      period: new Date().toISOString().slice(0, 7),
      base_salary: formData.baseSalary,
      allowance: formData.allowance,
      bonus: formData.bonus,
      deduction: formData.deduction,
      total_salary: formData.totalSalary,
      net_salary: formData.netSalary,
      status: formData.status,
      remark: formData.remark
    }

    if (modalMode.value === 'add') {
      await createSalaryRecord(data)
    } else {
      await updateSalaryRecord(formData.id, data)
    }

    showSalaryModal.value = false
    await loadSalaries()
  } catch (error) {
    alert('保存失败: ' + (error.message || '未知错误'))
  }
}

const deleteSalary = async (record) => {
  if (confirm(`确定要删除 ${record.name} 的薪酬记录吗？`)) {
    try {
      await deleteSalaryRecord(record.id)
      await loadSalaries()
    } catch (error) {
      alert('删除失败: ' + (error.message || '未知错误'))
    }
  }
}

const paySalary = async (record) => {
  if (confirm(`确定要为 ${record.name} 发放工资 ¥${formatMoney(record.baseSalary + record.allowance + record.bonus - record.deduction)} 吗？`)) {
    try {
      await updateSalaryRecord(record.id, { status: 'paid' })
      await loadSalaries()
    } catch (error) {
      alert('发放失败: ' + (error.message || '未知错误'))
    }
  }
}

onMounted(() => {
  loadSalaries()
  loadStatistics()
})

const loadStatistics = async () => {
  try {
    const res = await getStatistics()
    statistics.value = res.data
  } catch (error) {
    console.error('加载统计数据失败:', error)
  }
}
</script>

<style scoped>
.salary-container {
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
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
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
  cursor: pointer;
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

.content-stats {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.result-count {
  font-size: 13px;
  color: var(--text-secondary);
}

.status-summary {
  display: flex;
  gap: 8px;
}

.status-tag {
  font-size: 12px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 12px;
}

.status-paid {
  background: rgba(62, 207, 142, 0.12);
  color: var(--success);
}

.status-pending {
  background: rgba(245, 165, 36, 0.12);
  color: var(--warning);
}

.status-adjusting {
  background: rgba(94, 106, 210, 0.12);
  color: var(--accent-primary);
}

.table-container {
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.salary-table {
  width: 100%;
  border-collapse: collapse;
}

.salary-table th {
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

.salary-table th span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.col-employee { width: 180px; }
.col-department { width: 100px; }
.col-salarylevel { width: 80px; }
.col-basesalary { width: 100px; }
.col-allowance { width: 90px; }
.col-bonus { width: 90px; }
.col-total { width: 100px; }
.col-deduction { width: 90px; }
.col-net { width: 100px; }
.col-status { width: 90px; }
.col-actions { width: 110px; }

.salary-row {
  border-bottom: 1px solid var(--border-secondary);
  transition: background 0.15s ease;
}

.salary-row:last-child {
  border-bottom: none;
}

.salary-row:hover {
  background: var(--bg-surface-hover);
}

.salary-table td {
  padding: 12px 16px;
  font-size: 13px;
  color: var(--text-secondary);
  white-space: nowrap;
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

.employee-id {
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

.level-badge {
  font-size: 12px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 4px;
}

.level-p1 { background: rgba(161, 167, 193, 0.12); color: var(--lavender); }
.level-p2 { background: rgba(94, 106, 210, 0.12); color: var(--accent-primary); }
.level-p3 { background: rgba(62, 207, 142, 0.12); color: var(--success); }
.level-p4 { background: rgba(245, 165, 36, 0.12); color: var(--warning); }
.level-p5 { background: rgba(242, 90, 90, 0.12); color: var(--error); }

.status-badge {
  font-size: 11px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 10px;
  white-space: nowrap;
}

.status-paid { background: rgba(62, 207, 142, 0.12); color: var(--success); }
.status-pending { background: rgba(245, 165, 36, 0.12); color: var(--warning); }
.status-adjusting { background: rgba(94, 106, 210, 0.12); color: var(--accent-primary); }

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

.action-success:hover {
  background: rgba(62, 207, 142, 0.12);
  border-color: rgba(62, 207, 142, 0.3);
  color: var(--success);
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
  width: 600px;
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

.salary-detail {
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
  width: 64px;
  height: 64px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 600;
  color: white;
  flex-shrink: 0;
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
  padding: 10px 0;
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

.field-value.highlight {
  font-weight: 600;
  color: var(--text-primary);
}

.field-value.error {
  color: var(--error);
}

.field-value.net {
  font-size: 16px;
  color: var(--success);
}

.field.total {
  background: var(--bg-primary);
  padding: 10px 12px;
  margin: 0 -12px;
  border-radius: var(--radius-md);
}

.pay-history {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.history-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 12px;
  background: var(--bg-primary);
  border-radius: var(--radius-md);
  font-size: 13px;
}

.history-month {
  color: var(--text-secondary);
}

.history-amount {
  font-weight: 500;
  color: var(--text-primary);
}

.salary-form {
  padding: 20px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 20px;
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

.form-input:disabled {
  background: var(--bg-surface);
  cursor: not-allowed;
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
  
  .salary-table {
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
