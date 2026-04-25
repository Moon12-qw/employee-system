<template>
  <div class="landing-container">
    <header class="landing-header" :class="{ 'scrolled': scrollY > 50 }">
      <div class="header-content">
        <div class="header-left">
          <div class="brand-logo">
            <svg width="24" height="24" viewBox="0 0 40 40" fill="none">
              <rect width="40" height="40" rx="8" fill="#5E6AD2"/>
              <path d="M12 15h16v2H12z" fill="white"/>
              <path d="M12 20h12v2H12z" fill="white" opacity="0.7"/>
              <path d="M12 25h14v2H12z" fill="white" opacity="0.5"/>
            </svg>
          </div>
          <div class="brand-info">
            <span class="brand-name">员工管理系统</span>
          </div>
        </div>

        <nav class="header-nav">
          <a href="#services" class="nav-link">快捷服务</a>
          <a href="#features" class="nav-link">系统功能</a>
          <a href="#about" class="nav-link">关于我们</a>
        </nav>

        <div class="header-actions">
          <router-link to="/login" class="btn-login">登录</router-link>
          <router-link to="/register" class="btn-enter">免费试用</router-link>
        </div>
      </div>
    </header>

    <section class="hero-section">
      <div class="hero-grid-bg"></div>
      
      <div class="hero-content">
        <div class="hero-left">
          <div class="system-badge">
            <span class="badge-dot"></span>
            <span>系统运行正常</span>
          </div>

          <h1 class="hero-title">
            人力资源管理的<br/>
            <span class="title-accent">全新方式</span>
          </h1>

          <p class="hero-description">
            集员工管理、考勤统计、绩效评估、薪酬管理于一体的数字化平台。
            简洁、高效、优雅，让管理回归本质。
          </p>

          <div class="hero-actions">
            <router-link to="/login" class="btn-hero-primary">
              开始使用
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </router-link>
            <a href="#features" class="btn-hero-secondary">了解更多</a>
          </div>

          <div class="hero-stats">
            <div class="stat-item">
              <span class="stat-number">1,200+</span>
              <span class="stat-label">在职员工</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <span class="stat-number">86+</span>
              <span class="stat-label">管理部门</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <span class="stat-number">12</span>
              <span class="stat-label">核心功能</span>
            </div>
          </div>
        </div>

        <div class="hero-right">
          <div class="linear-mockup">
            <div class="mockup-sidebar">
              <div class="mockup-logo">
                <div class="logo-icon"></div>
                <span>工作区</span>
              </div>
              <div class="mockup-nav">
                <div class="nav-item active">
                  <div class="nav-icon"></div>
                  <span>首页</span>
                </div>
                <div class="nav-item">
                  <div class="nav-icon"></div>
                  <span>员工档案</span>
                </div>
                <div class="nav-item">
                  <div class="nav-icon"></div>
                  <span>考勤管理</span>
                </div>
                <div class="nav-item">
                  <div class="nav-icon"></div>
                  <span>绩效评估</span>
                </div>
                <div class="nav-item">
                  <div class="nav-icon"></div>
                  <span>薪酬管理</span>
                </div>
              </div>
            </div>
            <div class="mockup-main">
              <div class="mockup-header-row">
                <div class="mockup-title">员工总览</div>
                <div class="mockup-subtitle">本月新增 24 人</div>
              </div>
              <div class="mockup-cards">
                <div class="mockup-card">
                  <div class="card-value">1,204</div>
                  <div class="card-label">总人数</div>
                  <div class="card-trend up">+5.2%</div>
                </div>
                <div class="mockup-card">
                  <div class="card-value">98.5%</div>
                  <div class="card-label">出勤率</div>
                  <div class="card-trend up">+1.2%</div>
                </div>
                <div class="mockup-card">
                  <div class="card-value">86</div>
                  <div class="card-label">部门数</div>
                  <div class="card-trend">+2</div>
                </div>
              </div>
              <div class="mockup-chart">
                <div class="chart-bar" style="height: 40%"></div>
                <div class="chart-bar" style="height: 65%"></div>
                <div class="chart-bar" style="height: 50%"></div>
                <div class="chart-bar" style="height: 80%"></div>
                <div class="chart-bar" style="height: 70%"></div>
                <div class="chart-bar" style="height: 90%"></div>
                <div class="chart-bar" style="height: 60%"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="services" class="services-section">
      <div class="services-content">
        <div class="section-header">
          <h2 class="section-title">快捷服务</h2>
          <p class="section-subtitle">常用功能快速入口，让工作更高效</p>
        </div>

        <div class="services-grid">
          <div class="service-card">
            <div class="service-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <h3 class="service-title">员工管理</h3>
            <p class="service-desc">员工档案、入职离职、调动管理</p>
          </div>

          <div class="service-card">
            <div class="service-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
            </div>
            <h3 class="service-title">考勤管理</h3>
            <p class="service-desc">打卡记录、请假审批、考勤统计</p>
          </div>

          <div class="service-card">
            <div class="service-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <line x1="18" y1="20" x2="18" y2="10"/>
                <line x1="12" y1="20" x2="12" y2="4"/>
                <line x1="6" y1="20" x2="6" y2="14"/>
              </svg>
            </div>
            <h3 class="service-title">绩效评估</h3>
            <p class="service-desc">绩效考核、目标设定、结果分析</p>
          </div>

          <div class="service-card">
            <div class="service-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <line x1="12" y1="1" x2="12" y2="23"/>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
            </div>
            <h3 class="service-title">薪酬管理</h3>
            <p class="service-desc">工资核算、奖金发放、报表统计</p>
          </div>
        </div>
      </div>
    </section>

    <section id="features" class="features-section">
      <div class="features-content">
        <div class="features-left">
          <div class="section-header-left">
            <h2 class="section-title">系统功能</h2>
            <p class="section-subtitle">全面的人力资源管理解决方案</p>
          </div>

          <div class="features-list">
            <div class="feature-item">
              <div class="feature-check"></div>
              <div class="feature-info">
                <h4>员工全生命周期管理</h4>
                <p>从入职到离职，完整记录员工职业轨迹</p>
              </div>
            </div>

            <div class="feature-item">
              <div class="feature-check"></div>
              <div class="feature-info">
                <h4>智能考勤分析</h4>
                <p>多维度考勤数据统计，自动生成分析报告</p>
              </div>
            </div>

            <div class="feature-item">
              <div class="feature-check"></div>
              <div class="feature-info">
                <h4>灵活审批流程</h4>
                <p>支持多级审批，自定义流程配置</p>
              </div>
            </div>

            <div class="feature-item">
              <div class="feature-check"></div>
              <div class="feature-info">
                <h4>数据安全保障</h4>
                <p>多层加密防护，确保企业数据安全</p>
              </div>
            </div>

            <div class="feature-item">
              <div class="feature-check"></div>
              <div class="feature-info">
                <h4>移动端适配</h4>
                <p>支持多端访问，随时随地处理工作</p>
              </div>
            </div>
          </div>

          <router-link to="/login" class="btn-feature-primary">
            立即体验
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </router-link>
        </div>

        <div class="features-right">
          <div class="feature-showcase">
            <div class="showcase-card">
              <div class="showcase-header">
                <div class="showcase-title-block">
                  <div class="showcase-title">绩效趋势</div>
                  <div class="showcase-subtitle">最近6个月</div>
                </div>
                <div class="showcase-badge positive">+23.5%</div>
              </div>
              <div class="showcase-graph">
                <svg viewBox="0 0 200 80" width="100%">
                  <path d="M0 60 Q20 50 40 55 T80 40 T120 50 T160 30 T200 35" stroke="#5E6AD2" stroke-width="2" fill="none"/>
                  <circle cx="40" cy="55" r="3" fill="#5E6AD2"/>
                  <circle cx="80" cy="40" r="3" fill="#5E6AD2"/>
                  <circle cx="120" cy="50" r="3" fill="#5E6AD2"/>
                  <circle cx="160" cy="30" r="3" fill="#5E6AD2"/>
                </svg>
              </div>
            </div>
            <div class="showcase-card">
              <div class="showcase-header">
                <div class="showcase-title-block">
                  <div class="showcase-title">考勤统计</div>
                  <div class="showcase-subtitle">各部门出勤率</div>
                </div>
                <div class="showcase-badge">98.2%</div>
              </div>
              <div class="showcase-bars">
                <div class="bar-item">
                  <div class="bar-label">技术部</div>
                  <div class="bar-track">
                    <div class="bar-fill" style="width: 96%"></div>
                  </div>
                </div>
                <div class="bar-item">
                  <div class="bar-label">人事部</div>
                  <div class="bar-track">
                    <div class="bar-fill" style="width: 98%"></div>
                  </div>
                </div>
                <div class="bar-item">
                  <div class="bar-label">市场部</div>
                  <div class="bar-track">
                    <div class="bar-fill" style="width: 94%"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="about" class="about-section">
      <div class="about-content">
        <div class="section-header-center">
          <h2 class="section-title">值得信赖的选择</h2>
          <p class="section-subtitle">数百家企业的共同选择</p>
        </div>
        <div class="about-stats">
          <div class="stat-card">
            <div class="stat-card-number">99.9%</div>
            <div class="stat-card-label">系统可用性</div>
          </div>
          <div class="stat-card">
            <div class="stat-card-number">50ms</div>
            <div class="stat-card-label">平均响应时间</div>
          </div>
          <div class="stat-card">
            <div class="stat-card-number">24/7</div>
            <div class="stat-card-label">技术支持</div>
          </div>
          <div class="stat-card">
            <div class="stat-card-number">100+</div>
            <div class="stat-card-label">合作企业</div>
          </div>
        </div>
      </div>
    </section>

    <section class="cta-section">
      <div class="cta-content">
        <h2 class="cta-title">准备好开始了吗？</h2>
        <p class="cta-description">立即注册，体验全新的人力资源管理方式</p>
        <div class="cta-actions">
          <router-link to="/register" class="btn-cta-primary">免费开始</router-link>
          <router-link to="/login" class="btn-cta-secondary">已有账户？登录</router-link>
        </div>
      </div>
    </section>

    <footer class="landing-footer">
      <div class="footer-content">
        <div class="footer-left">
          <div class="footer-brand">
            <div class="footer-logo">
              <svg width="20" height="20" viewBox="0 0 40 40" fill="none">
                <rect width="40" height="40" rx="8" fill="#5E6AD2"/>
                <path d="M12 15h16v2H12z" fill="white"/>
                <path d="M12 20h12v2H12z" fill="white" opacity="0.7"/>
              </svg>
            </div>
            <span class="footer-name">员工管理系统</span>
          </div>
          <p class="footer-description">简单、高效的人力资源管理工具</p>
        </div>

        <div class="footer-right">
          <div class="footer-links">
            <a href="#" class="footer-link">服务条款</a>
            <a href="#" class="footer-link">隐私政策</a>
            <a href="#" class="footer-link">联系我们</a>
            <a href="#" class="footer-link">帮助中心</a>
          </div>
          <div class="footer-copyright">
            © 2024 员工管理系统
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const scrollY = ref(0)

const handleScroll = () => {
  scrollY.value = window.scrollY
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
/* Linear-Inspired Design System - Light Theme */
/* Color Palette */
/* Primary: #5E6AD2 (Linear Purple) */
/* Background: #FFFFFF (Pure White) */
/* Surface: #F7F8FA (Light Gray) */
/* Text Primary: #1A1B21 (Near Black) */
/* Text Secondary: #6B7280 (Medium Gray) */
/* Text Tertiary: #9CA3AF (Light Gray) */
/* Border: #E5E7EB (Subtle Gray) */
/* Success: #10B981 (Green) */

.landing-container {
  min-height: 100vh;
  background: #FFFFFF;
  color: #1A1B21;
  font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Header */
.landing-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid transparent;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.landing-header.scrolled {
  border-bottom-color: #E5E7EB;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.brand-logo {
  display: flex;
  align-items: center;
}

.brand-name {
  font-size: 14px;
  font-weight: 500;
  color: #1A1B21;
  letter-spacing: -0.1px;
}

.header-nav {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-link {
  padding: 6px 12px;
  font-size: 13px;
  font-weight: 450;
  color: #6B7280;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.15s ease;
}

.nav-link:hover {
  color: #1A1B21;
  background: #F7F8FA;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-login {
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 450;
  color: #6B7280;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.15s ease;
}

.btn-login:hover {
  color: #1A1B21;
  background: #F7F8FA;
}

.btn-enter {
  padding: 6px 16px;
  font-size: 13px;
  font-weight: 500;
  color: #FFFFFF;
  background: #5E6AD2;
  border-radius: 6px;
  text-decoration: none;
  transition: all 0.15s ease;
}

.btn-enter:hover {
  background: #525AC0;
}

/* Hero Section */
.hero-section {
  position: relative;
  padding: 120px 24px 80px;
  min-height: 100vh;
  display: flex;
  align-items: center;
  background: linear-gradient(180deg, #FFFFFF 0%, #F7F8FA 100%);
  overflow: hidden;
}

.hero-grid-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    linear-gradient(rgba(94, 106, 210, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(94, 106, 210, 0.03) 1px, transparent 1px);
  background-size: 40px 40px;
  pointer-events: none;
}

.hero-content {
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
  position: relative;
  z-index: 1;
}

.hero-left {
  max-width: 540px;
}

.system-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 100px;
  font-size: 12px;
  font-weight: 450;
  color: #6B7280;
  margin-bottom: 20px;
}

.badge-dot {
  width: 6px;
  height: 6px;
  background: #10B981;
  border-radius: 50%;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.hero-title {
  font-size: 48px;
  font-weight: 500;
  line-height: 1.15;
  color: #1A1B21;
  letter-spacing: -0.5px;
  margin-bottom: 16px;
}

.title-accent {
  background: linear-gradient(135deg, #5E6AD2 0%, #7C88E8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-description {
  font-size: 16px;
  color: #6B7280;
  line-height: 1.6;
  margin-bottom: 28px;
  max-width: 440px;
}

.hero-actions {
  display: flex;
  gap: 10px;
  margin-bottom: 40px;
}

.btn-hero-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 500;
  color: #FFFFFF;
  background: #5E6AD2;
  border-radius: 6px;
  text-decoration: none;
  transition: all 0.15s ease;
}

.btn-hero-primary:hover {
  background: #525AC0;
}

.btn-hero-secondary {
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 500;
  color: #6B7280;
  background: transparent;
  border: 1px solid #E5E7EB;
  border-radius: 6px;
  text-decoration: none;
  transition: all 0.15s ease;
}

.btn-hero-secondary:hover {
  color: #1A1B21;
  border-color: #D1D5DB;
  background: #F7F8FA;
}

.hero-stats {
  display: flex;
  align-items: center;
  gap: 24px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat-number {
  font-size: 20px;
  font-weight: 500;
  color: #1A1B21;
  letter-spacing: -0.3px;
}

.stat-label {
  font-size: 12px;
  color: #9CA3AF;
}

.stat-divider {
  width: 1px;
  height: 28px;
  background: #E5E7EB;
}

/* Hero Right - Linear Mockup */
.hero-right {
  display: flex;
  justify-content: center;
}

.linear-mockup {
  width: 100%;
  max-width: 480px;
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(0, 0, 0, 0.02);
}

.mockup-sidebar {
  padding: 12px;
  background: #F7F8FA;
  border-bottom: 1px solid #E5E7EB;
}

.mockup-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  padding: 0 4px;
}

.logo-icon {
  width: 16px;
  height: 16px;
  background: #5E6AD2;
  border-radius: 4px;
}

.mockup-logo span {
  font-size: 12px;
  font-weight: 500;
  color: #1A1B21;
}

.mockup-nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border-radius: 4px;
  font-size: 12px;
  color: #6B7280;
  transition: all 0.15s ease;
}

.nav-item.active {
  background: #FFFFFF;
  color: #1A1B21;
}

.nav-icon {
  width: 14px;
  height: 14px;
  background: #9CA3AF;
  border-radius: 3px;
  opacity: 0.5;
}

.nav-item.active .nav-icon {
  background: #5E6AD2;
  opacity: 1;
}

.mockup-main {
  padding: 16px;
}

.mockup-header-row {
  margin-bottom: 16px;
}

.mockup-title {
  font-size: 14px;
  font-weight: 500;
  color: #1A1B21;
  margin-bottom: 4px;
}

.mockup-subtitle {
  font-size: 11px;
  color: #9CA3AF;
}

.mockup-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-bottom: 16px;
}

.mockup-card {
  background: #F7F8FA;
  border: 1px solid #E5E7EB;
  border-radius: 6px;
  padding: 10px;
}

.card-value {
  font-size: 16px;
  font-weight: 500;
  color: #1A1B21;
  margin-bottom: 2px;
}

.card-label {
  font-size: 10px;
  color: #9CA3AF;
}

.card-trend {
  font-size: 10px;
  color: #9CA3AF;
  margin-top: 4px;
}

.card-trend.up {
  color: #10B981;
}

.mockup-chart {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  height: 60px;
  padding: 0 4px;
}

.chart-bar {
  flex: 1;
  background: linear-gradient(180deg, #5E6AD2 0%, #7C88E8 100%);
  border-radius: 3px;
  opacity: 0.8;
}

/* Services Section */
.services-section {
  padding: 80px 24px;
  background: #F7F8FA;
}

.services-content {
  max-width: 1200px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: 48px;
}

.section-title {
  font-size: 32px;
  font-weight: 500;
  color: #1A1B21;
  letter-spacing: -0.3px;
  margin-bottom: 8px;
}

.section-subtitle {
  font-size: 15px;
  color: #6B7280;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.service-card {
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  padding: 20px;
  text-align: left;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
}

.service-card:hover {
  border-color: #5E6AD2;
  box-shadow: 0 4px 12px rgba(94, 106, 210, 0.08);
}

.service-icon {
  width: 36px;
  height: 36px;
  background: #F7F8FA;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #5E6AD2;
  margin-bottom: 12px;
  transition: all 0.2s ease;
}

.service-card:hover .service-icon {
  background: #5E6AD2;
  color: #FFFFFF;
}

.service-title {
  font-size: 14px;
  font-weight: 500;
  color: #1A1B21;
  margin-bottom: 6px;
}

.service-desc {
  font-size: 12px;
  color: #6B7280;
  line-height: 1.5;
}

/* Features Section */
.features-section {
  padding: 80px 24px;
  background: #FFFFFF;
}

.features-content {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: start;
}

.features-left {
  max-width: 480px;
}

.section-header-left {
  margin-bottom: 32px;
}

.features-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 28px;
}

.feature-item {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.feature-check {
  width: 20px;
  height: 20px;
  min-width: 20px;
  background: #5E6AD2;
  border-radius: 50%;
  margin-top: 2px;
  position: relative;
}

.feature-check::after {
  content: '';
  position: absolute;
  top: 6px;
  left: 6px;
  width: 6px;
  height: 10px;
  border: solid #FFFFFF;
  border-width: 0 1.5px 1.5px 0;
  transform: rotate(45deg);
}

.feature-info h4 {
  font-size: 14px;
  font-weight: 500;
  color: #1A1B21;
  margin-bottom: 4px;
}

.feature-info p {
  font-size: 13px;
  color: #6B7280;
  line-height: 1.5;
}

.btn-feature-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 500;
  color: #FFFFFF;
  background: #5E6AD2;
  border-radius: 6px;
  text-decoration: none;
  transition: all 0.15s ease;
}

.btn-feature-primary:hover {
  background: #525AC0;
}

/* Features Right - Showcase */
.features-right {
  display: flex;
  justify-content: center;
}

.feature-showcase {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 420px;
}

.showcase-card {
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.showcase-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.showcase-title-block {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.showcase-title {
  font-size: 13px;
  font-weight: 500;
  color: #1A1B21;
}

.showcase-subtitle {
  font-size: 11px;
  color: #9CA3AF;
}

.showcase-badge {
  padding: 3px 8px;
  background: #F7F8FA;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
  color: #6B7280;
}

.showcase-badge.positive {
  background: #ECFDF5;
  color: #059669;
}

.showcase-graph {
  margin-top: 8px;
}

.showcase-bars {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.bar-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.bar-label {
  width: 48px;
  font-size: 11px;
  color: #6B7280;
}

.bar-track {
  flex: 1;
  height: 8px;
  background: #F7F8FA;
  border-radius: 4px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #5E6AD2 0%, #7C88E8 100%);
  border-radius: 4px;
}

/* About Section */
.about-section {
  padding: 60px 24px;
  background: #F7F8FA;
}

.about-content {
  max-width: 1200px;
  margin: 0 auto;
}

.section-header-center {
  text-align: center;
  margin-bottom: 40px;
}

.about-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
}

.stat-card {
  text-align: center;
  padding: 20px;
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
}

.stat-card-number {
  font-size: 32px;
  font-weight: 500;
  color: #5E6AD2;
  letter-spacing: -0.5px;
  margin-bottom: 6px;
}

.stat-card-label {
  font-size: 13px;
  color: #6B7280;
}

/* CTA Section */
.cta-section {
  padding: 80px 24px;
  background: #FFFFFF;
  text-align: center;
}

.cta-content {
  max-width: 520px;
  margin: 0 auto;
}

.cta-title {
  font-size: 32px;
  font-weight: 500;
  color: #1A1B21;
  letter-spacing: -0.3px;
  margin-bottom: 12px;
}

.cta-description {
  font-size: 15px;
  color: #6B7280;
  margin-bottom: 28px;
}

.cta-actions {
  display: flex;
  justify-content: center;
  gap: 10px;
}

.btn-cta-primary {
  padding: 8px 20px;
  font-size: 14px;
  font-weight: 500;
  color: #FFFFFF;
  background: #5E6AD2;
  border-radius: 6px;
  text-decoration: none;
  transition: all 0.15s ease;
}

.btn-cta-primary:hover {
  background: #525AC0;
}

.btn-cta-secondary {
  padding: 8px 20px;
  font-size: 14px;
  font-weight: 500;
  color: #6B7280;
  background: transparent;
  border: 1px solid #E5E7EB;
  border-radius: 6px;
  text-decoration: none;
  transition: all 0.15s ease;
}

.btn-cta-secondary:hover {
  color: #1A1B21;
  border-color: #D1D5DB;
  background: #F7F8FA;
}

/* Footer */
.landing-footer {
  padding: 32px 24px;
  background: #F7F8FA;
  border-top: 1px solid #E5E7EB;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.footer-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 8px;
}

.footer-name {
  font-size: 13px;
  font-weight: 500;
  color: #1A1B21;
}

.footer-description {
  font-size: 12px;
  color: #9CA3AF;
}

.footer-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}

.footer-links {
  display: flex;
  gap: 24px;
}

.footer-link {
  font-size: 12px;
  color: #6B7280;
  text-decoration: none;
  transition: color 0.15s ease;
}

.footer-link:hover {
  color: #1A1B21;
}

.footer-copyright {
  font-size: 11px;
  color: #9CA3AF;
}

/* Responsive */
@media (max-width: 1024px) {
  .hero-content {
    grid-template-columns: 1fr;
    gap: 48px;
  }

  .hero-right {
    order: -1;
  }

  .linear-mockup {
    max-width: 400px;
    margin: 0 auto;
  }

  .services-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .features-content {
    grid-template-columns: 1fr;
    gap: 48px;
  }

  .features-right {
    order: -1;
  }

  .about-stats {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .header-nav {
    display: none;
  }

  .hero-section {
    padding: 100px 16px 60px;
  }

  .hero-title {
    font-size: 28px;
  }

  .hero-description {
    font-size: 14px;
  }

  .hero-stats {
    flex-wrap: wrap;
    gap: 16px;
  }

  .hero-right {
    display: none;
  }

  .hero-actions {
    flex-direction: column;
    align-items: flex-start;
  }

  .services-section {
    padding: 48px 16px;
  }

  .services-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .service-card {
    padding: 16px;
  }

  .features-section {
    padding: 48px 16px;
  }

  .features-content {
    gap: 32px;
  }

  .features-right {
    display: none;
  }

  .about-section {
    padding: 40px 16px;
  }

  .about-stats {
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .stat-card {
    padding: 16px 12px;
  }

  .stat-card-number {
    font-size: 24px;
  }

  .cta-section {
    padding: 48px 16px;
  }

  .cta-title {
    font-size: 24px;
  }

  .cta-actions {
    flex-direction: column;
    align-items: center;
  }

  .footer-content {
    flex-direction: column;
    gap: 24px;
    text-align: center;
  }

  .footer-left {
    flex-direction: column;
  }

  .footer-right {
    align-items: center;
  }

  .footer-links {
    flex-wrap: wrap;
    justify-content: center;
    gap: 16px;
  }
}
</style>
