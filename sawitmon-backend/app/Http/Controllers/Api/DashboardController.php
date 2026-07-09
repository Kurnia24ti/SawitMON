<?php

namespace App\Http\Controllers\Api;

use App\Models\Pemupukan;
use App\Models\Penyiraman;
use App\Models\Panen;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use App\Http\Controllers\Controller;

class DashboardController extends Controller
{
    public function summary(Request $request)
    {
        $user = $request->user();
        $currentMonth = Carbon::now();

        $pemupukanQuery = Pemupukan::query();
        $penyiramanQuery = Penyiraman::query();
        $panenQuery = Panen::query();

        if ($user->role !== 'pemilik') {
            $pemupukanQuery->where('user_id', $user->id);
            $penyiramanQuery->where('user_id', $user->id);
            $panenQuery->where('user_id', $user->id);
        }

        $pemupukanThisMonth = (clone $pemupukanQuery)
            ->whereMonth('tanggal', $currentMonth->month)
            ->whereYear('tanggal', $currentMonth->year)
            ->count();

        $penyiramanThisMonth = (clone $penyiramanQuery)
            ->whereMonth('tanggal', $currentMonth->month)
            ->whereYear('tanggal', $currentMonth->year)
            ->count();

        $panenThisMonth = (clone $panenQuery)
            ->whereMonth('tanggal', $currentMonth->month)
            ->whereYear('tanggal', $currentMonth->year)
            ->count();

        $panenJumlahThisMonth = (clone $panenQuery)
            ->whereMonth('tanggal', $currentMonth->month)
            ->whereYear('tanggal', $currentMonth->year)
            ->sum('jumlah');

        return response()->json([
            'success' => true,
            'message' => 'Ringkasan dashboard berhasil diambil',
            'data' => [
                'pemupukan' => $pemupukanThisMonth,
                'penyiraman' => $penyiramanThisMonth,
                'panen' => $panenThisMonth,
                'panenJumlah' => $panenJumlahThisMonth,
            ],
        ]);
    }

    public function stats(Request $request)
    {
        return $this->summary($request);
    }

    public function activities(Request $request)
    {
        $user = $request->user();
        $limit = $request->get('limit', 10);

        $pemupukanQuery = Pemupukan::query();
        $penyiramanQuery = Penyiraman::query();
        $panenQuery = Panen::query();

        if ($user->role !== 'pemilik') {
            $pemupukanQuery->where('user_id', $user->id);
            $penyiramanQuery->where('user_id', $user->id);
            $panenQuery->where('user_id', $user->id);
        }

        $pemupukan = $pemupukanQuery->with('user')->get()->map(fn($item) => [
            'id' => $item->id,
            'type' => 'pemupukan',
            'title' => "Pemupukan: {$item->jenis}",
            'blok' => $item->blok,
            'tanggal' => $item->tanggal,
            'catatan' => $item->catatan,
            'created_at' => $item->created_at,
            'user_name' => $item->user?->name,
        ]);

        $penyiraman = $penyiramanQuery->with('user')->get()->map(fn($item) => [
            'id' => $item->id,
            'type' => 'penyiraman',
            'title' => "Penyiraman: {$item->blok}",
            'blok' => $item->blok,
            'tanggal' => $item->tanggal,
            'catatan' => $item->catatan,
            'created_at' => $item->created_at,
            'user_name' => $item->user?->name,
        ]);

        $panen = $panenQuery->with('user')->get()->map(fn($item) => [
            'id' => $item->id,
            'type' => 'panen',
            'title' => "Panen: {$item->jumlah} kg",
            'blok' => $item->blok,
            'tanggal' => $item->tanggal,
            'catatan' => $item->catatan,
            'created_at' => $item->created_at,
            'user_name' => $item->user?->name,
        ]);

        $activities = collect()
            ->merge($pemupukan)
            ->merge($penyiraman)
            ->merge($panen)
            ->sortByDesc('tanggal')
            ->take($limit)
            ->values();

        return response()->json([
            'success' => true,
            'message' => 'Data aktivitas berhasil diambil',
            'data' => $activities,
        ]);
    }
}
