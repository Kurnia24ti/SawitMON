import { useEffect, useState, useRef } from 'react'
import { useParams } from 'react-router-dom'
import apiClient from '../lib/api'
import Button from '../components/Button'
import { getSession } from '../lib/session'

const activityConfig = {
  panen: {
    title: 'Data Panen Sawit',
    endpoint: '/panen',
    submitLabel: 'Simpan Panen',
    fields: ['blok', 'jumlah', 'tanggal', 'catatan'],
  },
  pemupukan: {
    title: 'Data Pemupukan',
    endpoint: '/pemupukan',
    submitLabel: 'Simpan Pemupukan',
    fields: ['jenis', 'jumlah', 'blok', 'tanggal', 'catatan'],
  },
  penyiraman: {
    title: 'Data Penyiraman',
    endpoint: '/penyiraman',
    submitLabel: 'Simpan Penyiraman',
    fields: ['blok', 'kondisi', 'tanggal', 'catatan'],
  },
}

function buildInitialForm(type) {
  return {
    jenis: 'Urea',
    jumlah: '',
    blok: 'Blok A',
    kondisi: 'Normal',
    tanggal: new Date().toISOString().slice(0, 10),
    catatan: '',
    type,
  }
}

export default function ManajemenAktivitas() {
  const { jenis } = useParams()
  const config = activityConfig[jenis]
  const prevJenisRef = useRef(jenis)
  const [entries, setEntries] = useState([])
  const [form, setForm] = useState(buildInitialForm(jenis))
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [validation, setValidation] = useState({})

  useEffect(() => {
    // Reset form/validation/messages when jenis changes
    if (prevJenisRef.current !== jenis) {
      setForm(buildInitialForm(jenis))
      setValidation({})
      setMessage('')
      setError('')
      prevJenisRef.current = jenis
    }

    // Fetch data
    const fetchData = async () => {
      if (!config) {
        return
      }
      try {
        const response = await apiClient.get(config.endpoint)
        setEntries(response.data?.data || response.data || [])
      } catch (err) {
        console.error(err)
        setError('Gagal mengambil data aktivitas')
      }
    }

    fetchData()
  }, [jenis, config])

  const validate = () => {
    const next = {}
    if (config.fields.includes('jumlah') && (!form.jumlah.toString().trim() || Number(form.jumlah) <= 0)) {
      next.jumlah = 'Jumlah harus diisi dengan angka yang benar.'
    }
    if (config.fields.includes('tanggal') && !form.tanggal.trim()) {
      next.tanggal = 'Tanggal wajib diisi.'
    }
    if (config.fields.includes('jenis') && !form.jenis.trim()) {
      next.jenis = 'Jenis pupuk wajib dipilih.'
    }
    if (config.fields.includes('kondisi') && !form.kondisi.trim()) {
      next.kondisi = 'Kondisi kebun wajib dipilih.'
    }
    return next
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')
    setError('')

    const next = validate()
    if (Object.keys(next).length) {
      setValidation(next)
      return
    }

    setSaving(true)
    try {
      const payload = {
        blok: form.blok,
        tanggal: form.tanggal,
        catatan: form.catatan,
      }

      if (jenis === 'panen') {
        payload.jumlah = Number(form.jumlah)
      }
      if (jenis === 'pemupukan') {
        payload.jenis = form.jenis
        payload.jumlah = Number(form.jumlah)
      }
      if (jenis === 'penyiraman') {
        payload.kondisi = form.kondisi
      }

      await apiClient.post(config.endpoint, payload)
      setMessage(`${config.title} berhasil disimpan.`)
      setValidation({})
      setForm(buildInitialForm(jenis))
      const response = await apiClient.get(config.endpoint)
      setEntries(response.data?.data || response.data || [])
    } catch (err) {
      console.error(err)
      setError(err.response?.data?.message || `Gagal menyimpan ${jenis}`)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    setError('')
    try {
      await apiClient.delete(`${config.endpoint}/${id}`)
      setEntries((current) => current.filter((item) => item.id !== id))
      setMessage('Data berhasil dihapus.')
    } catch (err) {
      console.error(err)
      setError('Gagal menghapus data.')
    }
  }

  if (!config) {
    const session = getSession()

    return (
      <div className="min-h-screen px-6 py-8">
        <div className="rounded-3xl border border-rose-200 bg-rose-50 p-8 text-rose-700 shadow-sm">
          <h1 className="text-2xl font-semibold">Tipe aktivitas tidak ditemukan</h1>
          <p className="mt-3 text-sm text-rose-700/80">Pastikan URL menggunakan /{session?.role || 'petani'}/aktivitas/panen, /{session?.role || 'petani'}/aktivitas/pemupukan, atau /{session?.role || 'petani'}/aktivitas/penyiraman.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 px-6 py-8 overflow-x-hidden">
      <div className="rounded-[1.75rem] bg-white border border-slate-200 p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">{config.title}</h1>
        <p className="mt-2 text-sm text-slate-500">Kelola data aktivitas sawit secara dinamis berdasarkan jenis aktivitas.</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-[1.75rem] bg-white border border-slate-200 p-6 shadow-sm">
          <div className="mb-6 grid gap-5 sm:grid-cols-2">
            {config.fields.includes('jenis') && (
              <label className="block text-sm font-medium text-slate-700">
                Jenis Pupuk
                <select
                  value={form.jenis}
                  onChange={(event) => setForm({ ...form, jenis: event.target.value })}
                  className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                >
                  <option>Urea</option>
                  <option>NPK</option>
                  <option>ZA</option>
                  <option>SP-36</option>
                </select>
                {validation.jenis && <p className="mt-2 text-sm text-rose-600">{validation.jenis}</p>}
              </label>
            )}

            {config.fields.includes('jumlah') && (
              <label className="block text-sm font-medium text-slate-700">
                Jumlah (Kg)
                <input
                  type="number"
                  min="0"
                  value={form.jumlah}
                  onChange={(event) => setForm({ ...form, jumlah: event.target.value })}
                  className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                  placeholder="0"
                />
                {validation.jumlah && <p className="mt-2 text-sm text-rose-600">{validation.jumlah}</p>}
              </label>
            )}

            {config.fields.includes('kondisi') && (
              <label className="block text-sm font-medium text-slate-700">
                Kondisi Kebun
                <select
                  value={form.kondisi}
                  onChange={(event) => setForm({ ...form, kondisi: event.target.value })}
                  className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                >
                  <option>Normal</option>
                  <option>Kering</option>
                  <option>Lembab</option>
                  <option>Basah</option>
                </select>
                {validation.kondisi && <p className="mt-2 text-sm text-rose-600">{validation.kondisi}</p>}
              </label>
            )}

            <label className="block text-sm font-medium text-slate-700">
              Blok Kebun
              <select
                value={form.blok}
                onChange={(event) => setForm({ ...form, blok: event.target.value })}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              >
                <option>Blok A</option>
                <option>Blok B</option>
                <option>Blok C</option>
                <option>Blok D</option>
              </select>
            </label>

            <label className="block text-sm font-medium text-slate-700">
              Tanggal
              <input
                type="date"
                value={form.tanggal}
                onChange={(event) => setForm({ ...form, tanggal: event.target.value })}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
              {validation.tanggal && <p className="mt-2 text-sm text-rose-600">{validation.tanggal}</p>}
            </label>
          </div>

          <label className="block text-sm font-medium text-slate-700">
            Catatan (opsional)
            <textarea
              value={form.catatan}
              onChange={(event) => setForm({ ...form, catatan: event.target.value })}
              className="mt-2 h-28 w-full rounded-[18px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              placeholder="Contoh: Perawatan dilakukan pada sore hari"
            />
          </label>

          {message && <p className="rounded-3xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</p>}
          {error && <p className="rounded-3xl bg-rose-50 px-4 py-3 text-sm text-rose-600">{error}</p>}

          <div className="mt-4">
            <Button onClick={handleSubmit} disabled={saving} className="h-12 px-6">
              {saving ? 'Menyimpan...' : config.submitLabel}
            </Button>
          </div>
        </section>

        <section className="rounded-[1.75rem] bg-white border border-slate-200 p-6 shadow-sm">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Daftar {jenis === 'panen' ? 'Panen' : jenis === 'pemupukan' ? 'Pemupukan' : 'Penyiraman'}</h2>
              <p className="mt-1 text-sm text-slate-500">Tabel data aktivitas terkini.</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">{entries.length} entri</span>
          </div>

          <div className="mt-6 overflow-x-auto max-w-full">
            <table className="min-w-full text-left text-sm text-slate-600">
              <thead className="border-b border-slate-200 text-slate-900">
                <tr>
                  <th className="px-4 py-3 font-medium">Tanggal</th>
                  <th className="px-4 py-3 font-medium">Blok</th>
                  {config.fields.includes('jenis') && <th className="px-4 py-3 font-medium">Jenis</th>}
                  {config.fields.includes('jumlah') && <th className="px-4 py-3 font-medium">Jumlah</th>}
                  {config.fields.includes('kondisi') && <th className="px-4 py-3 font-medium">Kondisi</th>}
                  <th className="px-4 py-3 font-medium">Catatan</th>
                  <th className="px-4 py-3 font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((item) => (
                  <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="px-4 py-4">{item.tanggal || '-'}</td>
                    <td className="px-4 py-4">{item.blok || '-'}</td>
                    {config.fields.includes('jenis') && <td className="px-4 py-4">{item.jenis || '-'}</td>}
                    {config.fields.includes('jumlah') && <td className="px-4 py-4">{item.jumlah ?? '-'}</td>}
                    {config.fields.includes('kondisi') && <td className="px-4 py-4">{item.kondisi || '-'}</td>}
                    <td className="px-4 py-4">{item.catatan || '-'}</td>
                    <td className="px-4 py-4">
                      <Button variant="danger" onClick={() => handleDelete(item.id)}>Hapus</Button>
                    </td>
                  </tr>
                ))}
                {entries.length === 0 && (
                  <tr>
                    <td colSpan={config.fields.length + 4} className="px-4 py-6 text-center text-sm text-slate-500">
                      Belum ada data {jenis}.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}
