import api from './request'

export function login(data) {
  return api.post('/auth/login', data)
}

export function register(data) {
  return api.post('/auth/register', data)
}

export function getProfile() {
  return api.get('/auth/profile')
}

export function updateProfile(data) {
  return api.put('/auth/profile', data)
}

export function changePassword(data) {
  return api.put('/auth/change-password', data)
}

export function forgotPassword(data) {
  return api.post('/auth/forgot-password', data)
}

export function resetPassword(data) {
  return api.post('/auth/reset-password', data)
}

export function switchRole(role) {
  return api.post('/auth/switch-role', { role })
}
