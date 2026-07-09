import { useState } from 'react'
import { FileText, Download, Printer } from 'lucide-react'
import Button from '../components/Button'

export default function Laporan() {
  const [filterType, setFilterType] = useState('all')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [selectedPetani, setSelectedPetani] = useState('')
  const [selectedBlok, setSelectedBlok] = useState('')

  const dummyPetani = ['Budi', 'Joni', 'Santi']
  const dummyBlok = ['Blok A', 'Blok B', 'Blok C']

  const dummyReports = {
    panen: [
      { tanggal: '01/06/2026', petani: 'Budi', blok: 'Blok A', berat: '250 Kg' },
      { tanggal: '02/06/2026', petani: 'Joni', blok: 'Blok B', berat: '180 Kg' },
      { tanggal: '03/06/2026', petani: 'Santi', blok: 'Blok C', berat: '320 Kg' },
    ],
    pemupukan: [
      { tanggal: '01/06/2026', petani: 'Budi', pupuk: 'NPK 15-15-15', jumlah: '50 Kg' },
      { tanggal: '02/06/2026', petani: 'Joni', pupuk: 'Urea', jumlah: '30 Kg' },
      { tanggal: '03/06/2026', petani: 'Santi', pupuk: 'NPK 15-15-15', jumlah: '60 Kg' },
    ],
    penyiraman: [
      { tanggal: '01/06/2026', petani: 'Budi', kondisi: 'Baik', blok: 'Blok A' },
      { tanggal: '02/06/2026', petani: 'Joni', kondisi: 'Normal', blok: 'Blok B' },
      { tanggal: '03/06/2026', petani: 'Santi', kondisi: 'Baik', blok: 'Blok C' },
    ],
  }

  const getReportData = () => {
    if (filterType === 'all') {
      return { panen: dummyReports.panen, pemupukan: dummyReports.pemupukan, penyiraman: dummyReports.penyiraman }
    }
    if (filterType === 'panen') {
      return { panen: dummyReports.panen }
    }
    if (filterType === 'pemupukan') {
      return { pemupukan: dummyReports.pemupukan }
    }
    if (filterType === 'penyiraman') {
      return { penyiraman: dummyReports.penyiraman }
    }
  }

  const handleExportPDF = () => {
    alert('Export PDF akan diimplementasikan')
  }

  const handleExportExcel = () => {
    alert('Export Excel akan diimplementasikan')
  }

  const handlePrint = () => {
    window.print()
  }

  const reportData = getReportData()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <FileText className="w-8 h-8 text-emerald-700" />
          <h1 className="text-3xl font-bold text-slate-900">Laporan Kebun</h1>
        </div>
        <p className="text-slate-600">Buat laporan aktivitas kebun dengan filter yang dapat disesuaikan dan ekspor dalam berbagai format.</p>
      </div>

      {/* Filter Section */}
      <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Filter Laporan</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="form-control">
            <label className="label">
              <span className="label-text text-sm font-semibold">Jenis Aktivitas</span>
            </label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="select select-bordered w-full bg-slate-50"
            >
              <option value="all">Semua Aktivitas</option>
              <option value="panen">Panen</option>
              <option value="pemupukan">Pemupukan</option>
              <option value="penyiraman">Penyiraman</option>
            </select>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text text-sm font-semibold">Tanggal Awal</span>
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="input input-bordered w-full bg-slate-50"
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text text-sm font-semibold">Tanggal Akhir</span>
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="input input-bordered w-full bg-slate-50"
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text text-sm font-semibold">Petani</span>
            </label>
            <select
              value={selectedPetani}
              onChange={(e) => setSelectedPetani(e.target.value)}
              className="select select-bordered w-full bg-slate-50"
            >
              <option value="">Semua Petani</option>
              {dummyPetani.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text text-sm font-semibold">Blok</span>
            </label>
            <select
              value={selectedBlok}
              onChange={(e) => setSelectedBlok(e.target.value)}
              className="select select-bordered w-full bg-slate-50"
            >
              <option value="">Semua Blok</option>
              {dummyBlok.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Report Tables */}
      <div className="space-y-6">
        {/* Laporan Panen */}
        {(filterType === 'all' || filterType === 'panen') && reportData.panen && (
          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Laporan Panen</h3>
            <div className="table-wrapper">
              <table className="app-table">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Tanggal</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Petani</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Blok</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Berat</th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.panen.map((row, i) => (
                    <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 px-4">{row.tanggal}</td>
                      <td className="py-3 px-4">{row.petani}</td>
                      <td className="py-3 px-4">{row.blok}</td>
                      <td className="py-3 px-4 font-medium text-emerald-700">{row.berat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Laporan Pemupukan */}
        {(filterType === 'all' || filterType === 'pemupukan') && reportData.pemupukan && (
          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Laporan Pemupukan</h3>
            <div className="table-wrapper">
              <table className="app-table">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Tanggal</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Petani</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Jenis Pupuk</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Jumlah</th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.pemupukan.map((row, i) => (
                    <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 px-4">{row.tanggal}</td>
                      <td className="py-3 px-4">{row.petani}</td>
                      <td className="py-3 px-4">{row.pupuk}</td>
                      <td className="py-3 px-4 font-medium text-slate-700">{row.jumlah}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Laporan Penyiraman */}
        {(filterType === 'all' || filterType === 'penyiraman') && reportData.penyiraman && (
          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Laporan Penyiraman</h3>
            <div className="table-wrapper">
              <table className="app-table">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Tanggal</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Petani</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Blok</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Kondisi Kebun</th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.penyiraman.map((row, i) => (
                    <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 px-4">{row.tanggal}</td>
                      <td className="py-3 px-4">{row.petani}</td>
                      <td className="py-3 px-4">{row.blok}</td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          row.kondisi === 'Baik' ? 'bg-emerald-100 text-emerald-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {row.kondisi}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Export Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button onClick={handleExportPDF}>
          <Download className="w-4 h-4" />
          Export PDF
        </Button>
        <Button variant="outline" onClick={handleExportExcel}>
          <Download className="w-4 h-4" />
          Export Excel
        </Button>
        <Button variant="outline" onClick={handlePrint}>
          <Printer className="w-4 h-4" />
          Print
        </Button>
      </div>
    </div>
  )
}
