import { buildPemilikStats, loadEntries } from '../lib/data'
import ChartLine from '../components/ChartLine'
import ChartBars from '../components/ChartBars'

/**
 * Grafik page for pemilik with expanded chart view.
 */
export default function Grafik() {
  const entries = loadEntries()
  const stats = buildPemilikStats(entries)

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-[#111827]">Grafik Perawatan Kebun</h3>
        <p className="mt-2 text-sm text-[#6b7280]">Lihat tren data panen dan perawatan dalam tampilan ringkas.</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <ChartLine data={stats.harvestTrend} />
        <ChartBars labels={stats.harvestTrend.map((item) => item.month)} series={stats.careSeries} />
      </div>
    </div>
  )
}
