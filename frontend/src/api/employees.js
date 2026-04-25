import api from './request'

export function getEmployees(params) {
  return api.get('/employees', { params })
}

export function getEmployee(id) {
  return api.get(`/employees/${id}`)
}

export function createEmployee(data) {
  return api.post('/employees', data)
}

export function updateEmployee(id, data) {
  return api.put(`/employees/${id}`, data)
}

export function deleteEmployee(id) {
  return api.delete(`/employees/${id}`)
}

export function getEmployeeStatistics() {
  return api.get('/employees/statistics')
}
