import { Link, useLocation } from 'react-router-dom'
import { getSession, clearSession } from '../lib/session'
import { Home, Droplet, Leaf, ShoppingBag, Clock, User, LogOut, BarChart3, FileText } from 'lucide-react'

const menus = {
  pemilik: [
    { name: 'Dashboard', path: '/dashboard', icon: Home },
    { name: 'Riwayat Data', path: '/riwayat-data', icon: Clock },
    { name: 'Grafik & Analitik', path: '/grafik', icon: BarChart3 },
    { name: 'Laporan', path: '/laporan', icon: FileText },
    { name: 'Profil', path: '/profil', icon: User },
    { name: 'Logout', path: '/login', action: 'logout', icon: LogOut },
  ],
  petani: [
    { name: 'Dashboard', path: '/dashboard', icon: Home },
    { name: 'Pemupukan', path: '/aktivitas/pemupukan', icon: Leaf },
    { name: 'Penyiraman', path: '/aktivitas/penyiraman', icon: Droplet },
    { name: 'Panen', path: '/aktivitas/panen', icon: ShoppingBag },
    { name: 'Riwayat Data', path: '/riwayat-data', icon: Clock },
    { name: 'Profil', path: '/profil', icon: User },
    { name: 'Logout', path: '/login', action: 'logout', icon: LogOut },
  ],
}

/**
 * Sidebar navigation for pemilik/petani.
 */
export default function Sidebar() {
  const location = useLocation()
  const session = getSession()
  const role = session?.role || 'petani'
  const items = menus[role] || []

  const handleNavigation = (item) => {
    if (item.action === 'logout') {
      clearSession()
    }
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-30 w-64 max-h-screen px-5 py-6 overflow-y-auto text-white md:w-72 bg-primary shadow-panel md:rounded-r-2xl">
      <div className="flex flex-col justify-between h-full min-h-0">
        <div>
          <div className="flex items-center gap-3 pb-8">
            <div className="h-12 w-12 rounded-2xl bg-[#255127] p-2 text-center text-2xl leading-none">
              🌴
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#d1e7cf]">Dashboard</p>
              <h1 className="text-xl font-semibold">SawitMON</h1>
            </div>
          </div>

          <nav className="space-y-1">
            {items.map((item) => {
              const rolePath = `/${role}`
              const toPath = item.action === 'logout' ? item.path : `${rolePath}${item.path}`
              const active = item.action !== 'logout' && (location.pathname === toPath || location.pathname.startsWith(`${toPath}/`))
              const Icon = item.icon
              const itemClasses = item.action === 'logout'
                ? 'bg-red-600 text-white hover:bg-red-700'
                : active
                ? 'bg-accent text-white shadow-sm'
                : 'text-[#d7ddce] hover:bg-[#2f6f3a] hover:text-white'

              return (
                <Link
                  key={item.name}
                  to={toPath}
                  onClick={() => handleNavigation(item)}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-colors duration-150 ${itemClasses}`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  <span className="truncate">{item.name}</span>
                </Link>
              )
            })}
          </nav>
        </div>

        <div className="mt-6 rounded-[20px] border border-white/10 bg-white/10 p-4 text-sm text-[#d7ddce] shadow-lg">
          <p className="font-semibold text-white">SawitMON</p>
          <p className="mt-2 leading-relaxed text-sm text-[#cbd9c4]">
            Desa Sibabat, Kec. Seberida, Kab. Indragiri Hulu
          </p>
        </div>
      </div>
    </aside>
  )
}
