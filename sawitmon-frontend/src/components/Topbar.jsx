import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { getSession } from '../lib/session'

/**
 * Top navigation bar for MainLayout.
 * Left side: dynamic page title (derived from route) + Indonesian-formatted date.
 */
function getTitleFromPath(pathname) {
  const parts = pathname.split('/').filter(Boolean)
  // If route includes role prefix (e.g. /petani/aktivitas/panen), the page key is parts[1]
  const key = parts.length >= 2 ? parts[1] : parts[0] || 'dashboard'

  if (key === 'dashboard') return 'Dashboard'
  if (key === 'aktivitas') {
    const subtype = parts[2] || ''
    if (subtype === 'pemupukan') return 'Manajemen Pemupukan'
    if (subtype === 'penyiraman') return 'Manajemen Penyiraman'
    if (subtype === 'panen') return 'Manajemen Panen'
    return 'Manajemen Aktivitas'
  }
  if (key === 'riwayat-data') return 'Riwayat Data'
  if (key === 'grafik') return 'Grafik & Analitik'
  if (key === 'laporan') return 'Laporan'
  if (key === 'profil') return 'Profil Pengguna'

  // Fallback: beautify last segment
  return key.charAt(0).toUpperCase() + key.slice(1)
}

export default function Topbar() {
  const location = useLocation()
  const session = getSession()
  const userName = session?.name || 'Pengguna'

  const title = useMemo(() => getTitleFromPath(location.pathname), [location.pathname])

  const today = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date())
    } catch {
      return new Date().toLocaleDateString()
    }
  }, [])

  return (
    <header className="sticky top-0 right-0 z-40 bg-white border-b border-slate-200 px-6 py-4 md:px-8 md:py-5 shadow-sm">
      <div className="flex items-center justify-between">
        {/* Left: dynamic title + date */}
        <div className="flex items-start gap-3">
          <div className="flex flex-col">
            <h2 className="text-lg font-semibold text-textPrimary leading-tight">{title}</h2>
            <p className="text-xs text-textMuted mt-0.5">{today}</p>
          </div>
        </div>

        {/* Right: notifications + user */}
          <div className="flex items-center gap-3 ml-auto">
          <button
            aria-label="Notifications"
            className="relative p-2 text-emerald-700 hover:bg-emerald-50 rounded-lg transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
            <div className="avatar">
              <div className="ring-primaryGreen ring-offset-base-100 w-11 rounded-full ring-2 ring-offset-2 overflow-hidden">
                <img
                  src="https://img.daisyui.com/images/profile/demo/spiderperson@192.webp"
                  alt={userName}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-semibold text-textPrimary">{userName}</p>
              <p className="text-xs text-textMuted">{session?.role || 'Pengguna'}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
