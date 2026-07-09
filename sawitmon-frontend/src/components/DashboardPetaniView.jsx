import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts'
import { Leaf, Droplet, ShoppingBag, Activity } from 'lucide-react'
import StatCard from './StatCard'
import Button from './Button'
import { getDashboardStats, getDashboardActivities } from '../lib/api'
import { getRolePath } from '../lib/session'

export default function DashboardPetaniView() {
  const navigate = useNavigate()
  const [stats, setStats] = useState({ pemupukan: 0, penyiraman: 0, panen: 0, panenJumlah: 0, chartData: [] })
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [s, a] = await Promise.all([getDashboardStats(), getDashboardActivities()])
        setStats(s || {})
        setActivities(a?.data || [])
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen px-6 bg-slate-50">
        <div className="text-center">
          <div className="mx-auto loading loading-ring loading-lg" />
          <p className="mt-3 text-slate-600">Memuat data dashboard...</p>
        </div>
      </div>
    )
  }

  const activityData = stats.chartData || []

  return (
    <div className="min-h-screen space-y-6">
      <div className="rounded-[1.5rem] bg-gradient-to-br from-emerald-50 to-emerald-50 border border-emerald-200 p-6 md:p-8 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-emerald-700">DASHBOARD PETANI</p>
            <h1 className="mt-3 text-4xl font-bold text-slate-900">Selamat datang</h1>
            <p className="max-w-2xl mt-3 text-base leading-relaxed text-slate-600">
              Catat kegiatan perawatan kebun dengan mudah dan cepat. Semua data Anda tersimpan aman di SawitMON.
            </p>
          </div>
          <div className="inline-flex items-center gap-3 px-4 py-2 text-sm font-semibold rounded-full bg-emerald-100 text-emerald-700 whitespace-nowrap">
            <Leaf className="w-4 h-4" /> Status aktif
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Pemupukan" value={stats.pemupukan} description="Catatan bulan ini" icon={<Leaf />} variant="emerald" />
        <StatCard label="Penyiraman" value={stats.penyiraman} description="Catatan bulan ini" icon={<Droplet />} variant="sky" />
        <StatCard label="Total Panen" value={`${stats.panenJumlah} Kg`} description="Total hasil panen" icon={<ShoppingBag />} variant="amber" />
        <StatCard label="Aktivitas Hari Ini" value={activities.filter((a) => a.tanggal && a.tanggal.includes(new Date().toISOString().slice(0, 10))).length} description="Kegiatan tercatat hari ini" icon={<Activity />} variant="blue" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-[1.5rem] bg-white border border-slate-200 p-6 md:p-8 shadow-sm overflow-hidden">
          <h2 className="text-lg font-bold text-slate-900">Grafik Aktivitas Bulanan</h2>
          <p className="mt-1 text-sm text-slate-500">Tren pemupukan, penyiraman, dan panen.</p>
          <div className="p-4 mt-6 rounded-lg h-72 bg-slate-50">
            {activityData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activityData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Pemupukan" fill="#16a34a" />
                  <Bar dataKey="Penyiraman" fill="#0284c7" />
                  <Bar dataKey="Panen" fill="#f59e0b" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-slate-500">Belum ada data</div>
            )}
          </div>
        </div>

        <div className="rounded-[1.5rem] bg-white border border-slate-200 p-6 md:p-8 shadow-sm">
          <h3 className="font-bold text-slate-900">Aktivitas Terakhir</h3>
          <p className="mt-1 text-xs text-slate-500">Catatan terbaru dari SawitMON.</p>
          <div className="mt-4 space-y-3 overflow-y-auto max-h-72">
            {activities.length > 0 ? (
              activities.slice(0, 6).map((it) => (
                <div key={it.id} className="p-3 transition border rounded-xl border-slate-200 bg-slate-50 hover:shadow-sm">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2">
                      <div className="flex items-center justify-center text-xs font-bold rounded-lg w-9 h-9 bg-slate-200 text-slate-700">
                        {it.title?.charAt(0) || 'A'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate text-slate-900">{it.title}</p>
                        <p className="mt-0.5 text-xs text-slate-500">{it.blok} • {it.tanggal}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                      it.type === 'pemupukan' ? 'bg-emerald-100 text-emerald-700' :
                      it.type === 'penyiraman' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                    }`}>{it.type.charAt(0).toUpperCase() + it.type.slice(1)}</span>
                  </div>
                  {it.catatan && <p className="mt-2 text-xs text-slate-600 line-clamp-2">{it.catatan}</p>}
                </div>
              ))
            ) : (
              <div className="py-8 text-sm text-center text-slate-500">Belum ada catatan.</div>
            )}
          </div>
          <div className="flex gap-2 mt-5 card-actions">
            <Button className="flex-1" onClick={() => navigate(`${getRolePath()}/aktivitas/pemupukan`)}>Pemupukan</Button>
            <Button variant="outline" className="flex-1" onClick={() => navigate(`${getRolePath()}/aktivitas/penyiraman`)}>Penyiraman</Button>
            <Button variant="outline" className="flex-1" onClick={() => navigate(`${getRolePath()}/aktivitas/panen`)}>Panen</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
