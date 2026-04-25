import { defineStore } from 'pinia'
import { getProfile, switchRole } from '../api/auth'

export const useUserStore = defineStore('user', {
  state: () => ({
    userInfo: null,
    token: localStorage.getItem('token') || null,
    isLoading: false
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
    userInitial: (state) => {
      if (!state.userInfo) return ''
      const name = state.userInfo.first_name || state.userInfo.username || ''
      return name.charAt(0)
    },
    roleLabel: (state) => {
      if (!state.userInfo) return ''
      const roleMap = {
        admin: '系统管理员',
        manager: '部门经理',
        employee: '普通员工'
      }
      return roleMap[state.userInfo.role] || state.userInfo.role
    },
    displayName: (state) => {
      if (!state.userInfo) return '用户'
      const firstName = state.userInfo.first_name || ''
      const lastName = state.userInfo.last_name || ''
      return (firstName + lastName) || state.userInfo.username || '用户'
    }
  },

  actions: {
    async loadUserInfo() {
      try {
        this.isLoading = true
        const res = await getProfile()
        if (res.data) {
          this.userInfo = res.data
        }
      } catch (error) {
        console.error('获取用户信息失败:', error)
      } finally {
        this.isLoading = false
      }
    },

    login(token, user) {
      this.token = token
      this.userInfo = user
      localStorage.setItem('token', token)
    },

    logout() {
      this.token = null
      this.userInfo = null
      localStorage.removeItem('token')
    },

    updateInfo(data) {
      this.userInfo = { ...this.userInfo, ...data }
    },

    async switchUserRole(role) {
      try {
        const res = await switchRole(role)
        this.userInfo = { ...this.userInfo, role }
        this.token = res.data.token
        localStorage.setItem('token', res.data.token)
        return res.data
      } catch (error) {
        console.error('切换角色失败:', error)
        throw error
      }
    }
  },

  persist: {
    storage: localStorage,
    paths: ['userInfo', 'token']
  }
})
