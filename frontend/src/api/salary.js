import api from './request'

export function getSalaryRecords(params) {
  return api.get('/salary', { params })
}

export function getSalaryRecord(id) {
  return api.get(`/salary/${id}`)
}

export function createSalaryRecord(data) {
  return api.post('/salary', data)
}

export function updateSalaryRecord(id, data) {
  return api.put(`/salary/${id}`, data)
}

export function deleteSalaryRecord(id) {
  return api.delete(`/salary/${id}`)
}

export function getSalaryStatistics(params) {
  return api.get('/salary/statistics', { params })
}
