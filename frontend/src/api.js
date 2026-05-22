import axios from 'axios'

const BASE = 'http://localhost:8000'

const api = axios.create({
  baseURL: BASE,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
})

export const getAlerts = (limit = 50, severity = null) => {
  const params = { limit }
  if (severity) params.severity = severity
  return api.get('/alerts', { params })
}

export const getAlertStats = () => api.get('/alerts/stats')

export const getLogs = (limit = 100) => api.get('/logs', { params: { limit } })

export const predict = (flowData) => api.post('/predict', flowData)

export const clearAlerts = () => api.delete('/alerts/clear')

export const healthCheck = () => api.get('/')
