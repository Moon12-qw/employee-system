import api from './request'

export function getStatistics() {
  return api.get('/statistics')
}
