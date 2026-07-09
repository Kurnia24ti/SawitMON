import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Activity, Droplet, Leaf, ShoppingBag, Sparkles } from 'lucide-react'
import { getDashboardStats, getDashboardActivities } from '../lib/api'
import StatCard from './StatCard'
import ChartLine from './ChartLine'
import ChartBars from './ChartBars'

const statsVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

export default function DashboardPemilikView() {
  const [stats, setStats] = useState({
    pemupukan: 0,
    penyiraman: 0,
    panen: 0,
    panenJumlah: 0,
    chartData: [],
  })
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsData, activitiesData] = await Promise.all([getDashboardStats(), getDashboardActivities()])
        setStats(statsData)
        setActivities(activitiesData?.data || [])
      } catch (err) {
        setError(err.message || 'Gagal memuat data dashboard')
        console.error('Dashboard fetch error:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <span className="loading loading-spinner loading-lg text-primary"></span>
          <p className="mt-4 font-medium text-base-content/70">Memuat data dashboard...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="mb-4 alert alert-error">
        <span>⚠️</span>
        <span>{error}</span>
      </div>
    )
  }

  const pemilikStats = {
    totalHarvest: stats.panenJumlah || 0,
    todayCount: 0,
    fertilizerCount: stats.pemupukan || 0,
    wateringCount: stats.penyiraman || 0,
    harvestTrend: stats.chartData || [],
    careSeries: [
      { type: 'pemupukan', values: [0] },
      { type: 'penyiraman', values: [0] },
      { type: 'panen', values: [0] },
    ],
  }

  const recent = activities.slice(0, 5)

  return (
    <div className="space-y-6">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={statsVariants}
        transition={{ duration: 0.5 }}
        className="rounded-[2rem] border border-slate-200 bg-white/95 p-6 md:p-8 shadow-sm"
      >
        <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr] xl:items-center">
          <div className="space-y-6">
            <div className="max-w-xl">
              <p className="text-sm uppercase tracking-[0.35em] font-semibold text-emerald-700">Panel Pemilik</p>
              <h1 className="mt-3 text-4xl font-bold text-slate-900">Ringkasan Kinerja Kebun Anda</h1>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Pantau performa kebun secara cepat lewat statistik panen, kegiatan, dan update petani. Dashboard real-time untuk kontrol optimal.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] border border-slate-200 bg-emerald-50 p-4">
                <p className="text-xs uppercase tracking-[0.35em] text-emerald-700">Total Panen</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">{pemilikStats.totalHarvest} Kg</p>
              </div>
              <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Pemupukan</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">{pemilikStats.fertilizerCount}</p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] bg-slate-950">
            <div className="absolute inset-0 bg-[url('/SawitMON.jpg')] bg-cover bg-center opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950/60 via-slate-950/50 to-slate-950/80" />
            <div className="relative flex flex-col justify-center h-full gap-4 p-8 text-white">
              <p className="text-sm uppercase tracking-[0.35em] text-emerald-200/80">Selamat Datang, Pemilik Kebun</p>
              <h2 className="text-3xl font-semibold">SawitMON</h2>
              <p className="max-w-sm text-sm leading-6 text-slate-100/90">
                Dashboard khusus untuk pemilik, menampilkan ringkasan panen, aktivitas petani, dan kontrol kebun dalam satu tampilan premium.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="p-4 rounded-3xl bg-white/10">
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-200">Penyiraman</p>
                  <p className="mt-2 text-xl font-semibold">{pemilikStats.wateringCount}</p>
                </div>
                <div className="p-4 rounded-3xl bg-white/10">
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-200">Aktivitas Hari Ini</p>
                  <p className="mt-2 text-xl font-semibold">{pemilikStats.todayCount}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="inline-flex items-center gap-3 px-4 py-2 text-sm font-semibold rounded-full bg-emerald-100 text-emerald-700 whitespace-nowrap">
            <Sparkles className="w-4 h-4" /> Akses premium
          </div>
        </div>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.1, staggerChildren: 0.12 }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <motion.div variants={statsVariants}>
          <StatCard
            label="Total Panen"
            value={`${pemilikStats.totalHarvest} Kg`}
            description="Hasil panen total"
            icon={<ShoppingBag />}
            variant="amber"
          />
        </motion.div>
        <motion.div variants={statsVariants}>
          <StatCard label="Aktivitas Hari Ini" value={pemilikStats.todayCount} description="Kegiatan tercatat hari ini" icon={<Activity />} variant="sky" />
        </motion.div>
        <motion.div variants={statsVariants}>
          <StatCard label="Pemupukan" value={pemilikStats.fertilizerCount} description="Catatan bulan ini" icon={<Leaf />} variant="emerald" />
        </motion.div>
        <motion.div variants={statsVariants}>
          <StatCard label="Penyiraman" value={pemilikStats.wateringCount} description="Catatan bulan ini" icon={<Droplet />} variant="blue" />
        </motion.div>
      </motion.div>

      <motion.div initial="hidden" animate="visible" variants={statsVariants} transition={{ delay: 0.2 }} className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-[1.5rem] bg-white border border-slate-200 p-6 md:p-8 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">Grafik Hasil Panen (6 bulan)</h2>
            <p className="mt-1 text-sm text-slate-500">Tren panen bulanan untuk semua blok kebun</p>
            <div className="p-4 mt-6 rounded-lg h-72 bg-slate-50">
              <ChartLine data={pemilikStats.harvestTrend} />
            </div>
          </div>

          <div className="rounded-[1.5rem] bg-white border border-slate-200 p-6 md:p-8 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">Aktivitas Bulanan</h2>
            <p className="mt-1 text-sm text-slate-500">Pemupukan, Penyiraman & Panen</p>
            <div className="p-4 mt-6 rounded-lg h-72 bg-slate-50">
              <ChartBars labels={pemilikStats.harvestTrend.map((item) => item.month)} series={pemilikStats.careSeries} />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[1.5rem] bg-white border border-slate-200 p-6 md:p-8 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-slate-900">Aktivitas Terbaru</h3>
                <p className="mt-1 text-xs text-slate-500">Dari semua petani</p>
              </div>
              <span className="badge badge-success badge-sm">Live</span>
            </div>

            <div className="mt-4 space-y-3 overflow-y-auto max-h-96">
              {recent.map((item) => (
                <div key={item.id} className="p-3 border rounded-xl border-slate-200 bg-slate-50">
                  <div className="flex items-start gap-3">
                    <div className="flex items-center justify-center text-xs font-bold rounded-lg w-9 h-9 bg-slate-200 text-slate-700">
                      {item.user_name ? item.user_name.charAt(0) : 'U'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate text-slate-900">{item.title}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{item.user_name ? item.user_name + ' • ' : ''}{item.blok}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                      item.type === 'pemupukan' ? 'bg-emerald-100 text-emerald-700' :
                      item.type === 'penyiraman' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                    }`}>{item.type.charAt(0).toUpperCase() + item.type.slice(1)}</span>
                  </div>
                  {item.catatan && <p className="mt-2 text-xs text-slate-600">{item.catatan}</p>}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.5rem] bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 md:p-8 shadow-sm">
            <h3 className="text-lg font-bold">Dashboard SawitMON</h3>
            <p className="mt-2 text-sm opacity-90">Pantau semua aktivitas kebun dalam satu dashboard terpusat.</p>
            <p className="mt-3 text-xs opacity-75">Data real-time • 24/7 Monitoring • Multi-user Access</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
