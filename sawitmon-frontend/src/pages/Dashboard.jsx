import { getSession } from '../lib/session'
import DashboardPemilikView from '../components/DashboardPemilikView'
import DashboardPetaniView from '../components/DashboardPetaniView'

export default function Dashboard() {
  const session = getSession()

  if (session?.role === 'pemilik') {
    return <DashboardPemilikView />
  }

  return <DashboardPetaniView />
}
