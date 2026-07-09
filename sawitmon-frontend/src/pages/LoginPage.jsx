import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google'
import { authenticate, saveSession } from '../lib/session'
import { loginWithAPI } from '../lib/api'
import { UserCheck } from 'lucide-react'

export default function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const [loading, setLoading] = useState(false)
  const [selectedRole, setSelectedRole] = useState('petani')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')
    setMessageType('')
    setLoading(true)

    try {
      if (!email.trim() || !password.trim()) {
        setMessage('Email dan password harus diisi.')
        setMessageType('warning')
        return
      }

      const user = await loginWithAPI(email, password)
      saveSession(user)
      setMessage('Login berhasil! Mengarahkan Anda...')
      setMessageType('success')
      setTimeout(() => navigate(`/${user.role}/dashboard`, { replace: true }), 700)
    } catch (err) {
      setMessage(err.message)
      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSuccess = async (credentialResponse) => {
    setMessage('')
    setMessageType('')
    setLoading(true)

    try {
      if (!credentialResponse?.credential) {
        throw new Error('Token Google tidak ditemukan. Silakan ulangi login.')
      }

      const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'
      const response = await fetch(`${apiBaseUrl}/auth/google`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          credential: credentialResponse.credential,
          role: selectedRole,
        }),
      })

      const payload = await response.json()
      const data = payload?.data ?? payload

      if (!response.ok || !data?.user || !data?.token) {
        setMessage(payload.message || 'Gagal login dengan Google')
        setMessageType('error')
        return
      }

      saveSession(data.user, data.token)
      setMessage('Login dengan Google berhasil! Mengarahkan Anda...')
      setMessageType('success')
      setTimeout(() => navigate(`/${data.user.role}/dashboard`, { replace: true }), 700)
    } catch (err) {
      setMessage('Terjadi kesalahan saat login dengan Google: ' + err.message)
      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleError = () => {
    setMessage('Gagal login dengan Google. Silakan coba lagi.')
    setMessageType('error')
  }

  const loginDemo = () => {
    const demoCredentials = selectedRole === 'pemilik'
      ? { email: 'santi@kebun.com', password: 'pemilik123' }
      : { email: 'budi@kebun.com', password: 'petani123' }

    const demoUser = authenticate(demoCredentials.email, demoCredentials.password)
    if (!demoUser) {
      setMessage('Demo login gagal. Silakan jalankan backend untuk login API penuh.')
      setMessageType('error')
      return
    }

    setEmail(demoCredentials.email)
    setPassword(demoCredentials.password)
    saveSession(demoUser)
    setMessage('Login demo berhasil! Mengarahkan Anda...')
    setMessageType('success')
    setTimeout(() => navigate(`/${demoUser.role}/dashboard`, { replace: true }), 700)
  }

  return (
    <GoogleOAuthProvider clientId="540161830456-duflscailjaqniku2uveg4t20r62bmm7.apps.googleusercontent.com">
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-700">
            SAWITMON
          </div>
          <div className="space-y-3">
            <h1 className="text-5xl font-bold tracking-tight text-slate-950">
              Masuk ke akun Anda
            </h1>
            <p className="max-w-sm text-lg leading-relaxed text-slate-600">
              Akses dashboard untuk mengelola semua data kebun sawit, irigasi, dan panen Anda.
            </p>
          </div>
        </div>

        {/* Role Selection */}
        <div className="space-y-3">
          <label className="text-sm font-semibold text-slate-800">Pilih Peran</label>
          <div className="flex gap-3">
            <label className="flex items-center gap-2 px-4 py-2 border rounded-lg cursor-pointer transition" style={{borderColor: selectedRole === 'petani' ? '#059669' : '#cbd5e1'}}>
              <input
                type="radio"
                name="role"
                value="petani"
                checked={selectedRole === 'petani'}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-4 h-4"
              />
              <span className="text-sm text-slate-700">Petani</span>
            </label>
            <label className="flex items-center gap-2 px-4 py-2 border rounded-lg cursor-pointer transition" style={{borderColor: selectedRole === 'pemilik' ? '#059669' : '#cbd5e1'}}>
              <input
                type="radio"
                name="role"
                value="pemilik"
                checked={selectedRole === 'pemilik'}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-4 h-4"
              />
              <span className="text-sm text-slate-700">Pemilik</span>
            </label>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Email */}
          <div className="space-y-2.5">
            <label htmlFor="email" className="text-sm font-semibold text-slate-800">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="nama@domain.com"
              className="w-full px-4 py-3 transition bg-white border rounded-lg outline-none border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              required
            />
          </div>

          {/* Password */}
          <div className="space-y-2.5">
            <label htmlFor="password" className="text-sm font-semibold text-slate-800">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Masukkan password Anda"
              className="w-full px-4 py-3 transition bg-white border rounded-lg outline-none border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              required
            />
          </div>

          {/* Alert Message */}
          {message && (
            <div
              role="alert"
              className={`rounded-lg px-4 py-3 text-sm border ${
                messageType === 'success'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : messageType === 'warning'
                  ? 'bg-orange-50 border-orange-300 text-orange-800'
                  : 'bg-red-50 border-red-300 text-red-800'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  {messageType === 'success' ? (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  ) : messageType === 'warning' ? (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <span>{message}</span>
              </div>
            </div>
          )}

          {/* Remember & Forgot Password */}
          <div className="flex items-center justify-between">
            <label className="inline-flex items-center gap-2 text-sm text-slate-600">
              <input type="checkbox" className="rounded border-slate-300" />
              Ingat saya
            </label>
            <a href="#" className="text-sm font-medium transition text-emerald-700 hover:text-emerald-800">
              Lupa password?
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-3 font-semibold text-white transition rounded-lg shadow-sm bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 hover:shadow-md"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Memproses...
              </div>
            ) : (
              'Masuk ke Dashboard'
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4">
          <div className="flex-1 h-px bg-slate-200"></div>
          <span className="text-xs tracking-wide uppercase text-slate-500">atau</span>
          <div className="flex-1 h-px bg-slate-200"></div>
        </div>

        {/* Google Login Button */}
        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
            text="signin"
            logo_alignment="center"
          />
        </div>

        {/* Demo Login Button */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={loginDemo}
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
          >
            Masuk dengan demo Petani
          </button>
        </div>

        {/* Footer Text */}
        <p className="text-sm text-center text-slate-600">
          Belum punya akun?{' '}
          <span className="font-semibold text-emerald-700">Hubungi pemilik kebun</span>
        </p>
      </div>
    </GoogleOAuthProvider>
  )
}
