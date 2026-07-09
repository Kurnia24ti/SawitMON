/**
 * Session helpers for app authentication and role-based access.
 */
const STORAGE_KEY = 'sawitmon_session'
const TOKEN_KEY = 'sawitmon_token'

const accounts = [
  {
    name: 'Ibu Santi',
    email: 'santi@kebun.com',
    password: 'pemilik123',
    role: 'pemilik',
  },
  {
    name: 'Budi',
    email: 'budi@kebun.com',
    password: 'petani123',
    role: 'petani',
  },
]

export function authenticate(email, password) {
  const user = accounts.find(
    (account) => account.email === email.trim().toLowerCase() && account.password === password.trim(),
  )
  if (!user) return null
  return { name: user.name, email: user.email, role: user.role }
}

export function saveSession(user, token = null) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user))

  if (token) {
    localStorage.setItem(TOKEN_KEY, token)
  }
}

export function clearSession() {
  localStorage.removeItem(STORAGE_KEY)
  localStorage.removeItem(TOKEN_KEY)
}

export function getSession() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function getSessionRole() {
  return getSession()?.role || null
}

export function isPemilik() {
  return getSessionRole() === 'pemilik'
}

export function isPetani() {
  return getSessionRole() === 'petani'
}

export function getRolePath() {
  const role = getSessionRole() || 'petani'
  return `/${role}`
}

export function buildRolePath(path) {
  const rolePath = getRolePath()
  if (!path) return rolePath
  return path.startsWith('/') ? `${rolePath}${path}` : `${rolePath}/${path}`
}

export function getCurrentUser() {
  return getSession()
}
