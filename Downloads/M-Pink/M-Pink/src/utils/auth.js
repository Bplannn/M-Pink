// Simple client-side auth utilities using localStorage
// NOTE: This is for demo/learning only. Do NOT use this in production.

const USERS_KEY = 'm-ping-users'
const CURRENT_USER_KEY = 'm-ping-user'

function _loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
  } catch (e) {
    return []
  }
}

function _saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function _encode(pwd) {
  // very simple encoding for demonstration only
  return btoa(pwd)
}

export function registerUser({ name, email, password }) {
  if (!email || !password || !name) {
    return { success: false, message: 'Semua field harus diisi' }
  }

  const users = _loadUsers()
  const exists = users.find((u) => u.email === email)
  if (exists) {
    return { success: false, message: 'Email sudah terdaftar' }
  }

  users.push({ name, email, password: _encode(password) })
  _saveUsers(users)
  // auto-login after register
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ name, email }))
  window.dispatchEvent(new Event('authChanged'))
  return { success: true }
}

export function loginUser({ email, password }) {
  if (!email || !password) return { success: false, message: 'Email dan password diperlukan' }

  const users = _loadUsers()
  const user = users.find((u) => u.email === email && u.password === _encode(password))
  if (!user) return { success: false, message: 'Email atau password salah' }

  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ name: user.name, email: user.email }))
  window.dispatchEvent(new Event('authChanged'))
  return { success: true }
}

export function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY)
  window.dispatchEvent(new Event('authChanged'))
}

export function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(CURRENT_USER_KEY)) || null
  } catch (e) {
    return null
  }
}
