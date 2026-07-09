/**
 * Utility functions shared across the app.
 */
export function formatDateID(dateString) {
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) return dateString
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function formatNumber(value) {
  return new Intl.NumberFormat('id-ID').format(value)
}

export function getMonthLabel(date) {
  return new Intl.DateTimeFormat('id-ID', { month: 'short' }).format(date)
}

export function groupBy(array, key) {
  return array.reduce((acc, item) => {
    const group = item[key]
    acc[group] = acc[group] || []
    acc[group].push(item)
    return acc
  }, {})
}

export function getMonthKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return `${year}-${month}`
}
