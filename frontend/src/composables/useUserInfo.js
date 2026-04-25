import { ref, onMounted } from 'vue'
import { getProfile } from '../api/auth'

const userInfo = ref(null)
const isLoading = ref(false)

export function useUserInfo() {
  const loadUserInfo = async () => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      userInfo.value = JSON.parse(storedUser)
    }

    try {
      isLoading.value = true
      const res = await getProfile()
      if (res.success || res.data) {
        userInfo.value = res.data || res
        localStorage.setItem('user', JSON.stringify(userInfo.value))
      }
    } catch (error) {
      console.error('获取用户信息失败:', error)
    } finally {
      isLoading.value = false
    }
  }

  const updateUserInfo = (data) => {
    userInfo.value = { ...userInfo.value, ...data }
    localStorage.setItem('user', JSON.stringify(userInfo.value))
  }

  const clearUserInfo = () => {
    userInfo.value = null
    localStorage.removeItem('user')
  }

  const userInitial = () => {
    if (!userInfo.value) return ''
    const name = userInfo.value.first_name || userInfo.value.username || ''
    return name.charAt(0)
  }

  const roleLabel = () => {
    if (!userInfo.value) return ''
    const roleMap = {
      admin: '系统管理员',
      manager: '部门经理',
      employee: '普通员工'
    }
    return roleMap[userInfo.value.role] || userInfo.value.role
  }

  onMounted(() => {
    if (!userInfo.value) {
      loadUserInfo()
    }
  })

  return {
    userInfo,
    isLoading,
    loadUserInfo,
    updateUserInfo,
    clearUserInfo,
    userInitial,
    roleLabel
  }
}
