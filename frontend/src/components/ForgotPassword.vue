<template>
  <div class="forgot-container">
    <div class="forgot-background">
      <div class="grid-pattern"></div>
      <div class="gradient-orb orb-1"></div>
      <div class="gradient-orb orb-2"></div>
    </div>

    <div class="forgot-content">
      <div class="forgot-brand">
        <div class="brand-logo">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <rect width="40" height="40" rx="8" fill="#5E6AD2"/>
            <path d="M20 10L28 16V28H12V16L20 10Z" fill="white"/>
            <path d="M20 18L24 21V26H16V21L20 18Z" fill="#5E6AD2"/>
          </svg>
        </div>
        <h1 class="brand-title">员工管理系统</h1>
        <p class="brand-subtitle">高效、精准、现代化的团队管理工具</p>
      </div>

      <div class="forgot-card">
        <div class="forgot-header">
          <div class="forgot-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              <circle cx="12" cy="16" r="1"/>
            </svg>
          </div>
          <h2 class="forgot-title">忘记密码</h2>
          <p class="forgot-subtitle">请输入您注册时使用的邮箱地址，我们将向您发送密码重置链接</p>
        </div>

        <div v-if="step === 1">
          <form @submit.prevent="handleSendResetLink" class="forgot-form">
            <div class="form-group">
              <label class="form-label" for="email">邮箱地址</label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                class="form-input"
                placeholder="name@company.com"
                required
              />
            </div>

            <button type="submit" class="btn-primary" :disabled="isLoading">
              <span v-if="isLoading" class="loading-spinner"></span>
              {{ isLoading ? '发送中...' : '发送重置链接' }}
            </button>
          </form>

          <div class="forgot-footer">
            <p>记得密码了？<router-link to="/login" class="login-link">返回登录</router-link></p>
          </div>
        </div>

        <div v-if="step === 2" class="success-state">
          <div class="success-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <h3 class="success-title">邮件已发送</h3>
          <p class="success-message">
            我们已向 <strong>{{ form.email }}</strong> 发送了一封密码重置邮件。<br/>
            请检查您的收件箱，并按照邮件中的说明完成密码重置。
          </p>
          <div class="success-tips">
            <p class="tip-title">温馨提示：</p>
            <ul class="tip-list">
              <li>如果没有收到邮件，请检查垃圾邮件文件夹</li>
              <li>链接有效期为 30 分钟</li>
              <li>如果遇到问题，请联系系统管理员</li>
            </ul>
          </div>
          <button class="btn-primary" @click="goToLogin">
            返回登录
          </button>
          <button class="btn-text" @click="resendEmail">
            重新发送
          </button>
        </div>

        <div v-if="step === 3" class="reset-password-state">
          <h3 class="reset-title">设置新密码</h3>
          <p class="reset-subtitle">请输入您的新密码</p>
          
          <form @submit.prevent="handleResetPassword" class="reset-form">
            <div class="form-group">
              <label class="form-label" for="newPassword">新密码</label>
              <div class="password-wrapper">
                <input
                  id="newPassword"
                  v-model="resetForm.newPassword"
                  :type="showNewPassword ? 'text' : 'password'"
                  class="form-input"
                  placeholder="至少6位字符"
                  required
                />
                <button
                  type="button"
                  class="password-toggle"
                  @click="showNewPassword = !showNewPassword"
                >
                  <svg v-if="!showNewPassword" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                  <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                </button>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="confirmPassword">确认新密码</label>
              <div class="password-wrapper">
                <input
                  id="confirmPassword"
                  v-model="resetForm.confirmPassword"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  class="form-input"
                  placeholder="请再次输入新密码"
                  required
                />
                <button
                  type="button"
                  class="password-toggle"
                  @click="showConfirmPassword = !showConfirmPassword"
                >
                  <svg v-if="!showConfirmPassword" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                  <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                </button>
              </div>
            </div>

            <button type="submit" class="btn-primary" :disabled="isLoading">
              <span v-if="isLoading" class="loading-spinner"></span>
              {{ isLoading ? '重置中...' : '确认重置' }}
            </button>
          </form>
        </div>
      </div>
    </div>

    <Transition name="toast">
      <div v-if="showToast" class="toast-notification" :class="{ 'toast-success': !toastError, 'toast-error': toastError }">
        <svg v-if="!toastError" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
        <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <line x1="15" y1="9" x2="9" y2="15"/>
          <line x1="9" y1="9" x2="15" y2="15"/>
        </svg>
        <span>{{ toastMessage }}</span>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const form = reactive({
  email: ''
})

const resetForm = reactive({
  newPassword: '',
  confirmPassword: ''
})

const showNewPassword = ref(false)
const showConfirmPassword = ref(false)
const isLoading = ref(false)
const step = ref(1)
const showToast = ref(false)
const toastMessage = ref('')
const toastError = ref(false)

const showToastMessage = (message, error = false) => {
  toastMessage.value = message
  toastError.value = error
  showToast.value = true
  setTimeout(() => {
    showToast.value = false
  }, 3000)
}

const handleSendResetLink = async () => {
  isLoading.value = true
  
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  isLoading.value = false
  step.value = 2
}

const resendEmail = async () => {
  isLoading.value = true
  
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  isLoading.value = false
  showToastMessage('重置邮件已重新发送', false)
}

const handleResetPassword = async () => {
  if (resetForm.newPassword.length < 6) {
    showToastMessage('密码长度不能少于6位', true)
    return
  }

  if (resetForm.newPassword !== resetForm.confirmPassword) {
    showToastMessage('两次输入的密码不一致', true)
    return
  }

  isLoading.value = true
  
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  isLoading.value = false
  showToastMessage('密码重置成功！即将跳转到登录页面', false)
  
  setTimeout(() => {
    router.push('/login')
  }, 2000)
}

const goToLogin = () => {
  router.push('/login')
}
</script>

<style scoped>
.forgot-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  position: relative;
  overflow: hidden;
}

.forgot-background {
  position: absolute;
  inset: 0;
  background: var(--bg-primary);
}

.grid-pattern {
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
  background-size: 60px 60px;
}

.gradient-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.15;
}

.orb-1 {
  width: 600px;
  height: 600px;
  background: var(--accent-primary);
  top: -200px;
  right: -100px;
}

.orb-2 {
  width: 400px;
  height: 400px;
  background: var(--lavender);
  bottom: -100px;
  left: -50px;
}

.forgot-content {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 480px;
}

.forgot-brand {
  text-align: center;
  margin-bottom: 32px;
}

.brand-logo {
  margin-bottom: 16px;
}

.brand-title {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: -0.5px;
  margin-bottom: 8px;
}

.brand-subtitle {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.forgot-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  padding: 32px;
  box-shadow: var(--shadow-lg);
}

.forgot-header {
  text-align: center;
  margin-bottom: 32px;
}

.forgot-icon {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
  color: var(--accent-primary);
}

.forgot-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: -0.3px;
  margin-bottom: 8px;
}

.forgot-subtitle {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.forgot-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-label {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-secondary);
  letter-spacing: -0.1px;
}

.form-input {
  width: 100%;
  padding: 12px 14px;
  font-size: 14px;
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

.form-input::placeholder {
  color: var(--text-tertiary);
}

.password-wrapper {
  position: relative;
}

.password-toggle {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: var(--text-tertiary);
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s ease;
}

.password-toggle:hover {
  color: var(--text-secondary);
}

.btn-primary {
  width: 100%;
  padding: 12px 16px;
  font-size: 14px;
  font-weight: 500;
  color: white;
  background: var(--accent-primary);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: inherit;
  margin-top: 4px;
}

.btn-primary:hover:not(:disabled) {
  background: var(--accent-hover);
  box-shadow: var(--shadow-glow);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.loading-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.forgot-footer {
  text-align: center;
  margin-top: 24px;
  font-size: 13px;
  color: var(--text-secondary);
}

.login-link {
  color: var(--accent-primary);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s ease;
}

.login-link:hover {
  color: var(--accent-hover);
}

.success-state {
  text-align: center;
}

.success-icon {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
  color: var(--success);
}

.success-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.success-message {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 24px;
}

.success-message strong {
  color: var(--text-primary);
}

.success-tips {
  text-align: left;
  background: var(--bg-primary);
  border: 1px solid var(--border-secondary);
  border-radius: var(--radius-md);
  padding: 16px;
  margin-bottom: 24px;
}

.tip-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.tip-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.tip-list li {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.6;
  padding-left: 16px;
  position: relative;
}

.tip-list li::before {
  content: '•';
  position: absolute;
  left: 4px;
  color: var(--text-tertiary);
}

.btn-text {
  width: 100%;
  padding: 12px 16px;
  font-size: 14px;
  font-weight: 500;
  color: var(--accent-primary);
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
  margin-top: 8px;
}

.btn-text:hover {
  background: var(--accent-muted);
}

.reset-password-state {
  text-align: center;
}

.reset-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.reset-subtitle {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 24px;
}

.reset-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
  text-align: left;
}

.toast-notification {
  position: fixed;
  top: 24px;
  right: 24px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  font-size: 13px;
  font-weight: 500;
  background: var(--bg-surface);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  z-index: 2000;
}

.toast-success {
  color: var(--success);
}

.toast-error {
  color: var(--error);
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
</style>
