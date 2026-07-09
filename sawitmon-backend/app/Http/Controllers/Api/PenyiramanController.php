<?php

namespace App\Http\Controllers\Api;

use App\Models\Penyiraman;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use App\Http\Controllers\Controller;

class PenyiramanController extends Controller
{
    public function index(Request $request)
    {
        $penyiraman = Penyiraman::where('user_id', $request->user()->id)
            ->orderBy('tanggal', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Daftar penyiraman berhasil diambil',
            'data' => $penyiraman,
        ]);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'blok' => 'required|string|exists:blok_kebuns,nama_blok',
            'kondisi' => 'required|string|max:255',
            'tanggal' => 'required|date|before_or_equal:today',
            'catatan' => 'nullable|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validasi gagal',
                'errors' => $validator->errors(),
            ], 422);
        }

        $penyiraman = Penyiraman::create([
            'user_id' => $request->user()->id,
            'blok' => $request->blok,
            'kondisi' => $request->kondisi,
            'tanggal' => $request->tanggal,
            'catatan' => $request->catatan,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Data berhasil disimpan',
            'data' => $penyiraman,
        ], 201);
    }

    public function show(Request $request, $id)
    {
        $penyiraman = Penyiraman::where('user_id', $request->user()->id)->find($id);

        if (!$penyiraman) {
            return response()->json([
                'success' => false,
                'message' => 'Data tidak ditemukan',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Data penyiraman berhasil diambil',
            'data' => $penyiraman,
        ]);
    }

    public function update(Request $request, $id)
    {
        $penyiraman = Penyiraman::where('user_id', $request->user()->id)->find($id);

        if (!$penyiraman) {
            return response()->json([
                'success' => false,
                'message' => 'Data tidak ditemukan',
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'blok' => 'sometimes|string|exists:blok_kebuns,nama_blok',
            'kondisi' => 'sometimes|string|max:255',
            'tanggal' => 'sometimes|date|before_or_equal:today',
            'catatan' => 'nullable|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validasi gagal',
                'errors' => $validator->errors(),
            ], 422);
        }

        $penyiraman->update($request->only(['blok', 'kondisi', 'tanggal', 'catatan']));

        return response()->json([
            'success' => true,
            'message' => 'Data berhasil diperbarui',
            'data' => $penyiraman,
        ]);
    }

    public function destroy(Request $request, $id)
    {
        $penyiraman = Penyiraman::where('user_id', $request->user()->id)->find($id);

        if (!$penyiraman) {
            return response()->json([
                'success' => false,
                'message' => 'Data tidak ditemukan',
            ], 404);
        }

        $penyiraman->delete();

        return response()->json([
            'success' => true,
            'message' => 'Data berhasil dihapus',
        ]);
    }
}
