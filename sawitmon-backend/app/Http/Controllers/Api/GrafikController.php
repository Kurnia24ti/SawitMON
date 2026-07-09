<?php

namespace App\Http\Controllers\Api;

use App\Models\Panen;
use App\Models\Pemupukan;
use App\Models\Penyiraman;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use App\Http\Controllers\Controller;

class GrafikController extends Controller
{
    public function panen(Request $request)
    {
        $user = $request->user();

        $query = Panen::query();
        if ($user->role !== 'pemilik') {
            $query->where('user_id', $user->id);
        }

        $panenData = $query
            ->selectRaw('DATE_FORMAT(tanggal, "%Y-%m-%d") as tanggal, SUM(jumlah) as jumlah_panen')
            ->groupBy('tanggal')
            ->orderBy('tanggal')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data grafik panen berhasil diambil',
            'data' => $panenData,
        ]);
    }

    public function aktivitas(Request $request)
    {
        $user = $request->user();

        $pemupukanQuery = Pemupukan::query();
        $penyiramanQuery = Penyiraman::query();
        $panenQuery = Panen::query();

        if ($user->role !== 'pemilik') {
            $pemupukanQuery->where('user_id', $user->id);
            $penyiramanQuery->where('user_id', $user->id);
            $panenQuery->where('user_id', $user->id);
        }

        $startDate = Carbon::now()->subMonths(6)->startOfMonth();

        $pemupukanData = $pemupukanQuery
            ->where('tanggal', '>=', $startDate)
            ->selectRaw('DATE_FORMAT(tanggal, "%Y-%m") as bulan, COUNT(*) as jumlah')
            ->groupBy('bulan')
            ->orderBy('bulan')
            ->get()
            ->map(fn($item) => ['bulan' => $item->bulan, 'pemupukan' => $item->jumlah]);

        $penyiramanData = $penyiramanQuery
            ->where('tanggal', '>=', $startDate)
            ->selectRaw('DATE_FORMAT(tanggal, "%Y-%m") as bulan, COUNT(*) as jumlah')
            ->groupBy('bulan')
            ->orderBy('bulan')
            ->get()
            ->map(fn($item) => ['bulan' => $item->bulan, 'penyiraman' => $item->jumlah]);

        $panenData = $panenQuery
            ->where('tanggal', '>=', $startDate)
            ->selectRaw('DATE_FORMAT(tanggal, "%Y-%m") as bulan, COUNT(*) as jumlah')
            ->groupBy('bulan')
            ->orderBy('bulan')
            ->get()
            ->map(fn($item) => ['bulan' => $item->bulan, 'panen' => $item->jumlah]);

        $result = [];
        foreach (range(0, 5) as $offset) {
            $month = Carbon::now()->subMonths($offset)->format('Y-m');
            $result[$month] = [
                'bulan' => $month,
                'pemupukan' => 0,
                'penyiraman' => 0,
                'panen' => 0,
            ];
        }

        foreach ($pemupukanData as $row) {
            if (isset($result[$row['bulan']])) {
                $result[$row['bulan']]['pemupukan'] = $row['pemupukan'];
            }
        }

        foreach ($penyiramanData as $row) {
            if (isset($result[$row['bulan']])) {
                $result[$row['bulan']]['penyiraman'] = $row['penyiraman'];
            }
        }

        foreach ($panenData as $row) {
            if (isset($result[$row['bulan']])) {
                $result[$row['bulan']]['panen'] = $row['panen'];
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Data grafik aktivitas berhasil diambil',
            'data' => array_values($result),
        ]);
    }
}
