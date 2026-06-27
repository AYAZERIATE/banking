<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SettingController extends Controller
{
    public function index()
    {
        $setting = [
            [
                "firstName" => "Aya",
                "lastName"  => "Zeriate",
                "email"     => "aya@example.com",
                "phone"     => "0612345678",
                "role"      => "Customer",
                "dept"      => "Banking",
            ]
        ];

        return response()->json($setting);
    }
}