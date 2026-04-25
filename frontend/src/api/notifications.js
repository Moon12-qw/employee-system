import api from './request'

export function getNotifications(params) {
  return api.get('/notifications', { params })
}

export function getNotification(id) {
  return api.get(`/notifications/${id}`)
}

export function markAsRead(id) {
  return api.put(`/notifications/${id}/read`)
}

export function markAllAsRead() {
  return api.put('/notifications/read-all')
}

export function deleteNotification(id) {
  return api.delete(`/notifications/${id}`)
}

export function getUnreadCount() {
  return api.get('/notifications/unread-count')
}
