/**
 * Lightweight line chart rendered with SVG.
 */
export default function ChartLine({ data }) {
  const maxValue = Math.max(...data.map((item) => item.value), 1)
  const width = 520
  const height = 210
  const padding = 24
  const points = data.map((item, index) => {
    const x = padding + (index * (width - padding * 2)) / (data.length - 1)
    const y = height - padding - (item.value / maxValue) * (height - padding * 2)
    return `${x},${y}`
  })

  return (
    <div className="rounded-[14px] border border-slate-200/80 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-[#111827]">Grafik Panen 6 Bulan</p>
          <p className="mt-1 text-sm text-[#6b7280]">Tren hasil panen dalam enam bulan terakhir.</p>
        </div>
        <span className="rounded-full bg-successLight px-3 py-1 text-xs font-semibold text-[#166534]">Kg</span>
      </div>
        <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-full">
          <defs>
            <linearGradient id="lineGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#4caf50" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#4caf50" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d={`M${points.join(' L')}`}
            fill="none"
            stroke="#4caf50"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d={`M${points[0]} L${points.slice(1).join(' L')} L${width - padding},${height - padding} L${padding},${height - padding} Z`}
            fill="url(#lineGradient)"
            opacity="0.75"
          />
          {data.map((item, index) => {
            const [x, y] = points[index].split(',').map(Number)
            return (
              <g key={item.month}>
                <circle cx={x} cy={y} r="5" fill="#4caf50" />
                <text x={x} y={y - 10} textAnchor="middle" className="text-[12px] fill-slate-600">
                  {item.value}
                </text>
              </g>
            )
          })}
          {data.map((item, index) => {
            const x = padding + (index * (width - padding * 2)) / (data.length - 1)
            return (
              <text
                key={item.month}
                x={x}
                y={height - 6}
                textAnchor="middle"
                className="text-[12px] fill-slate-500"
              >
                {item.month}
              </text>
            )
          })}
        </svg>
      </div>
    </div>
  )
}
