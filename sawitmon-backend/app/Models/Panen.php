<?php

namespace App\Models;

use App\Models\BlokKebun;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;

class Panen extends Model
{
    protected $table = 'panen';
    protected $fillable = ['user_id', 'blok', 'jumlah', 'tanggal', 'catatan'];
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
