import api from './request'

export function getSystemSettings() {
  return api.get('/settings/system')
}

export function updateSystemSettings(data) {
  return api.put('/settings/system', data)
}

export function getDepartments() {
  return api.get('/settings/departments')
}

export function createDepartment(data) {
  return api.post('/settings/departments', data)
}

export function updateDepartment(id, data) {
  return api.put(`/settings/departments/${id}`, data)
}

export function deleteDepartment(id) {
  return api.delete(`/settings/departments/${id}`)
}
