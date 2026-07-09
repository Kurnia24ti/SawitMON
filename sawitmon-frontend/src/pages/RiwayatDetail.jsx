import { useParams, useNavigate } from 'react-router-dom'
import { loadEntries } from '../lib/data'
import { formatDateID } from '../lib/utils'
import { getRolePath } from '../lib/session'
import Button from '../components/Button'

/**
 * Detail page untuk satu entry sesuai modul Pertemuan 7-9 (Dynamic Route).
 */
export default function RiwayatDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const entries = loadEntries()
  const entry = entries.find(item => item.id === id)

  if (!entry) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-[#6b7280]">Data tidak ditemukan</p>
        <Button onClick={() => navigate(`${getRolePath()}/riwayat-data`)} className="mt-4 px-6 py-3">
          Kembali ke Riwayat
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" onClick={() => navigate(`${getRolePath()}/riwayat-data`)} className="px-4 py-2">
          ← Kembali
        </Button>
        <div>
          <h3 className="text-xl font-semibold text-[#111827]">Detail {entry.type === 'panen' ? 'Panen' : entry.type === 'pemupukan' ? 'Pemupukan' : 'Penyiraman'}</h3>
          <p className="mt-1 text-sm text-[#6b7280]">ID: {entry.id}</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-[14px] border border-slate-200/80 bg-white p-6 shadow-sm">
          <h4 className="text-lg font-semibold text-[#111827]">Informasi Umum</h4>
          <div className="mt-4 space-y-3">
            <div>
              <p className="text-sm font-medium text-[#374151]">Tanggal</p>
              <p className="text-sm text-[#6b7280]">{formatDateID(entry.tanggal)}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-[#374151]">Blok Kebun</p>
              <p className="text-sm text-[#6b7280]">{entry.blok}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-[#374151]">Petani</p>
              <p className="text-sm text-[#6b7280]">{entry.user}</p>
            </div>
          </div>
        </div>

        <div className="rounded-[14px] border border-slate-200/80 bg-white p-6 shadow-sm">
          <h4 className="text-lg font-semibold text-[#111827]">Detail Kegiatan</h4>
          <div className="mt-4 space-y-3">
            {entry.type === 'pemupukan' && (
              <>
                <div>
                  <p className="text-sm font-medium text-[#374151]">Jenis Pupuk</p>
                  <p className="text-sm text-[#6b7280]">{entry.jenis}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-[#374151]">Jumlah</p>
                  <p className="text-sm text-[#6b7280]">{entry.jumlah} Kg</p>
                </div>
              </>
            )}
            {entry.type === 'penyiraman' && (
              <div>
                <p className="text-sm font-medium text-[#374151]">Kondisi Kebun</p>
                <p className="text-sm text-[#6b7280]">{entry.kondisi}</p>
              </div>
            )}
            {entry.type === 'panen' && (
              <div>
                <p className="text-sm font-medium text-[#374151]">Jumlah Panen</p>
                <p className="text-sm text-[#6b7280]">{entry.jumlah} Kg</p>
              </div>
            )}
            {entry.catatan && (
              <div>
                <p className="text-sm font-medium text-[#374151]">Catatan</p>
                <p className="text-sm text-[#6b7280]">{entry.catatan}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}