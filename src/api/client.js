const API_BASE = import.meta.env.VITE_API_URL || '/api'

export async function apiClient(endpoint, options = {}) {
  const { method = 'GET', body, headers = {} } = options

  const config = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  }

  if (body) config.body = JSON.stringify(body)

  const token = localStorage.getItem('aurex_token')
  if (token) config.headers.Authorization = `Bearer ${token}`

  const response = await fetch(`${API_BASE}${endpoint}`, config)

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || `Request failed: ${response.status}`)
  }

  return response.json()
}
