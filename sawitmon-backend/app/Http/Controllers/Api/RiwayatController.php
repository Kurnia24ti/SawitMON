<?php

namespace App\Http\Controllers\Api;

use App\Models\Pemupukan;
use App\Models\Penyiraman;
use App\Models\Panen;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class RiwayatController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $jenis = $request->query('jenis');
        $dari = $request->query('dari');
        $sampai = $request->query('sampai');

        $allowedJenis = ['pemupukan', 'penyiraman', 'panen'];

        if ($jenis && !in_array($jenis, $allowedJenis, true)) {
            return response()->json([
                'success' => false,
                'message' => 'Jenis filter tidak valid',
            ], 422);
        }

        $results = collect();

        if (!$jenis || $jenis === 'pemupukan') {
            $query = Pemupukan::with('user')->orderBy('tanggal', 'desc');
            if ($user->role !== 'pemilik') {
                $query->where('user_id', $user->id);
            }
            if ($dari) {
                $query->where('tanggal', '>=', $dari);
            }
            if ($sampai) {
                $query->where('tanggal', '<=', $sampai);
            }
            $results = $results->merge($query->get()->map(fn($item) => [
                'id' => $item->id,
                'jenis' => 'pemupukan',
                'blok' => $item->blok,
                'tanggal' => $item->tanggal,
                'kondisi' => $item->kondisi ?? null,
                'jumlah' => $item->jumlah,
                'deskripsi' => $item->catatan,
                'user_name' => $item->user?->name,
            ]));
        }

        if (!$jenis || $jenis === 'penyiraman') {
            $query = Penyiraman::with('user')->orderBy('tanggal', 'desc');
            if ($user->role !== 'pemilik') {
                $query->where('user_id', $user->id);
            }
            if ($dari) {
                $query->where('tanggal', '>=', $dari);
            }
            if ($sampai) {
                $query->where('tanggal', '<=', $sampai);
            }
            $results = $results->merge($query->get()->map(fn($item) => [
                'id' => $item->id,
                'jenis' => 'penyiraman',
                'blok' => $item->blok,
                'tanggal' => $item->tanggal,
                'kondisi' => $item->kondisi,
                'jumlah' => null,
                'deskripsi' => $item->catatan,
                'user_name' => $item->user?->name,
            ]));
        }

        if (!$jenis || $jenis === 'panen') {
            $query = Panen::with('user')->orderBy('tanggal', 'desc');
            if ($user->role !== 'pemilik') {
                $query->where('user_id', $user->id);
            }
            if ($dari) {
                $query->where('tanggal', '>=', $dari);
            }
            if ($sampai) {
                $query->where('tanggal', '<=', $sampai);
            }
            $results = $results->merge($query->get()->map(fn($item) => [
                'id' => $item->id,
                'jenis' => 'panen',
                'blok' => $item->blok,
                'tanggal' => $item->tanggal,
                'kondisi' => null,
                'jumlah' => $item->jumlah,
                'deskripsi' => $item->catatan,
                'user_name' => $item->user?->name,
            ]));
        }

        $results = $results->sortByDesc('tanggal')->values();

        return response()->json([
            'success' => true,
            'message' => 'Data riwayat berhasil diambil',
            'data' => $results,
        ]);
    }
}
