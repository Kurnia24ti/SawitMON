import { useMemo } from 'react'
import { getCurrentUser, clearSession } from '../lib/session'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'

/**
 * Profil page with user details and logout.
 */
export default function Profil() {
  const navigate = useNavigate()
  const user = getCurrentUser()

  const label = useMemo(() => (user?.role === 'pemilik' ? 'Pemilik Kebun' : 'Petani Kebun'), [user?.role])

  const handleLogout = () => {
    clearSession()
    navigate('/login', { replace: true })
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-[#111827]">Profil Pengguna</h3>
        <p className="mt-2 text-sm text-[#6b7280]">Informasi akun detail dan opsi keluar.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[14px] border border-slate-200/80 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-[#111827]">Nama</p>
          <p className="mt-3 text-lg font-medium text-[#111827]">{user?.name}</p>
        </div>
        <div className="rounded-[14px] border border-slate-200/80 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-[#111827]">Peran</p>
          <p className="mt-3 text-lg font-medium text-[#111827]">{label}</p>
        </div>
        <div className="rounded-[14px] border border-slate-200/80 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-[#111827]">Email</p>
          <p className="mt-3 text-lg font-medium text-[#111827]">{user?.email}</p>
        </div>
        <div className="rounded-[14px] border border-slate-200/80 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-[#111827]">Informasi</p>
          <p className="mt-3 text-sm text-[#6b7280]">Login sebagai akun demo untuk menggunakan fitur penuh aplikasi.</p>
        </div>
      </div>
      <Button onClick={handleLogout} className="h-12 px-6">
        Logout
      </Button>
    </div>
  )
}
