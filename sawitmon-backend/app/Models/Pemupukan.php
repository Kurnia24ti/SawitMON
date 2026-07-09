<?php

namespace App\Models;

use App\Models\BlokKebun;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;

class Pemupukan extends Model
{
    protected $table = 'pemupukan';
    protected $fillable = ['user_id', 'jenis', 'jumlah', 'blok', 'tanggal', 'catatan'];
    protected $casts = [
        'tanggal' => 'date',
        'jumlah' => 'integer',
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
