import api from './request'

export function getPerformanceReviews(params) {
  return api.get('/performance', { params })
}

export function getPerformanceReview(id) {
  return api.get(`/performance/${id}`)
}

export function createPerformanceReview(data) {
  return api.post('/performance', data)
}

export function updatePerformanceReview(id, data) {
  return api.put(`/performance/${id}`, data)
}

export function deletePerformanceReview(id) {
  return api.delete(`/performance/${id}`)
}

export function getPerformanceStatistics() {
  return api.get('/performance/statistics')
}

export const createReview = createPerformanceReview
export const updateReview = updatePerformanceReview
export const deleteReview = deletePerformanceReview
