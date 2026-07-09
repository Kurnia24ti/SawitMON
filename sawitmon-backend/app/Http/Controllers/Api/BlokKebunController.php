<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BlokKebun;
use Illuminate\Http\Request;

class BlokKebunController extends Controller
{
    public function index(Request $request)
    {
        $blokKebuns = BlokKebun::orderBy('nama_blok')->get();

        return response()->json([
            'success' => true,
            'message' => 'Daftar blok kebun berhasil diambil',
            'data' => $blokKebuns,
        ]);
    }
}
