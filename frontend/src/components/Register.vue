<template>
  <div class="register-container">
    <div class="register-background">
      <div class="grid-pattern"></div>
      <div class="gradient-orb orb-1"></div>
      <div class="gradient-orb orb-2"></div>
    </div>

    <div class="register-content">
      <div class="register-brand">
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

      <div class="register-card">
        <div class="register-header">
          <h2 class="register-title">创建账户</h2>
          <p class="register-subtitle">填写以下信息完成注册</p>
        </div>

        <form @submit.prevent="handleRegister" class="register-form">
          <div class="form-group">
            <label class="form-label" for="username">用户名</label>
            <input
              id="username"
              v-model="form.username"
              type="text"
              class="form-input"
              placeholder="请输入用户名"
              required
            />
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="firstName">姓</label>
              <input
                id="firstName"
                v-model="form.firstName"
                type="text"
                class="form-input"
                placeholder="请输入姓"
                required
              />
            </div>
            <div class="form-group">
              <label class="form-label" for="lastName">名</label>
              <input
                id="lastName"
                v-model="form.lastName"
                type="text"
                class="form-input"
                placeholder="请输入名"
                required
              />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="employeeNo">工号</label>
            <input
              id="employeeNo"
              v-model="form.employeeNo"
              type="text"
              class="form-input"
              placeholder="请输入工号"
              required
            />
          </div>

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

          <div class="form-group">
            <label class="form-label" for="phone">手机号码</label>
            <input
              id="phone"
              v-model="form.phone"
              type="tel"
              class="form-input"
              placeholder="请输入手机号码"
              required
            />
          </div>

          <div class="form-group">
            <label class="form-label" for="department">部门</label>
            <select id="department" v-model="form.departmentId" class="form-input">
              <option value="">请选择部门（可选）</option>
              <option value="1">人力资源部</option>
              <option value="2">技术研发部</option>
              <option value="3">财务部</option>
              <option value="4">市场部</option>
              <option value="5">运营部</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="password">密码</label>
            <div class="password-wrapper">
              <input
                id="password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                class="form-input"
                placeholder="至少6位字符"
                required
              />
              <button
                type="button"
                class="password-toggle"
                @click="showPassword = !showPassword"
              >
                <svg v-if="!showPassword" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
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
            <label class="form-label" for="confirmPassword">确认密码</label>
            <div class="password-wrapper">
              <input
                id="confirmPassword"
                v-model="form.confirmPassword"
                :type="showConfirmPassword ? 'text' : 'password'"
                class="form-input"
                placeholder="请再次输入密码"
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

          <div class="form-group">
            <label class="checkbox-label">
              <input type="checkbox" v-model="form.agreeTerms" required />
              <span class="checkbox-custom"></span>
              <span class="checkbox-text">我已阅读并同意<a href="#" class="terms-link">服务条款</a>和<a href="#" class="terms-link">隐私政策</a></span>
            </label>
          </div>

          <button type="submit" class="btn-primary" :disabled="isLoading">
            <span v-if="isLoading" class="loading-spinner"></span>
            {{ isLoading ? '注册中...' : '注册' }}
          </button>
        </form>

        <div class="register-footer">
          <p>已有账户？<router-link to="/login" class="login-link">立即登录</router-link></p>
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
import { register } from '../api/auth'

const router = useRouter()

const form = reactive({
  username: '',
  email: '',
  phone: '',
  firstName: '',
  lastName: '',
  employeeNo: '',
  departmentId: '',
  password: '',
  confirmPassword: '',
  agreeTerms: false
})

const showPassword = ref(false)
const showConfirmPassword = ref(false)
const isLoading = ref(false)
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

const handleRegister = async () => {
  if (form.password !== form.confirmPassword) {
    showToastMessage('两次输入的密码不一致', true)
    return
  }

  if (form.password.length < 6) {
    showToastMessage('密码长度不能少于6位', true)
    return
  }

  isLoading.value = true

  try {
    await register({
      username: form.username,
      password: form.password,
      email: form.email,
      phone: form.phone,
      first_name: form.firstName,
      last_name: form.lastName,
      employee_no: form.employeeNo,
      department_id: form.departmentId || null
    })

    showToastMessage('注册成功！即将跳转到登录页面', false)
    setTimeout(() => {
      router.push('/login')
    }, 2000)
  } catch (error) {
    showToastMessage(error.message || '注册失败，请重试', true)
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.register-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  position: relative;
  overflow: hidden;
  background: #FFFFFF;
}

.register-background {
  position: absolute;
  inset: 0;
  background: #FFFFFF;
}

.grid-pattern {
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(rgba(94, 106, 210, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(94, 106, 210, 0.03) 1px, transparent 1px);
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
  background: #5E6AD2;
  top: -200px;
  right: -100px;
}

.orb-2 {
  width: 400px;
  height: 400px;
  background: #8B83FF;
  bottom: -100px;
  left: -50px;
}

.register-content {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 520px;
}

.register-brand {
  text-align: center;
  margin-bottom: 32px;
}

.brand-logo {
  margin-bottom: 16px;
}

.brand-title {
  font-size: 24px;
  font-weight: 600;
  color: #1A1B21;
  letter-spacing: -0.5px;
  margin-bottom: 8px;
}

.brand-subtitle {
  font-size: 14px;
  color: #6B7280;
  line-height: 1.5;
}

.register-card {
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  padding: 32px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.register-header {
  margin-bottom: 24px;
}

.register-title {
  font-size: 20px;
  font-weight: 600;
  color: #1A1B21;
  letter-spacing: -0.3px;
  margin-bottom: 8px;
}

.register-subtitle {
  font-size: 14px;
  color: #6B7280;
}

.register-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.form-row {
  display: flex;
  gap: 12px;
}

.form-row .form-group {
  flex: 1;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  font-size: 13px;
  font-weight: 500;
  color: #6B7280;
  letter-spacing: -0.1px;
}

.form-input {
  width: 100%;
  padding: 12px 14px;
  font-size: 14px;
  color: #1A1B21;
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 6px;
  outline: none;
  transition: all 0.2s ease;
  font-family: inherit;
}

.form-input:focus {
  border-color: #5E6AD2;
  box-shadow: 0 0 0 2px rgba(94, 106, 210, 0.15);
}

.form-input::placeholder {
  color: #9CA3AF;
}

select.form-input {
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 36px;
}

select.form-input option {
  background: #FFFFFF;
  color: #1A1B21;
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
  color: #9CA3AF;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s ease;
}

.password-toggle:hover {
  color: #6B7280;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  cursor: pointer;
}

.checkbox-label input {
  display: none;
}

.checkbox-custom {
  width: 18px;
  height: 18px;
  min-width: 18px;
  border: 1px solid #E5E7EB;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  margin-top: 1px;
}

.checkbox-label input:checked + .checkbox-custom {
  background: #5E6AD2;
  border-color: #5E6AD2;
}

.checkbox-label input:checked + .checkbox-custom::after {
  content: '';
  width: 5px;
  height: 9px;
  border: 2px solid white;
  border-top: none;
  border-left: none;
  transform: rotate(45deg) translateY(-1px);
}

.checkbox-text {
  font-size: 13px;
  color: #6B7280;
  line-height: 1.4;
}

.terms-link {
  color: #5E6AD2;
  text-decoration: none;
  font-weight: 500;
}

.terms-link:hover {
  color: #525AC0;
  text-decoration: underline;
}

.btn-primary {
  width: 100%;
  padding: 12px 16px;
  font-size: 14px;
  font-weight: 500;
  color: white;
  background: #5E6AD2;
  border: none;
  border-radius: 6px;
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
  background: #525AC0;
  box-shadow: 0 4px 12px rgba(94, 106, 210, 0.3);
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

.register-footer {
  text-align: center;
  margin-top: 24px;
  font-size: 13px;
  color: #6B7280;
}

.login-link {
  color: #5E6AD2;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s ease;
}

.login-link:hover {
  color: #525AC0;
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
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  z-index: 2000;
}

.toast-success {
  color: #10B981;
}

.toast-error {
  color: #EF4444;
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
