<template>
  <div class="home-container">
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
          <router-link to="/home" class="nav-item active">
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
            <span class="nav-badge">{{ statistics.totalEmployees?.toLocaleString() || 0 }}</span>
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
            <span class="nav-badge badge-warning">{{ statistics.pendingApprovals || 0 }}</span>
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
      <header class="top-bar">
        <button class="hamburger-btn" @click="mobileMenuOpen = !mobileMenuOpen">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
        <div class="search-bar">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input type="text" placeholder="搜索员工、部门或功能... (⌘K)" />
          <kbd>⌘K</kbd>
        </div>

        <div class="top-bar-actions">
          <button class="icon-button" @click="goToNotifications" style="position: relative;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            <span v-if="unreadCount > 0" class="notification-dot"></span>
          </button>
          <button class="icon-button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </button>
        </div>
      </header>

      <div class="dashboard-content">
        <section class="welcome-section">
        <div>
          <h1 class="welcome-title">欢迎回来，{{ userStore.displayName }}</h1>
          <p class="welcome-subtitle">今天是 {{ currentDate }}，您有 {{ statistics.pendingApprovals || 0 }} 条待办事项需要处理。</p>
        </div>
        <button class="btn-primary" @click="showQuickAction = !showQuickAction">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          快捷操作
        </button>
      </section>

        <section class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon" style="background: rgba(94, 106, 210, 0.12); color: var(--accent-primary);">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <div class="stat-info">
              <p class="stat-value">{{ statistics.totalEmployees?.toLocaleString() || 0 }}</p>
              <p class="stat-label">总员工数</p>
            </div>
            <span :class="['stat-trend', statistics.employeeGrowth >= 0 ? 'trend-up' : 'trend-down']">
              {{ statistics.employeeGrowth >= 0 ? '↑' : '↓' }} {{ Math.abs(statistics.employeeGrowth) }}%
            </span>
          </div>

          <div class="stat-card">
            <div class="stat-icon" style="background: rgba(62, 207, 142, 0.12); color: var(--success);">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <div class="stat-info">
              <p class="stat-value">{{ statistics.attendanceRate }}%</p>
              <p class="stat-label">本月出勤率</p>
            </div>
            <span :class="['stat-trend', statistics.attendanceRateTrend >= 0 ? 'trend-up' : 'trend-down']">
              {{ statistics.attendanceRateTrend >= 0 ? '↑' : '↓' }} {{ Math.abs(statistics.attendanceRateTrend) }}%
            </span>
          </div>

          <div class="stat-card">
            <div class="stat-icon" style="background: rgba(245, 165, 36, 0.12); color: var(--warning);">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <div class="stat-info">
              <p class="stat-value">{{ statistics.pendingApprovals }}</p>
              <p class="stat-label">待审批事项</p>
            </div>
            <span class="stat-trend trend-up">↑ {{ statistics.pendingApprovals }}</span>
          </div>

          <div class="stat-card">
            <div class="stat-icon" style="background: rgba(161, 167, 193, 0.12); color: var(--lavender);">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
            </div>
            <div class="stat-info">
              <p class="stat-value">{{ statistics.avgPerformance }}</p>
              <p class="stat-label">平均绩效评分</p>
            </div>
            <span class="stat-trend trend-up">↑ 0.3</span>
          </div>
        </section>

        <div class="main-grid">
          <div class="grid-left">
            <section class="card notifications-card">
              <div class="card-header">
                <div class="card-header-left">
                  <h2 class="card-title">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                      <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                    </svg>
                    通知公告
                  </h2>
                  <span class="notification-count">{{ unreadCount }} 条新通知</span>
                </div>
                <a href="#" class="card-action" @click.prevent="viewAllNotifications">查看全部</a>
              </div>

              <div class="notification-list">
                <div class="notification-item notification-new" v-for="notif in notifications" :key="notif.id" @click="viewNotification(notif.id)" style="cursor: pointer;">
                  <div class="notification-icon" :style="{ background: getTypeIconColor(notif.type).background, color: getTypeIconColor(notif.type).color }">
                    <component :is="getTypeIcon(notif.type)" />
                  </div>
                  <div class="notification-content">
                    <h3 class="notification-title">{{ notif.title }}</h3>
                    <p class="notification-text">{{ notif.content?.substring(0, 50) || '' }}...</p>
                    <p class="notification-time">{{ formatTime(notif.created_at) }}</p>
                  </div>
                  <span :class="['notification-badge', notif.type === 'system' ? 'badge-info' : '']">{{ getTypeLabel(notif.type) }}</span>
                </div>
              </div>
            </section>

            <section class="card quick-services-card">
              <div class="card-header">
                <h2 class="card-title">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                  </svg>
                  快捷服务
                </h2>
              </div>

              <div class="quick-services-grid">
                <button class="quick-service-btn" @click="handleQuickAction('addEmployee')">
                  <div class="quick-service-icon" style="background: rgba(94, 106, 210, 0.12); color: var(--accent-primary);">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                      <circle cx="8.5" cy="7" r="4"/>
                      <line x1="20" y1="8" x2="20" y2="14"/>
                      <line x1="23" y1="11" x2="17" y2="11"/>
                    </svg>
                  </div>
                  <span class="quick-service-text">添加员工</span>
                </button>

                <button class="quick-service-btn" @click="handleQuickAction('leave')">
                  <div class="quick-service-icon" style="background: rgba(62, 207, 142, 0.12); color: var(--success);">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                      <line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/>
                      <line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                  </div>
                  <span class="quick-service-text">请假申请</span>
                </button>

                <button class="quick-service-btn" @click="handleQuickAction('approval')">
                  <div class="quick-service-icon" style="background: rgba(245, 165, 36, 0.12); color: var(--warning);">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="9 11 12 14 22 4"/>
                      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                    </svg>
                  </div>
                  <span class="quick-service-text">审批申请</span>
                </button>

                <button class="quick-service-btn" @click="handleQuickAction('report')">
                  <div class="quick-service-icon" style="background: rgba(161, 167, 193, 0.12); color: var(--lavender);">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                      <line x1="16" y1="13" x2="8" y2="13"/>
                      <line x1="16" y1="17" x2="8" y2="17"/>
                    </svg>
                  </div>
                  <span class="quick-service-text">生成报表</span>
                </button>

                <button class="quick-service-btn" @click="handleQuickAction('import')">
                  <div class="quick-service-icon" style="background: rgba(242, 90, 90, 0.12); color: var(--error);">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="7 10 12 15 17 10"/>
                      <line x1="12" y1="15" x2="12" y2="3"/>
                    </svg>
                  </div>
                  <span class="quick-service-text">导入数据</span>
                </button>

                <button class="quick-service-btn" @click="handleQuickAction('training')">
                  <div class="quick-service-icon" style="background: rgba(94, 106, 210, 0.12); color: var(--accent-primary);">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                    </svg>
                  </div>
                  <span class="quick-service-text">培训管理</span>
                </button>
              </div>
            </section>
          </div>

          <div class="grid-right">
            <section class="card system-functions-card">
              <div class="card-header">
                <h2 class="card-title">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                    <line x1="8" y1="21" x2="16" y2="21"/>
                    <line x1="12" y1="17" x2="12" y2="21"/>
                  </svg>
                  系统功能
                </h2>
              </div>

              <div class="function-list">
                <a href="#" class="function-item">
                  <div class="function-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                      <circle cx="9" cy="7" r="4"/>
                    </svg>
                  </div>
                  <span class="function-text">员工档案管理</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                </a>
                <a href="#" class="function-item">
                  <div class="function-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                      <line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/>
                    </svg>
                  </div>
                  <span class="function-text">排班与考勤</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                </a>
                <a href="#" class="function-item">
                  <div class="function-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="12" y1="1" x2="12" y2="23"/>
                      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                    </svg>
                  </div>
                  <span class="function-text">薪资核算</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                </a>
                <a href="#" class="function-item">
                  <div class="function-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                    </svg>
                  </div>
                  <span class="function-text">绩效考核</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                </a>
                <a href="#" class="function-item">
                  <div class="function-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                  </div>
                  <span class="function-text">招聘管理</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                </a>
              </div>
            </section>

            <section class="card help-center-card">
              <div class="card-header">
                <h2 class="card-title">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                    <line x1="12" y1="17" x2="12.01" y2="17"/>
                  </svg>
                  帮助中心
                </h2>
              </div>

              <div class="help-links">
                <a href="#" class="help-link">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                  </svg>
                  使用手册
                </a>
                <a href="#" class="help-link">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polygon points="10 8 16 12 10 16 10 8"/>
                  </svg>
                  视频教程
                </a>
                <a href="#" class="help-link">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                  在线客服
                </a>
                <a href="#" class="help-link">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                    <line x1="12" y1="17" x2="12.01" y2="17"/>
                  </svg>
                  常见问题
                </a>
              </div>
            </section>

            <section class="card recent-activity-card">
              <div class="card-header">
                <h2 class="card-title">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                  最近动态
                </h2>
              </div>

              <div class="activity-list">
                <div class="activity-item">
                  <div class="activity-dot" style="background: var(--accent-primary);"></div>
                  <div class="activity-content">
                    <p class="activity-text"><strong>李晓雪</strong> 提交了请假申请</p>
                    <p class="activity-time">10 分钟前</p>
                  </div>
                </div>
                <div class="activity-item">
                  <div class="activity-dot" style="background: var(--success);"></div>
                  <div class="activity-content">
                    <p class="activity-text"><strong>王建国</strong> 完成了入职手续</p>
                    <p class="activity-time">30 分钟前</p>
                  </div>
                </div>
                <div class="activity-item">
                  <div class="activity-dot" style="background: var(--warning);"></div>
                  <div class="activity-content">
                    <p class="activity-text"><strong>赵美丽</strong> 更新了个人资料</p>
                    <p class="activity-time">1 小时前</p>
                  </div>
                </div>
                <div class="activity-item">
                  <div class="activity-dot" style="background: var(--accent-primary);"></div>
                  <div class="activity-content">
                    <p class="activity-text"><strong>张伟</strong> 提交了报销申请</p>
                    <p class="activity-time">2 小时前</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>

    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showQuickAction" class="modal-overlay" @click.self="showQuickAction = false">
          <div class="modal-content">
            <div class="modal-header">
              <h3 class="modal-title">快捷操作</h3>
              <button class="modal-close" @click="showQuickAction = false">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div class="modal-actions">
              <button class="modal-action-btn" @click="handleQuickAction('addEmployee'); showQuickAction = false">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="8.5" cy="7" r="4"/>
                  <line x1="20" y1="8" x2="20" y2="14"/>
                  <line x1="23" y1="11" x2="17" y2="11"/>
                </svg>
                <div class="modal-action-text">
                  <span>添加员工</span>
                  <p>录入新员工信息</p>
                </div>
              </button>
              <button class="modal-action-btn" @click="handleQuickAction('leave'); showQuickAction = false">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                <div class="modal-action-text">
                  <span>请假申请</span>
                  <p>提交休假申请</p>
                </div>
              </button>
              <button class="modal-action-btn" @click="handleQuickAction('approval'); showQuickAction = false">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="9 11 12 14 22 4"/>
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                </svg>
                <div class="modal-action-text">
                  <span>审批管理</span>
                  <p>处理待审批项</p>
                </div>
              </button>
              <button class="modal-action-btn" @click="handleQuickAction('report'); showQuickAction = false">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                </svg>
                <div class="modal-action-text">
                  <span>数据报表</span>
                  <p>导出分析报告</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, h } from 'vue'
import { useRouter } from 'vue-router'
import UserMenu from './UserMenu.vue'
import { useUserStore } from '../stores/user'
import { getNotifications, getUnreadCount } from '../api/notifications'
import { getStatistics } from '../api/statistics'

const router = useRouter()
const userStore = useUserStore()

const currentNav = ref('dashboard')
const showQuickAction = ref(false)
const mobileMenuOpen = ref(false)

const notifications = ref([])
const unreadCount = ref(0)
const statistics = ref({
  totalEmployees: 0,
  employeeGrowth: 0,
  attendanceRate: 0,
  attendanceRateTrend: 0,
  lateCount: 0,
  absentCount: 0,
  avgWorkHours: 0,
  pendingApprovals: 0,
  avgPerformance: 0,
  avgSalary: 0,
  totalSalary: 0,
  adjustCount: 0,
  pendingSalaryCount: 0
})

onMounted(async () => {
  if (userStore.isLoggedIn && !userStore.userInfo) {
    await userStore.loadUserInfo()
  }
  loadNotifications()
  loadStatistics()
})

const loadStatistics = async () => {
  try {
    const res = await getStatistics()
    statistics.value = res.data || res
  } catch (error) {
    console.error('加载统计数据失败:', error)
  }
}

const loadNotifications = async () => {
  try {
    const res = await getNotifications({ page: 1, limit: 3 })
    notifications.value = res.data?.records || []
    
    const countRes = await getUnreadCount()
    unreadCount.value = countRes.data?.count || 0
  } catch (error) {
    console.error('加载通知失败:', error)
  }
}

const viewNotification = (id) => {
  router.push(`/notification/${id}`)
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
        return h('svg', { width: '16', height: '16', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
          h('circle', { cx: '12', cy: '12', r: '10' }),
          h('line', { x1: '12', y1: '8', x2: '12', y2: '12' }),
          h('line', { x1: '12', y1: '16', x2: '12.01', y2: '16' })
        ])
      }
    },
    approval: {
      render() {
        return h('svg', { width: '16', height: '16', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
          h('path', { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }),
          h('polyline', { points: '14 2 14 8 20 8' }),
          h('line', { x1: '16', y1: '13', x2: '8', y2: '13' }),
          h('line', { x1: '16', y1: '17', x2: '8', y2: '17' })
        ])
      }
    },
    attendance: {
      render() {
        return h('svg', { width: '16', height: '16', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
          h('rect', { x: '3', y: '4', width: '18', height: '18', rx: '2', ry: '2' }),
          h('line', { x1: '16', y1: '2', x2: '16', y2: '6' }),
          h('line', { x1: '8', y1: '2', x2: '8', y2: '6' }),
          h('line', { x1: '3', y1: '10', x2: '21', y2: '10' })
        ])
      }
    },
    salary: {
      render() {
        return h('svg', { width: '16', height: '16', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
          h('line', { x1: '12', y1: '1', x2: '12', y2: '23' }),
          h('path', { d: 'M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6' })
        ])
      }
    },
    performance: {
      render() {
        return h('svg', { width: '16', height: '16', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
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

const currentDate = computed(() => {
  const now = new Date()
  const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }
  return now.toLocaleDateString('zh-CN', options)
})

const pendingApprovals = computed(() => {
  return userStore.userInfo?.role === 'admin' || userStore.userInfo?.role === 'manager' ? 5 : 3
})

const handleQuickAction = (action) => {
  console.log('快捷操作:', action)
}

const handleMenuToggle = (isOpen) => {
  console.log('用户菜单状态:', isOpen ? '打开' : '关闭')
}

const handleLogout = () => {
  userStore.logout()
  router.push('/login')
}

const goToNotifications = () => {
  router.push('/notifications')
}

const viewAllNotifications = () => {
  router.push('/notifications')
}
</script>

<style scoped>
.home-container {
  display: flex;
  min-height: 100vh;
  background: var(--bg-primary);
}

.sidebar {
  width: var(--sidebar-width);
  background: var(--bg-surface);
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
.nav-item.router-link-active,
a.nav-item.router-link-exact-active {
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
  padding: 20px 24px;
}

.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

.search-bar {
  flex: 1;
  max-width: 500px;
  position: relative;
  display: flex;
  align-items: center;
  color: var(--text-tertiary);
}

.search-bar svg {
  position: absolute;
  left: 12px;
}

.search-bar input {
  width: 100%;
  padding: 10px 50px 10px 36px;
  font-size: 13px;
  color: var(--text-primary);
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-md);
  outline: none;
  transition: all 0.2s ease;
  font-family: inherit;
}

.search-bar input:focus {
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 2px var(--accent-muted);
}

.search-bar input::placeholder {
  color: var(--text-tertiary);
}

.search-bar kbd {
  position: absolute;
  right: 10px;
  padding: 2px 6px;
  font-size: 11px;
  color: var(--text-tertiary);
  background: var(--bg-primary);
  border: 1px solid var(--border-primary);
  border-radius: 4px;
  font-family: inherit;
}

.top-bar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.icon-button {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-md);
  cursor: pointer;
  color: var(--text-secondary);
  transition: all 0.15s ease;
  position: relative;
}

.icon-button:hover {
  background: var(--bg-surface-hover);
  color: var(--text-primary);
}

.notification-dot {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 6px;
  height: 6px;
  background: var(--accent-primary);
  border-radius: 50%;
}

.welcome-section {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

.welcome-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: -0.5px;
  margin-bottom: 4px;
}

.welcome-subtitle {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.5;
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

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 24px;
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

.stat-trend {
  font-size: 12px;
  font-weight: 500;
  padding: 2px 8px;
  border-radius: 12px;
  white-space: nowrap;
}

.trend-up {
  background: rgba(62, 207, 142, 0.12);
  color: var(--success);
}

.trend-down {
  background: rgba(242, 90, 90, 0.12);
  color: var(--error);
}

.main-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 16px;
}

.grid-left {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.grid-right {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card {
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  padding: 16px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.card-header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.card-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 8px;
  letter-spacing: -0.2px;
}

.card-action {
  font-size: 12px;
  color: var(--accent-primary);
  text-decoration: none;
  transition: color 0.15s ease;
}

.card-action:hover {
  color: var(--accent-hover);
}

.notification-count {
  font-size: 11px;
  color: var(--accent-primary);
  background: var(--accent-muted);
  padding: 2px 8px;
  border-radius: 10px;
  font-weight: 500;
}

.notification-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.notification-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-secondary);
  transition: all 0.15s ease;
}

.notification-item:hover {
  background: var(--bg-surface-hover);
  border-color: var(--border-primary);
}

.notification-new {
  border-color: var(--accent-muted);
}

.notification-new:hover {
  background: var(--accent-muted);
}

.notification-icon {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  flex-shrink: 0;
}

.notification-content {
  flex: 1;
  min-width: 0;
}

.notification-title {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.notification-text {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.notification-time {
  font-size: 11px;
  color: var(--text-tertiary);
}

.notification-badge {
  font-size: 10px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--accent-muted);
  color: var(--accent-primary);
  white-space: nowrap;
  flex-shrink: 0;
}

.badge-info {
  background: rgba(62, 207, 142, 0.12);
  color: var(--success);
}

.quick-services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.quick-service-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 16px 12px;
  background: var(--bg-primary);
  border: 1px solid var(--border-secondary);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s ease;
}

.quick-service-btn:hover {
  border-color: var(--accent-primary);
  background: var(--accent-muted);
  transform: translateY(-2px);
}

.quick-service-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
}

.quick-service-text {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
}

.function-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.function-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  color: var(--text-secondary);
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: all 0.15s ease;
  font-size: 13px;
}

.function-item:hover {
  background: var(--bg-surface-hover);
  color: var(--text-primary);
}

.function-icon {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-primary);
  border-radius: var(--radius-sm);
}

.function-text {
  flex: 1;
}

.help-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.help-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  color: var(--text-secondary);
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: all 0.15s ease;
  font-size: 13px;
  border: 1px solid var(--border-secondary);
}

.help-link:hover {
  background: var(--bg-surface-hover);
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.activity-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 8px 0;
}

.activity-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  margin-top: 6px;
  flex-shrink: 0;
}

.activity-content {
  flex: 1;
}

.activity-text {
  font-size: 12px;
  color: var(--text-primary);
  margin-bottom: 2px;
  line-height: 1.4;
}

.activity-text strong {
  font-weight: 500;
}

.activity-time {
  font-size: 11px;
  color: var(--text-tertiary);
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

.modal-actions {
  padding: 16px 20px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.modal-action-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  background: var(--bg-primary);
  border: 1px solid var(--border-secondary);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s ease;
  color: var(--text-secondary);
}

.modal-action-btn:hover {
  border-color: var(--accent-primary);
  background: var(--accent-muted);
  color: var(--accent-primary);
}

.modal-action-text {
  display: flex;
  flex-direction: column;
  text-align: left;
}

.modal-action-text span {
  font-size: 13px;
  font-weight: 500;
  color: inherit;
}

.modal-action-text p {
  font-size: 11px;
  color: var(--text-tertiary);
  margin-top: 2px;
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
  
  .main-grid {
    grid-template-columns: 1fr;
  }
  
  .quick-services-grid {
    grid-template-columns: repeat(3, 1fr);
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
  
  .search-bar {
    display: none;
  }
  
  .top-bar {
    margin-bottom: 16px;
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
    gap: 8px;
    margin-bottom: 16px;
  }
  
  .stat-card {
    padding: 12px;
  }
  
  .stat-value {
    font-size: 20px;
  }
  
  .stat-trend {
    display: none;
  }
  
  .main-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  
  .quick-services-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }
  
  .quick-service-btn {
    padding: 12px 8px;
  }
  
  .welcome-section {
    flex-direction: column;
    gap: 12px;
    margin-bottom: 16px;
  }
  
  .welcome-title {
    font-size: 18px;
  }
  
  .btn-primary {
    align-self: flex-start;
  }
  
  .card {
    padding: 12px;
  }
  
  .modal-actions {
    grid-template-columns: 1fr;
  }
  
  .modal-content {
    width: 95vw;
    margin: 0 10px;
  }
  
  .function-item,
  .help-link {
    padding: 8px 10px;
  }
}
</style>
