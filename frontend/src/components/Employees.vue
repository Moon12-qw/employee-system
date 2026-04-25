<template>
  <div class="employees-container">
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
          <router-link to="/employees" class="nav-item active">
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
          <h1 class="page-title">员工管理</h1>
          <p class="page-subtitle">管理所有员工信息，包括个人资料、部门、职位等</p>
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
          <button class="btn-primary" @click="openAddEmployee">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            添加员工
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
            placeholder="搜索员工姓名、工号或邮箱..."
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

          <select v-model="statusFilter" class="filter-select">
            <option value="">所有状态</option>
            <option value="active">在职</option>
            <option value="probation">试用期</option>
            <option value="leave">休假中</option>
          </select>

          <button class="btn-icon" @click="resetFilters" :disabled="!hasActiveFilters">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="1 4 1 10 7 10"/>
              <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
            </svg>
          </button>
        </div>

        <div class="view-toggle">
          <button
            class="toggle-btn"
            :class="{ active: viewMode === 'table' }"
            @click="viewMode = 'table'"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="8" y1="6" x2="21" y2="6"/>
              <line x1="8" y1="12" x2="21" y2="12"/>
              <line x1="8" y1="18" x2="21" y2="18"/>
              <line x1="3" y1="6" x2="3.01" y2="6"/>
              <line x1="3" y1="12" x2="3.01" y2="12"/>
              <line x1="3" y1="18" x2="3.01" y2="18"/>
            </svg>
          </button>
          <button
            class="toggle-btn"
            :class="{ active: viewMode === 'grid' }"
            @click="viewMode = 'grid'"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7"/>
              <rect x="14" y="3" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/>
              <rect x="3" y="14" width="7" height="7"/>
            </svg>
          </button>
        </div>
      </div>

      <div class="content-stats">
        <span class="result-count">共 {{ filteredEmployees.length }} 名员工</span>
        <div class="status-summary">
          <span class="status-tag status-active">在职 {{ getCountByStatus('active') }}</span>
          <span class="status-tag status-probation">试用期 {{ getCountByStatus('probation') }}</span>
          <span class="status-tag status-leave">休假 {{ getCountByStatus('leave') }}</span>
        </div>
      </div>

      <div v-if="viewMode === 'table'" class="table-container">
        <table class="employee-table">
          <thead>
            <tr>
              <th class="col-checkbox">
                <input type="checkbox" v-model="selectAll" @change="toggleSelectAll" />
              </th>
              <th class="col-employee" @click="sortBy('name')">
                <span>员工</span>
                <svg v-if="sortField === 'name'" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </th>
              <th class="col-department" @click="sortBy('department')">
                <span>部门</span>
                <svg v-if="sortField === 'department'" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </th>
              <th class="col-position">职位</th>
              <th class="col-status" @click="sortBy('status')">
                <span>状态</span>
                <svg v-if="sortField === 'status'" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </th>
              <th class="col-join" @click="sortBy('joinDate')">
                <span>入职日期</span>
                <svg v-if="sortField === 'joinDate'" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </th>
              <th class="col-actions">操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="emp in paginatedEmployees" :key="emp.id" class="employee-row">
              <td class="col-checkbox">
                <input type="checkbox" :value="emp.id" v-model="selectedEmployees" />
              </td>
              <td class="col-employee">
                <div class="employee-cell">
                  <div class="employee-avatar" :style="{ background: getAvatarColor(emp.name) }">
                    {{ emp.name.charAt(0) }}
                  </div>
                  <div class="employee-info">
                    <span class="employee-name">{{ emp.name }}</span>
                    <span class="employee-email">{{ emp.email }}</span>
                  </div>
                </div>
              </td>
              <td class="col-department">
                <span class="department-tag" :class="'dept-' + getDeptClass(emp.department)">
                  {{ emp.department }}
                </span>
              </td>
              <td class="col-position">{{ emp.position }}</td>
              <td class="col-status">
                <span class="status-badge" :class="'status-' + emp.status">
                  {{ getStatusText(emp.status) }}
                </span>
              </td>
              <td class="col-join">{{ emp.joinDate }}</td>
              <td class="col-actions">
                <div class="action-buttons">
                  <button class="action-btn" @click="viewEmployee(emp)" title="查看">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  </button>
                  <button class="action-btn" @click="editEmployee(emp)" title="编辑">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                  </button>
                  <button class="action-btn action-danger" @click="deleteEmployee(emp)" title="删除">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="3 6 5 6 21 6"/>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else class="grid-container">
        <div v-for="emp in paginatedEmployees" :key="emp.id" class="employee-card" @click="viewEmployee(emp)">
          <div class="card-header">
            <div class="card-avatar" :style="{ background: getAvatarColor(emp.name) }">
              {{ emp.name.charAt(0) }}
            </div>
            <div class="card-info">
              <h3 class="card-name">{{ emp.name }}</h3>
              <p class="card-position">{{ emp.position }}</p>
            </div>
            <span class="status-badge" :class="'status-' + emp.status">
              {{ getStatusText(emp.status) }}
            </span>
          </div>
          <div class="card-details">
            <div class="detail-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              <span>{{ emp.email }}</span>
            </div>
            <div class="detail-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <span>{{ emp.phone }}</span>
            </div>
            <div class="detail-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
              </svg>
              <span>{{ emp.department }}</span>
            </div>
          </div>
          <div class="card-footer">
            <span class="join-date">入职 {{ emp.joinDate }}</span>
            <div class="card-actions">
              <button class="card-action-btn" @click.stop="editEmployee(emp)">编辑</button>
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
        <div v-if="showEmployeeModal" class="modal-overlay" @click.self="showEmployeeModal = false">
          <div class="modal-content employee-modal">
            <div class="modal-header">
              <h3 class="modal-title">{{ modalTitle }}</h3>
              <button class="modal-close" @click="showEmployeeModal = false">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            <div v-if="modalMode === 'view'" class="employee-detail">
              <div class="detail-header">
                <div class="detail-avatar" :style="{ background: getAvatarColor(currentEmployee.name) }">
                  {{ currentEmployee.name?.charAt(0) || '' }}
                </div>
                <div class="detail-title">
                  <h2>{{ currentEmployee.name || '-' }}</h2>
                  <p>{{ currentEmployee.position || '-' }}</p>
                </div>
                <span class="status-badge" :class="'status-' + currentEmployee.status">
                  {{ getStatusText(currentEmployee.status) }}
                </span>
              </div>

              <div class="detail-grid">
                <div class="detail-section">
                  <h3 class="section-title">基本信息</h3>
                  <div class="detail-fields">
                    <div class="field">
                      <span class="field-label">工号</span>
                      <span class="field-value">{{ currentEmployee.employeeId || '-' }}</span>
                    </div>
                    <div class="field">
                      <span class="field-label">邮箱</span>
                      <span class="field-value">{{ currentEmployee.email || '-' }}</span>
                    </div>
                    <div class="field">
                      <span class="field-label">电话</span>
                      <span class="field-value">{{ currentEmployee.phone || '-' }}</span>
                    </div>
                    <div class="field">
                      <span class="field-label">部门</span>
                      <span class="field-value">{{ currentEmployee.department || '-' }}</span>
                    </div>
                    <div class="field">
                      <span class="field-label">入职日期</span>
                      <span class="field-value">{{ currentEmployee.joinDate || '-' }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <form v-else class="employee-form" @submit.prevent="saveEmployee">
              <div class="form-grid">
                <div class="form-group">
                  <label class="form-label">姓名 *</label>
                  <input v-model="formData.name" type="text" class="form-input" placeholder="请输入姓名" required />
                </div>
                <div class="form-group">
                  <label class="form-label">工号 *</label>
                  <input v-model="formData.employeeId" type="text" class="form-input" placeholder="如 EMP001" required />
                </div>
                <div class="form-group">
                  <label class="form-label">邮箱 *</label>
                  <input v-model="formData.email" type="email" class="form-input" placeholder="name@company.com" required />
                </div>
                <div class="form-group">
                  <label class="form-label">电话</label>
                  <input v-model="formData.phone" type="tel" class="form-input" placeholder="请输入手机号" />
                </div>
                <div class="form-group">
                  <label class="form-label">部门 *</label>
                  <select v-model="formData.department" class="form-select" required>
                    <option value="">请选择部门</option>
                    <option value="技术部">技术部</option>
                    <option value="市场部">市场部</option>
                    <option value="人力资源部">人力资源部</option>
                    <option value="财务部">财务部</option>
                    <option value="产品部">产品部</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">职位 *</label>
                  <input v-model="formData.position" type="text" class="form-input" placeholder="如 前端工程师" required />
                </div>
                <div class="form-group">
                  <label class="form-label">状态</label>
                  <select v-model="formData.status" class="form-select">
                    <option value="active">在职</option>
                    <option value="probation">试用期</option>
                    <option value="leave">休假中</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">入职日期</label>
                  <input v-model="formData.joinDate" type="date" class="form-input" />
                </div>
              </div>
              <div class="form-actions">
                <button type="button" class="btn-secondary" @click="showEmployeeModal = false">取消</button>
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
import { getEmployees, createEmployee, updateEmployee, deleteEmployee as apiDeleteEmployee } from '../api/employees'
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
const statusFilter = ref('')
const viewMode = ref('table')
const currentPage = ref(1)
const pageSize = ref(8)
const sortField = ref('')
const sortDirection = ref('asc')
const selectAll = ref(false)
const selectedEmployees = ref([])
const showExportModal = ref(false)
const showEmployeeModal = ref(false)
const modalMode = ref('view')
const currentEmployee = reactive({})
const formData = reactive({
  id: null,
  name: '',
  employeeId: '',
  email: '',
  phone: '',
  department: '',
  position: '',
  status: 'active',
  joinDate: ''
})

const employees = ref([])
const isLoading = ref(false)
const mobileMenuOpen = ref(false)
const totalEmployees = ref(0)

const loadStatistics = async () => {
  try {
    const res = await getStatistics()
    totalEmployees.value = res.data.totalEmployees || 0
  } catch (error) {
    console.error('加载统计数据失败:', error)
  }
}

const loadEmployees = async () => {
  try {
    isLoading.value = true
    const res = await getEmployees({
      page: currentPage.value,
      limit: pageSize.value,
      status: statusFilter.value || undefined,
      department_id: departmentFilter.value || undefined,
      search: searchQuery.value || undefined
    })
    employees.value = (res.data.employees || []).map(emp => ({
      id: emp.id,
      employeeId: emp.employee_no || `EMP${emp.id}`,
      name: `${emp.first_name || ''}${emp.last_name || ''}`,
      email: emp.email,
      phone: emp.phone || '-',
      department: emp.department_name || '未分配',
      position: emp.position || '-',
      status: emp.status || 'active',
      joinDate: emp.hire_date || '-'
    }))
  } catch (error) {
    console.error('加载员工列表失败:', error)
  } finally {
    isLoading.value = false
  }
}

watch([currentPage, pageSize], () => {
  loadEmployees()
})

const filteredEmployees = computed(() => {
  let result = employees.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(emp =>
      emp.name.toLowerCase().includes(query) ||
      emp.employeeId.toLowerCase().includes(query) ||
      emp.email.toLowerCase().includes(query)
    )
  }

  if (departmentFilter.value) {
    result = result.filter(emp => emp.department === departmentFilter.value)
  }

  if (statusFilter.value) {
    result = result.filter(emp => emp.status === statusFilter.value)
  }

  if (sortField.value) {
    result = [...result].sort((a, b) => {
      const aVal = a[sortField.value]
      const bVal = b[sortField.value]
      if (sortDirection.value === 'asc') {
        return aVal > bVal ? 1 : -1
      }
      return aVal < bVal ? 1 : -1
    })
  }

  return result
})

const totalPages = computed(() => Math.ceil(filteredEmployees.value.length / pageSize.value))

const paginatedEmployees = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredEmployees.value.slice(start, start + pageSize.value)
})

const hasActiveFilters = computed(() => {
  return searchQuery.value || departmentFilter.value || statusFilter.value
})

const modalTitle = computed(() => {
  if (modalMode.value === 'view') return '员工详情'
  if (modalMode.value === 'add') return '添加员工'
  return '编辑员工'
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
  const map = { active: '在职', probation: '试用期', leave: '休假中' }
  return map[status] || status
}

const getCountByStatus = (status) => {
  return employees.value.filter(emp => emp.status === status).length
}

const sortBy = (field) => {
  if (sortField.value === field) {
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortField.value = field
    sortDirection.value = 'asc'
  }
}

const resetFilters = () => {
  searchQuery.value = ''
  departmentFilter.value = ''
  statusFilter.value = ''
  currentPage.value = 1
}

const toggleSelectAll = () => {
  if (selectAll.value) {
    selectedEmployees.value = paginatedEmployees.value.map(emp => emp.id)
  } else {
    selectedEmployees.value = []
  }
}

const viewEmployee = (emp) => {
  Object.assign(currentEmployee, emp)
  modalMode.value = 'view'
  showEmployeeModal.value = true
}

const editEmployee = (emp) => {
  Object.keys(formData).forEach(key => {
    formData[key] = emp[key] || ''
  })
  modalMode.value = 'edit'
  showEmployeeModal.value = true
}

const openAddEmployee = () => {
  Object.keys(formData).forEach(key => {
    formData[key] = key === 'status' ? 'active' : ''
  })
  formData.joinDate = new Date().toISOString().split('T')[0]
  modalMode.value = 'add'
  showEmployeeModal.value = true
}

const deleteEmployee = async (emp) => {
  if (confirm(`确定要删除员工 ${emp.name} 吗？`)) {
    try {
      await apiDeleteEmployee(emp.id)
      await loadEmployees()
    } catch (error) {
      alert('删除失败: ' + (error.message || '未知错误'))
    }
  }
}

const saveEmployee = async () => {
  try {
    // Chinese name: first char is first_name (姓), rest is last_name (名)
    const nameStr = formData.name || ''
    const data = {
      employee_no: formData.employeeId,
      first_name: nameStr.charAt(0) || '',
      last_name: nameStr.slice(1) || '',
      email: formData.email,
      phone: formData.phone,
      department_id: 1,
      position: formData.position,
      status: formData.status,
      hire_date: formData.joinDate || null
    }

    if (modalMode.value === 'add') {
      await createEmployee(data)
    } else {
      await updateEmployee(formData.id, data)
    }

    showEmployeeModal.value = false
    await loadEmployees()
  } catch (error) {
    alert('保存失败: ' + (error.message || '未知错误'))
  }
}

onMounted(() => {
  loadEmployees()
  loadStatistics()
})
</script>

<style scoped>
.employees-container {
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

.view-toggle {
  display: flex;
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.toggle-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  cursor: pointer;
  color: var(--text-tertiary);
  transition: all 0.15s ease;
}

.toggle-btn.active {
  background: var(--accent-muted);
  color: var(--accent-primary);
}

.toggle-btn:hover:not(.active) {
  background: var(--bg-surface-hover);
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

.status-active {
  background: rgba(62, 207, 142, 0.12);
  color: var(--success);
}

.status-probation {
  background: rgba(245, 165, 36, 0.12);
  color: var(--warning);
}

.status-leave {
  background: rgba(94, 106, 210, 0.12);
  color: var(--accent-primary);
}

.table-container {
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.employee-table {
  width: 100%;
  border-collapse: collapse;
}

.employee-table th {
  padding: 12px 16px;
  font-size: 12px;
  font-weight: 500;
  color: var(--text-tertiary);
  text-align: left;
  border-bottom: 1px solid var(--border-primary);
  background: var(--bg-primary);
  text-transform: uppercase;
  letter-spacing: 0.3px;
  cursor: pointer;
  user-select: none;
  position: relative;
}

.employee-table th:hover {
  color: var(--text-secondary);
}

.employee-table th span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.col-checkbox { width: 48px; }
.col-employee { width: 280px; }
.col-department { width: 120px; }
.col-position { min-width: 150px; }
.col-status { width: 100px; }
.col-join { width: 120px; }
.col-actions { width: 120px; }

.employee-row {
  border-bottom: 1px solid var(--border-secondary);
  transition: background 0.15s ease;
}

.employee-row:last-child {
  border-bottom: none;
}

.employee-row:hover {
  background: var(--bg-surface-hover);
}

.employee-table td {
  padding: 12px 16px;
  font-size: 13px;
  color: var(--text-secondary);
}

.employee-cell {
  display: flex;
  align-items: center;
  gap: 12px;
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

.employee-email {
  font-size: 12px;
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

.status-badge {
  font-size: 11px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 10px;
  white-space: nowrap;
}

.status-active { background: rgba(62, 207, 142, 0.12); color: var(--success); }
.status-probation { background: rgba(245, 165, 36, 0.12); color: var(--warning); }
.status-leave { background: rgba(94, 106, 210, 0.12); color: var(--accent-primary); }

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

.action-danger:hover {
  background: rgba(242, 90, 90, 0.12);
  border-color: rgba(242, 90, 90, 0.3);
  color: var(--error);
}

.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 16px;
}

.employee-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  padding: 16px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.employee-card:hover {
  border-color: var(--accent-primary);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.card-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 600;
  color: white;
  flex-shrink: 0;
}

.card-info {
  flex: 1;
}

.card-name {
  font-size: 15px;
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.card-position {
  font-size: 12px;
  color: var(--text-secondary);
}

.card-details {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 16px;
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--text-secondary);
}

.detail-item svg {
  flex-shrink: 0;
  color: var(--text-tertiary);
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid var(--border-secondary);
}

.join-date {
  font-size: 12px;
  color: var(--text-tertiary);
}

.card-action-btn {
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 500;
  color: var(--accent-primary);
  background: var(--accent-muted);
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.15s ease;
}

.card-action-btn:hover {
  background: var(--accent-hover);
  color: white;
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

.employee-detail {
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
  gap: 12px;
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

.employee-form {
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
.form-select {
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

.form-input:focus,
.form-select:focus {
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
  .grid-container {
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
    justify-content: stretch;
  }
  
  .filter-select {
    flex: 1;
  }
  
  .grid-container {
    grid-template-columns: 1fr;
    gap: 8px;
  }
  
  .employee-table {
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
