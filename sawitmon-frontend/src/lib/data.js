/**
 * Fake history loader and aggregation utilities for MVP.
 */
import { formatDateID, getMonthKey, getMonthLabel } from './utils'

const STORAGE_KEY = 'sawitmon_entries'

function createSampleEntries() {
  const today = new Date()
  const day = String(today.getDate()).padStart(2, '0')
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const thisMonth = `${today.getFullYear()}-${month}-${day}`
  const prior = new Date(today)
  prior.setMonth(today.getMonth() - 1)
  const priorTwo = new Date(today)
  priorTwo.setMonth(today.getMonth() - 2)

  return [
    {
      id: '1',
      type: 'panen',
      blok: 'Blok A',
      jumlah: 120,
      tanggal: thisMonth,
      catatan: 'Panen bagus, produktivitas stabil.',
      user: 'Budi',
      userEmail: 'budi@kebun.com',
      createdAt: thisMonth,
    },
    {
      id: '2',
      type: 'pemupukan',
      blok: 'Blok B',
      jumlah: 50,
      jenis: 'Urea',
      tanggal: thisMonth,
      catatan: 'Pupuk diberikan merata.',
      user: 'Budi',
      userEmail: 'budi@kebun.com',
      createdAt: thisMonth,
    },
    {
      id: '3',
      type: 'penyiraman',
      blok: 'Blok C',
      kondisi: 'Kebun dalam kondisi lembab, tidak terlalu kering.',
      tanggal: thisMonth,
      catatan: 'Air disalurkan ke semua tanaman.',
      user: 'Budi',
      userEmail: 'budi@kebun.com',
      createdAt: thisMonth,
    },
    {
      id: '4',
      type: 'panen',
      blok: 'Blok A',
      jumlah: 98,
      tanggal: `${priorTwo.getFullYear()}-${String(priorTwo.getMonth() + 1).padStart(2, '0')}-14`,
      catatan: 'Panen bulan lalu.',
      user: 'Budi',
      userEmail: 'budi@kebun.com',
      createdAt: `${priorTwo.getFullYear()}-${String(priorTwo.getMonth() + 1).padStart(2, '0')}-14`,
    },
    {
      id: '5',
      type: 'pemupukan',
      blok: 'Blok D',
      jumlah: 45,
      jenis: 'NPK',
      tanggal: `${prior.getFullYear()}-${String(prior.getMonth() + 1).padStart(2, '0')}-08`,
      catatan: 'Pupuk NPK untuk tanaman muda.',
      user: 'Budi',
      userEmail: 'budi@kebun.com',
      createdAt: `${prior.getFullYear()}-${String(prior.getMonth() + 1).padStart(2, '0')}-08`,
    },
  ]
}

function persist(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
}

export function loadEntries() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    const sample = createSampleEntries()
    persist(sample)
    return sample
  }
  try {
    return JSON.parse(raw)
  } catch {
    const sample = createSampleEntries()
    persist(sample)
    return sample
  }
}

export function saveEntry(entry) {
  const entries = loadEntries()
  const next = [...entries, { ...entry, id: String(Date.now()) }]
  persist(next)
  return next
}

export function getRecentActivities(entries, limit = 5) {
  return [...entries]
    .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal))
    .slice(0, limit)
}

export function getLastUpdate(entries) {
  if (!entries.length) return null
  const sorted = [...entries].sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal))
  return sorted[0]
}

export function getSixMonthLabels() {
  const labels = []
  const today = new Date()
  for (let index = 5; index >= 0; index -= 1) {
    const date = new Date(today.getFullYear(), today.getMonth() - index, 1)
    labels.push({
      key: getMonthKey(date),
      label: getMonthLabel(date),
    })
  }
  return labels
}

export function buildPemilikStats(entries) {
  const now = new Date()
  const todayKey = formatDateID(now)
  const currentMonthKey = getMonthKey(now)
  const monthLabels = getSixMonthLabels()

  const totalHarvest = entries
    .filter((item) => item.type === 'panen')
    .reduce((sum, item) => sum + Number(item.jumlah || 0), 0)

  const todayCount = entries.filter(
    (item) => formatDateID(item.tanggal) === todayKey,
  ).length

  const fertilizerCount = entries.filter(
    (item) => item.type === 'pemupukan' && getMonthKey(new Date(item.tanggal)) === currentMonthKey,
  ).length

  const wateringCount = entries.filter(
    (item) => item.type === 'penyiraman' && getMonthKey(new Date(item.tanggal)) === currentMonthKey,
  ).length

  const harvestTrend = monthLabels.map(({ key, label }) => {
    const total = entries
      .filter((item) => item.type === 'panen' && getMonthKey(new Date(item.tanggal)) === key)
      .reduce((sum, item) => sum + Number(item.jumlah || 0), 0)
    return { month: label, value: total }
  })

  const careSeries = ['pemupukan', 'penyiraman', 'panen'].map((type) => ({
    type,
    values: monthLabels.map(({ key }) =>
      entries.filter((item) => item.type === type && getMonthKey(new Date(item.tanggal)) === key).length,
    ),
  }))

  return {
    totalHarvest,
    todayCount,
    fertilizerCount,
    wateringCount,
    harvestTrend,
    careSeries,
  }
}

export function buildPetaniStats(entries, userEmail) {
  const ownEntries = entries.filter((item) => item.userEmail === userEmail)
  const now = new Date()
  const currentMonth = getMonthKey(now)
  const monthLabels = getSixMonthLabels()

  const monthlyCounts = ownEntries
    .filter((item) => getMonthKey(new Date(item.tanggal)) === currentMonth)
    .reduce(
      (acc, entry) => {
        acc[entry.type] = (acc[entry.type] || 0) + 1
        return acc
      },
      { pemupukan: 0, penyiraman: 0, panen: 0 },
    )

  const monthlySummary = monthLabels.map(({ label, key }) => ({
    month: label,
    values: {
      pemupukan: ownEntries.filter((item) => item.type === 'pemupukan' && getMonthKey(new Date(item.tanggal)) === key).length,
      penyiraman: ownEntries.filter((item) => item.type === 'penyiraman' && getMonthKey(new Date(item.tanggal)) === key).length,
      panen: ownEntries.filter((item) => item.type === 'panen' && getMonthKey(new Date(item.tanggal)) === key).length,
    },
  }))

  return {
    ownEntries,
    monthlyCounts,
    monthlySummary,
  }
}

export function normalizeEntry(entry) {
  return {
    ...entry,
    tanggal: entry.tanggal || new Date().toISOString().slice(0, 10),
    createdAt: entry.tanggal || new Date().toISOString().slice(0, 10),
  }
}
