<?php

namespace App\Models;

use App\Models\Panen;
use App\Models\Pemupukan;
use App\Models\Penyiraman;
use Illuminate\Database\Eloquent\Model;

class BlokKebun extends Model
{
    protected $table = 'blok_kebuns';
    protected $fillable = ['nama_blok', 'deskripsi'];

    public function pemupukan()
    {
        return $this->hasMany(Pemupukan::class, 'blok', 'nama_blok');
    }

    public function penyiraman()
    {
        return $this->hasMany(Penyiraman::class, 'blok', 'nama_blok');
    }

    public function panen()
    {
        return $this->hasMany(Panen::class, 'blok', 'nama_blok');
    }
}
