/**
 * API Configuration untuk Backend Laravel SawitMON
 * Perbarui baseURL sesuai dengan server Laravel Anda
 */
import axios from 'axios'

// Configuration (use Vite env variables)
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'
const TOKEN_KEY = 'sawitmon_token'
const USER_KEY = 'sawitmon_user'

// Axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Handle responses
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

function getErrorMessage(error, defaultMessage) {
  if (error?.response) {
    const payload = error.response.data
    const message =
      payload?.message ||
      (typeof payload === 'string' ? payload : null) ||
      (payload?.errors && Object.values(payload.errors).flat().join(' '))

    return message || `Server error (${error.response.status})`
  }

  if (error?.request) {
    return 'Tidak dapat terhubung ke server. Pastikan backend Laravel berjalan di http://localhost:8000'
  }

  return defaultMessage
}

// ============= Authentication =============

function unwrapResponse(response) {
  const payload = response?.data

  if (!payload) {
    return {}
  }

  return payload?.data ? payload.data : payload
}

export async function loginWithAPI(email, password) {
  try {
    const response = await apiClient.post('/auth/login', { email, password })
    const data = unwrapResponse(response)
    const { user, token } = data

    if (!user || !token) {
      throw new Error('Respons login tidak valid dari server')
    }

    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(USER_KEY, JSON.stringify(user))

    return user
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Login gagal'), { cause: error })
  }
}

export async function registerWithAPI(name, email, password, role = 'petani') {
  try {
    const response = await apiClient.post('/auth/register', {
      name,
      email,
      password,
      password_confirmation: password,
      role,
    })
    const data = unwrapResponse(response)
    const { user, token } = data

    if (!user || !token) {
      throw new Error('Respons registrasi tidak valid dari server')
    }

    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(USER_KEY, JSON.stringify(user))

    return user
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Registrasi gagal'), { cause: error })
  }
}

export async function logoutWithAPI() {
  try {
    await apiClient.post('/auth/logout')
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  } catch (error) {
    console.error('Logout error:', error)
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  }
}

export function getStoredUser() {
  const user = localStorage.getItem(USER_KEY)
  return user ? JSON.parse(user) : null
}

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY)
}

// ============= Pemupukan (Fertilization) =============

export async function getPemupukanList() {
  try {
    const response = await apiClient.get('/pemupukan')
    return response.data.data || []
  } catch (error) {
    throw new Error('Gagal mengambil data pemupukan', { cause: error })
  }
}

export async function createPemupukan(data) {
  try {
    const response = await apiClient.post('/pemupukan', data)
    return response.data.data
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Gagal menyimpan pemupukan', { cause: error })
  }
}

export async function updatePemupukan(id, data) {
  try {
    const response = await apiClient.put(`/pemupukan/${id}`, data)
    return response.data.data
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Gagal mengupdate pemupukan', { cause: error })
  }
}

export async function deletePemupukan(id) {
  try {
    await apiClient.delete(`/pemupukan/${id}`)
  } catch (error) {
    throw new Error('Gagal menghapus pemupukan', { cause: error })
  }
}

// ============= Penyiraman (Watering) =============

export async function getPenyiramanList() {
  try {
    const response = await apiClient.get('/penyiraman')
    return response.data.data || []
  } catch (error) {
    throw new Error('Gagal mengambil data penyiraman', { cause: error })
  }
}

export async function createPenyiraman(data) {
  try {
    const response = await apiClient.post('/penyiraman', data)
    return response.data.data
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Gagal menyimpan penyiraman', { cause: error })
  }
}

export async function updatePenyiraman(id, data) {
  try {
    const response = await apiClient.put(`/penyiraman/${id}`, data)
    return response.data.data
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Gagal mengupdate penyiraman', { cause: error })
  }
}

export async function deletePenyiraman(id) {
  try {
    await apiClient.delete(`/penyiraman/${id}`)
  } catch (error) {
    throw new Error('Gagal menghapus penyiraman', { cause: error })
  }
}

// ============= Panen (Harvest) =============

export async function getPanenList() {
  try {
    const response = await apiClient.get('/panen')
    return response.data.data || []
  } catch (error) {
    throw new Error('Gagal mengambil data panen', { cause: error })
  }
}

export async function createPanen(data) {
  try {
    const response = await apiClient.post('/panen', data)
    return response.data.data
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Gagal menyimpan panen', { cause: error })
  }
}

export async function updatePanen(id, data) {
  try {
    const response = await apiClient.put(`/panen/${id}`, data)
    return response.data.data
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Gagal mengupdate panen', { cause: error })
  }
}

export async function deletePanen(id) {
  try {
    await apiClient.delete(`/panen/${id}`)
  } catch (error) {
    throw new Error('Gagal menghapus panen', { cause: error })
  }
}

// ============= Dashboard =============

export async function getDashboardStats() {
  try {
    const response = await apiClient.get('/dashboard/stats')
    return response.data
  } catch (error) {
    throw new Error('Gagal mengambil statistik dashboard', { cause: error })
  }
}

export async function getDashboardActivities(limit = 10) {
  try {
    const response = await apiClient.get('/dashboard/activities', {
      params: { limit },
    })
    return response.data.data || []
  } catch (error) {
    throw new Error('Gagal mengambil aktivitas', { cause: error })
  }
}

// ============= Data Loading (Legacy Support) =============

export async function loadEntries() {
  try {
    const pemupukan = await getPemupukanList()
    const penyiraman = await getPenyiramanList()
    const panen = await getPanenList()

    return [...pemupukan, ...penyiraman, ...panen]
  } catch (error) {
    console.error('Error loading entries:', error)
    return []
  }
}

export async function saveEntry(entry) {
  try {
    if (entry.type === 'pemupukan') {
      return await createPemupukan({
        jenis: entry.jenis,
        jumlah: entry.jumlah,
        blok: entry.blok,
        tanggal: entry.tanggal,
        catatan: entry.catatan,
      })
    } else if (entry.type === 'penyiraman') {
      return await createPenyiraman({
        blok: entry.blok,
        kondisi: entry.kondisi,
        tanggal: entry.tanggal,
        catatan: entry.catatan,
      })
    } else if (entry.type === 'panen') {
      return await createPanen({
        blok: entry.blok,
        jumlah: entry.jumlah,
        tanggal: entry.tanggal,
        catatan: entry.catatan,
      })
    }
  } catch (error) {
    throw new Error('Gagal menyimpan entry', { cause: error })
  }
}

export default apiClient
