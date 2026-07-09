import { Outlet } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-0 overflow-hidden rounded-2xl bg-white shadow-lg">
          {/* Left Panel: Form */}
          <div className="flex items-center justify-center px-8 py-12 sm:px-12 sm:py-16">
            <div className="w-full max-w-md">
              <Outlet />
            </div>
          </div>

          {/* Right Panel: Hero */}
          <div className="relative hidden lg:flex items-center justify-center overflow-hidden bg-emerald-700 lg:bg-[url('/SawitMON.jpg')] lg:bg-cover lg:bg-center lg:bg-no-repeat">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/70 via-emerald-900/60 to-emerald-700/70" />
            <div className="relative z-10 flex flex-col items-start justify-between h-full p-10 text-white space-y-8">
              <div className="space-y-6">
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-[0.4em] text-emerald-200/70 font-medium">Monitoring Kebun Sawit Modern</p>
                  <h2 className="text-3xl font-bold leading-tight tracking-tight">
                    Pantau, kontrol, dan kelola kebun Anda
                  </h2>
                </div>
                <p className="text-base text-emerald-100/85 leading-relaxed max-w-xs">
                  Platform manajemen kebun sawit yang dirancang dengan warna natural hijau untuk pengalaman pengguna yang optimal.
                </p>
              </div>

              <div className="space-y-4 w-full">
                <div className="rounded-xl border border-white/15 bg-white/10 p-5 shadow-lg backdrop-blur-xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-100 mb-3">Fitur Utama</p>
                  <ul className="space-y-2.5 text-sm text-emerald-100/80">
                    <li className="flex items-start gap-2.5">
                      <span className="text-emerald-300 font-bold mt-0.5 flex-shrink-0">•</span>
                      <span>Pantau kelembaban tanah real-time</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-emerald-300 font-bold mt-0.5 flex-shrink-0">•</span>
                      <span>Jadwalkan penyiraman otomatis</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
