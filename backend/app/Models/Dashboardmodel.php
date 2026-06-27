<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DashboardModel extends Model
{   protected $table = 'dashboard';
    protected $fillable =[
        'month',
        'balance',
    ];
}

