<template>
  <router-view />
</template>

<script setup>
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --bg-primary: #FFFFFF;
  --bg-surface: #FFFFFF;
  --bg-surface-hover: #F7F8FA;
  --bg-elevated: #F7F8FA;
  --text-primary: #1A1B21;
  --text-secondary: #6B7280;
  --text-tertiary: #9CA3AF;
  --accent-primary: #5E6AD2;
  --accent-hover: #525AC0;
  --accent-muted: rgba(94, 106, 210, 0.15);
  --lavender: #8B83FF;
  --success: #10B981;
  --warning: #F59E0B;
  --error: #EF4444;
  --info: #5E6AD2;
  --border-primary: #E5E7EB;
  --border-secondary: rgba(0, 0, 0, 0.05);
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.08);
  --shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.12);
  --shadow-glow: 0 0 20px rgba(94, 106, 210, 0.2);
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 12px;
  --spacing-lg: 16px;
  --spacing-xl: 24px;
  --spacing-2xl: 32px;
  --sidebar-width: 220px;
  --base-font-size: 14px;
}

:root[data-theme="dark"] {
  --bg-primary: #08090A;
  --bg-surface: #151516;
  --bg-surface-hover: #1C1C1E;
  --bg-elevated: #1E1E20;
  --text-primary: #F2F2F3;
  --text-secondary: #8A8F98;
  --text-tertiary: #5C5F66;
  --accent-primary: #5E6AD2;
  --accent-hover: #7C85E0;
  --accent-muted: rgba(94, 106, 210, 0.15);
  --lavender: #A1A7C1;
  --success: #3ECF8E;
  --warning: #F5A524;
  --error: #F25A5A;
  --info: #5E6AD2;
  --border-primary: rgba(255, 255, 255, 0.08);
  --border-secondary: rgba(255, 255, 255, 0.05);
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.4);
  --shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.5);
  --shadow-glow: 0 0 20px rgba(94, 106, 210, 0.3);
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: var(--base-font-size);
  color: var(--text-primary);
  background: var(--bg-primary);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  letter-spacing: -0.01em;
  transition: background-color 0.3s ease, color 0.3s ease;
}

:root.sidebar-compact {
  --sidebar-width: 64px;
}

:root.sidebar-compact .sidebar-title,
:root.sidebar-compact .nav-section-title,
:root.sidebar-compact .nav-badge,
:root.sidebar-compact .user-info {
  display: none;
}

:root.sidebar-compact .nav-item {
  justify-content: center;
  padding: 10px;
  margin: 2px 4px;
}

:root.sidebar-compact .sidebar-header {
  justify-content: center;
}

:root.sidebar-compact .sidebar-nav {
  padding: 8px 0;
}

:root.sidebar-compact .nav-item svg {
  margin: 0;
}

:root.sidebar-compact .sidebar-footer {
  justify-content: center;
  padding: 12px 8px;
}

:root.sidebar-compact .user-profile {
  justify-content: center;
  padding: 8px;
}

:root.sidebar-compact .user-avatar {
  margin: 0 auto;
}

/* 移动端全局响应式 */
@media (max-width: 768px) {
  :root {
    --base-font-size: 13px;
  }
  
  body {
    overflow-x: hidden;
  }
  
  /* 全局移动端通用样式 */
  .hamburger-btn {
    display: flex !important;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    background: transparent;
    border: 1px solid var(--border-primary, #E5E7EB);
    border-radius: var(--radius-md, 6px);
    cursor: pointer;
    color: var(--text-secondary, #6B7280);
    flex-shrink: 0;
  }
  
  .hamburger-btn:hover {
    background: var(--bg-surface-hover, #F7F8FA);
    color: var(--text-primary, #1A1B21);
  }
  
  .sidebar-close-btn {
    display: flex !important;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    background: transparent;
    border: none;
    color: var(--text-secondary, #6B7280);
    cursor: pointer;
    border-radius: var(--radius-sm, 4px);
    margin-left: auto;
  }
  
  .sidebar-close-btn:hover {
    background: var(--bg-surface-hover, #F7F8FA);
    color: var(--text-primary, #1A1B21);
  }
}

/* 桌面端隐藏移动端按钮 */
@media (min-width: 769px) {
  .hamburger-btn,
  .sidebar-close-btn {
    display: none !important;
  }
}
</style>
