<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class accountsmodel extends Model
{
    protected $fillable = [
     id,
    type,
    number,
    balance,
    color,
    ];
}
