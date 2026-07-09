<?php

namespace App\Http\Controllers\Api;

use App\Models\Pemupukan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use App\Http\Controllers\Controller;

class PemupukanController extends Controller
{
    public function index(Request $request)
    {
        $pemupukan = Pemupukan::where('user_id', $request->user()->id)
            ->orderBy('tanggal', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Daftar pemupukan berhasil diambil',
            'data' => $pemupukan,
        ]);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'jenis' => 'required|string|max:100',
            'jumlah' => 'required|numeric|min:0.01',
            'blok' => 'required|string|exists:blok_kebuns,nama_blok',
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

        $pemupukan = Pemupukan::create([
            'user_id' => $request->user()->id,
            'jenis' => $request->jenis,
            'jumlah' => $request->jumlah,
            'blok' => $request->blok,
            'tanggal' => $request->tanggal,
            'catatan' => $request->catatan,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Data berhasil disimpan',
            'data' => $pemupukan,
        ], 201);
    }

    public function show(Request $request, $id)
    {
        $pemupukan = Pemupukan::where('user_id', $request->user()->id)->find($id);

        if (!$pemupukan) {
            return response()->json([
                'success' => false,
                'message' => 'Data tidak ditemukan',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Data pemupukan berhasil diambil',
            'data' => $pemupukan,
        ]);
    }

    public function update(Request $request, $id)
    {
        $pemupukan = Pemupukan::where('user_id', $request->user()->id)->find($id);

        if (!$pemupukan) {
            return response()->json([
                'success' => false,
                'message' => 'Data tidak ditemukan',
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'jenis' => 'sometimes|string|max:100',
            'jumlah' => 'sometimes|numeric|min:0.01',
            'blok' => 'sometimes|string|exists:blok_kebuns,nama_blok',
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

        $pemupukan->update($request->only(['jenis', 'jumlah', 'blok', 'tanggal', 'catatan']));

        return response()->json([
            'success' => true,
            'message' => 'Data berhasil diperbarui',
            'data' => $pemupukan,
        ]);
    }

    public function destroy(Request $request, $id)
    {
        $pemupukan = Pemupukan::where('user_id', $request->user()->id)->find($id);

        if (!$pemupukan) {
            return response()->json([
                'success' => false,
                'message' => 'Data tidak ditemukan',
            ], 404);
        }

        $pemupukan->delete();

        return response()->json([
            'success' => true,
            'message' => 'Data berhasil dihapus',
        ]);
    }
}
