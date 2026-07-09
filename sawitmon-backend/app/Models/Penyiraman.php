<?php

namespace App\Models;

use App\Models\BlokKebun;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;

class Penyiraman extends Model
{
    protected $table = 'penyiraman';
    protected $fillable = ['user_id', 'blok', 'kondisi', 'tanggal', 'catatan'];
    protected $casts = [
        'tanggal' => 'date',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function blokKebun()
    {
        return $this->belongsTo(BlokKebun::class, 'blok', 'nama_blok');
    }
}
