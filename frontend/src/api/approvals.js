import api from './request'

export function getApprovals(params) {
  return api.get('/approvals', { params })
}

export function getMyPendingApprovals() {
  return api.get('/approvals/my-pending')
}

export function getApproval(id) {
  return api.get(`/approvals/${id}`)
}

export function createApproval(data) {
  return api.post('/approvals', data)
}

export function approveApproval(id, data) {
  return api.post(`/approvals/${id}/approve`, data)
}

export function cancelApproval(id) {
  return api.post(`/approvals/${id}/cancel`)
}
