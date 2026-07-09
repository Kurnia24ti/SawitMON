import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom'
import { getSession } from './lib/session'

const AuthLayout = lazy(() => import('./layouts/AuthLayout'))
const MainLayout = lazy(() => import('./layouts/MainLayout'))
const LoginPage = lazy(() => import('./pages/LoginPage'))
const LandingPage = lazy(() => import('./pages/LandingPage'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const ManajemenAktivitas = lazy(() => import('./pages/ManajemenAktivitas'))
const RiwayatData = lazy(() => import('./pages/RiwayatData'))
const Grafik = lazy(() => import('./pages/Grafik'))
const RiwayatDetail = lazy(() => import('./pages/RiwayatDetail'))
const Laporan = lazy(() => import('./pages/Laporan'))
const Profil = lazy(() => import('./pages/Profil'))

function ProtectedRoute({ children, allowed }) {
  const session = getSession()
  if (!session) {
    return <Navigate to="/login" replace />
  }
  if (allowed && !allowed.includes(session.role)) {
    return <Navigate to={`/${session.role}/dashboard`} replace />
  }
  return children
}

function RoleGuard() {
  const { rolePath } = useParams()
  const session = getSession()

  if (!session) {
    return <Navigate to="/login" replace />
  }

  if (rolePath !== session.role) {
    return <Navigate to={`/${session.role}/dashboard`} replace />
  }

  return <MainLayout />
}

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-page flex items-center justify-center px-6 text-center text-slate-700">
      <div className="rounded-3xl border border-slate-200 bg-white/90 px-8 py-10 shadow-lg shadow-slate-900/5">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">Memuat aplikasi</p>
        <p className="mt-3 text-base text-slate-600">Sedang mengambil layout dan halaman. Tunggu sebentar...</p>
      </div>
    </div>
  )
}

function App() {
  const session = getSession()
  const fallbackPath = session ? `/${session.role}/dashboard` : '/login'

  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/login" element={<AuthLayout />}>
            <Route index element={<LoginPage />} />
          </Route>
          <Route index element={<LandingPage />} />

          <Route path=":rolePath" element={<RoleGuard />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="aktivitas/:jenis" element={<ManajemenAktivitas />} />
            <Route path="riwayat-data" element={<RiwayatData />} />
            <Route path="riwayat-data/:id" element={<RiwayatDetail />} />
            <Route path="grafik" element={<ProtectedRoute allowed={['pemilik']}><Grafik /></ProtectedRoute>} />
            <Route path="laporan" element={<ProtectedRoute allowed={['pemilik']}><Laporan /></ProtectedRoute>} />
            <Route path="profil" element={<Profil />} />
          </Route>

          <Route path="*" element={<Navigate to={fallbackPath} replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
