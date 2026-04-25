import api from './request'

export function getAttendanceRecords(params) {
  return api.get('/attendance', { params })
}

export function checkIn(data) {
  return api.post('/attendance/check-in', data)
}

export function checkOut(data) {
  return api.post('/attendance/check-out', data)
}

export function getAttendanceStatistics(params) {
  return api.get('/attendance/statistics', { params })
}

export function updateAttendanceRecord(id, data) {
  return api.put(`/attendance/${id}`, data)
}
