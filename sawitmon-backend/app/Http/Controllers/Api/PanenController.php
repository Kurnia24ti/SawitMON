<?php

namespace App\Http\Controllers\Api;

use App\Models\Panen;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use App\Http\Controllers\Controller;

class PanenController extends Controller
{
    public function index(Request $request)
    {
        $panen = Panen::where('user_id', $request->user()->id)
            ->orderBy('tanggal', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Daftar panen berhasil diambil',
            'data' => $panen,
        ]);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'blok' => 'required|string|exists:blok_kebuns,nama_blok',
            'jumlah' => 'required|numeric|min:0.01',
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

        $panen = Panen::create([
            'user_id' => $request->user()->id,
            'blok' => $request->blok,
            'jumlah' => $request->jumlah,
            'tanggal' => $request->tanggal,
            'catatan' => $request->catatan,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Data berhasil disimpan',
            'data' => $panen,
        ], 201);
    }

    public function show(Request $request, $id)
    {
        $panen = Panen::where('user_id', $request->user()->id)->find($id);

        if (!$panen) {
            return response()->json([
                'success' => false,
                'message' => 'Data tidak ditemukan',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Data panen berhasil diambil',
            'data' => $panen,
        ]);
    }

    public function update(Request $request, $id)
    {
        $panen = Panen::where('user_id', $request->user()->id)->find($id);

        if (!$panen) {
            return response()->json([
                'success' => false,
                'message' => 'Data tidak ditemukan',
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'blok' => 'sometimes|string|exists:blok_kebuns,nama_blok',
            'jumlah' => 'sometimes|numeric|min:0.01',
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

        $panen->update($request->only(['blok', 'jumlah', 'tanggal', 'catatan']));

        return response()->json([
            'success' => true,
            'message' => 'Data berhasil diperbarui',
            'data' => $panen,
        ]);
    }

    public function destroy(Request $request, $id)
    {
        $panen = Panen::where('user_id', $request->user()->id)->find($id);

        if (!$panen) {
            return response()->json([
                'success' => false,
                'message' => 'Data tidak ditemukan',
            ], 404);
        }

        $panen->delete();

        return response()->json([
            'success' => true,
            'message' => 'Data berhasil dihapus',
        ]);
    }
}
