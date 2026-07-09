<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Pemupukan;
use App\Models\Penyiraman;
use App\Models\Panen;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create users
        $pemilik = User::firstOrCreate(
            ['email' => 'santi@kebun.com'],
            [
                'name' => 'Ibu Santi',
                'password' => Hash::make('pemilik123'),
                'role' => 'pemilik',
            ]
        );

        $petani = User::firstOrCreate(
            ['email' => 'budi@kebun.com'],
            [
                'name' => 'Budi',
                'password' => Hash::make('petani123'),
                'role' => 'petani',
            ]
        );

        // Create sample Pemupukan entries for Petani
        Pemupukan::create([
            'user_id' => $petani->id,
            'jenis' => 'Urea',
            'jumlah' => 50,
            'blok' => 'Blok A',
            'tanggal' => Carbon::now(),
            'catatan' => 'Pupuk diberikan merata.',
        ]);

        Pemupukan::create([
            'user_id' => $petani->id,
            'jenis' => 'NPK',
            'jumlah' => 45,
            'blok' => 'Blok D',
            'tanggal' => Carbon::now()->subMonth(),
            'catatan' => 'Pupuk NPK untuk tanaman muda.',
        ]);

        // Create sample Penyiraman entries for Petani
        Penyiraman::create([
            'user_id' => $petani->id,
            'blok' => 'Blok C',
            'kondisi' => 'Kebun dalam kondisi lembab, tidak terlalu kering.',
            'tanggal' => Carbon::now(),
            'catatan' => 'Air disalurkan ke semua tanaman.',
        ]);

        // Create sample Panen entries for Petani
        Panen::create([
            'user_id' => $petani->id,
            'blok' => 'Blok A',
            'jumlah' => 120,
            'tanggal' => Carbon::now(),
            'catatan' => 'Panen bagus, produktivitas stabil.',
        ]);

        Panen::create([
            'user_id' => $petani->id,
            'blok' => 'Blok A',
            'jumlah' => 98,
            'tanggal' => Carbon::now()->subMonths(2),
            'catatan' => 'Panen bulan lalu.',
        ]);
    }
}
