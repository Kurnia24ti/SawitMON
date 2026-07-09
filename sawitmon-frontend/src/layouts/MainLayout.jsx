import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-[#111827]">
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex flex-col flex-1 ml-64 md:ml-72">
          <Topbar />
          <main className="flex-1 px-6 py-8 md:px-8 lg:px-10">
            <div className="w-full mx-auto max-w-7xl">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

