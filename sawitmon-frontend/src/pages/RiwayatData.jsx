import { useMemo, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getRolePath } from '../lib/session'
import { getPemupukanList, getPenyiramanList, getPanenList } from '../lib/api'
import { formatDateID } from '../lib/utils'

const typeOptions = [
  { value: '', label: 'Semua Tipe' },
  { value: 'pemupukan', label: 'Pemupukan' },
  { value: 'penyiraman', label: 'Penyiraman' },
  { value: 'panen', label: 'Panen' },
]

export default function RiwayatData() {
  const navigate = useNavigate()
  const [type, setType] = useState('')
  const [date, setDate] = useState('')
  const [search, setSearch] = useState('')
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Load data from API
  useEffect(() => {
    const loadData = async () => {
      try {
        const [pemupukan, penyiraman, panen] = await Promise.all([
          getPemupukanList(),
          getPenyiramanList(),
          getPanenList(),
        ])

        // Transform API responses to unified format
        const allEntries = [
          ...(pemupukan?.data || []).map(item => ({
            id: item.id,
            type: 'pemupukan',
            title: `Pemupukan: ${item.jenis}`,
            blok: item.blok,
            tanggal: item.tanggal,
            catatan: item.catatan,
            user: 'Petani',
            jumlah: item.jumlah,
          })),
          ...(penyiraman?.data || []).map(item => ({
            id: item.id,
            type: 'penyiraman',
            title: `Penyiraman: ${item.blok}`,
            blok: item.blok,
            tanggal: item.tanggal,
            catatan: item.catatan,
            user: 'Petani',
          })),
          ...(panen?.data || []).map(item => ({
            id: item.id,
            type: 'panen',
            title: `Panen: ${item.jumlah} kg`,
            blok: item.blok,
            tanggal: item.tanggal,
            catatan: item.catatan,
            user: 'Petani',
            jumlah: item.jumlah,
          })),
        ]

        setEntries(allEntries)
      } catch (err) {
        setError(err.message || 'Gagal memuat data riwayat')
        console.error('Error loading data:', err)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const filtered = useMemo(
    () =>
      entries
        .filter((item) => (type ? item.type === type : true))
        .filter((item) => (date ? item.tanggal === date : true))
        .filter((item) =>
          search
            ? item.blok.toLowerCase().includes(search.toLowerCase()) ||
              item.user.toLowerCase().includes(search.toLowerCase()) ||
              item.catatan?.toLowerCase().includes(search.toLowerCase())
            : true
        )
        .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal)),
    [entries, type, date, search],
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-accent border-t-transparent"></div>
          <p className="mt-4 text-sm text-[#6b7280]">Memuat data...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-3xl bg-rose-50 px-4 py-3 text-rose-600">
        {error}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-[#111827]">Riwayat Data</h3>
        <p className="mt-2 text-sm text-[#6b7280]">Lihat semua catatan perawatan dan panen dengan filter sederhana.</p>
      </div>

      {/* Search bar sesuai modul Pertemuan 3 */}
      <div className="rounded-[14px] border border-slate-200/80 bg-white p-4 shadow-sm">
        <label className="block text-sm font-medium text-[#374151]">
          Cari Data
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="mt-2 w-full rounded-3xl border border-slate-200 bg-[#f8faf7] px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            placeholder="Cari berdasarkan blok, petani, atau catatan..."
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-[1fr_1.5fr]">
        <label className="block text-sm font-medium text-[#374151]">
          Filter Tipe
          <select
            value={type}
            onChange={(event) => setType(event.target.value)}
            className="mt-2 w-full rounded-3xl border border-slate-200 bg-[#f8faf7] px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
          >
            {typeOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium text-[#374151]">
          Filter Tanggal
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className="mt-2 w-full rounded-3xl border border-slate-200 bg-[#f8faf7] px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
        </label>
      </div>

      <div className="table-wrapper border border-slate-200 shadow-sm">
        <table className="app-table text-[#374151] min-w-full">
          <thead className="bg-[#f8fafc] text-[#4b5563]">
            <tr>
              <th className="px-4 py-3">Tanggal</th>
              <th className="px-4 py-3">Jenis</th>
              <th className="px-4 py-3">Blok</th>
              <th className="px-4 py-3">Detail</th>
              <th className="px-4 py-3">Petani</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filtered.length ? (
              filtered.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 cursor-pointer" onClick={() => navigate(`${getRolePath()}/riwayat-data/${item.id}`)}>
                  <td className="px-4 py-4 align-top">{formatDateID(item.tanggal)}</td>
                  <td className="px-4 py-4 align-top font-semibold text-[#111827]">{item.type === 'panen' ? 'Panen' : item.type === 'pemupukan' ? 'Pemupukan' : 'Penyiraman'}</td>
                  <td className="px-4 py-4 align-top">{item.blok}</td>
                  <td className="px-4 py-4 align-top text-sm text-[#4b5563]">
                    {item.type === 'pemupukan' && `Pupuk: ${item.jenis}, ${item.jumlah} Kg`}
                    {item.type === 'penyiraman' && `Kondisi: ${item.kondisi}`}
                    {item.type === 'panen' && `Jumlah: ${item.jumlah} Kg`}
                    {item.catatan && <span className="block text-[#6b7280]">Catatan: {item.catatan}</span>}
                  </td>
                  <td className="px-4 py-4 align-top">{item.user}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-4 py-6 text-center text-sm text-[#6b7280]">
                  Tidak ada data care history untuk filter ini.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
