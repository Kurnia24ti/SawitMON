/**
 * Simple grouped bar chart for care activity counts.
 */
export default function ChartBars({ labels, series }) {
  const allValues = series.flatMap((item) => item.values)
  const max = Math.max(...allValues, 1)

  const colors = {
    pemupukan: 'bg-[#1a3d1f]',
    penyiraman: 'bg-[#2d6a35]',
    panen: 'bg-[#4caf50]',
  }

  return (
    <div className="rounded-[14px] border border-slate-200/80 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm font-semibold text-[#111827]">Grafik Aktivitas Perawatan</p>
          <p className="mt-1 text-sm text-[#6b7280]">Perbandingan pemupukan, penyiraman, dan panen.</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-[#6b7280]">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#effaf1] px-2 py-1">
            <span className="h-2 w-2 rounded-full bg-[#1a3d1f]" /> Pemupukan
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#effaf1] px-2 py-1">
            <span className="h-2 w-2 rounded-full bg-[#2d6a35]" /> Penyiraman
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#effaf1] px-2 py-1">
            <span className="h-2 w-2 rounded-full bg-[#4caf50]" /> Panen
          </span>
        </div>
      </div>
      <div className="grid gap-4">
        {labels.map((month, index) => (
          <div key={month} className="space-y-2">
            <div className="flex items-end h-32 gap-2">
              {series.map((serie) => {
                const value = serie.values[index]
                const height = Math.round((value / max) * 100)
                return (
                  <div key={serie.type} className="flex-1">
                    <div className="relative h-full rounded-2xl bg-slate-100">
                      <div
                        className={`${colors[serie.type]} absolute bottom-0 left-0 right-0 rounded-2xl transition-all duration-300`}
                        style={{ height: `${height}%` }}
                      />
                    </div>
                    <p className="mt-2 text-center text-xs text-[#6b7280]">{value}</p>
                  </div>
                )
              })}
            </div>
            <p className="text-center text-sm font-medium text-[#111827]">{month}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
