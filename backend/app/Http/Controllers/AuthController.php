<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{

    public function register(Request $request)
    {

        $data=$request->validate([

            'name'=>'required|string|max:255',
            'email'=>'required|email|unique:users',
            'password'=>'required|min:6'

        ]);

        $user=User::create([

            'name'=>$data['name'],
            'email'=>$data['email'],
            'password'=>Hash::make($data['password'])

        ]);

        $token=$user->createToken('bank')->plainTextToken;

        return response()->json([

            'user'=>$user,
            'token'=>$token

        ]);

    }

    public function login(Request $request)
    {

        $credentials=$request->validate([

            'email'=>'required|email',
            'password'=>'required'

        ]);

        if(!Auth::attempt($credentials)){

            return response()->json([
                'message'=>'Invalid credentials'
            ],401);

        }

        $user=Auth::user();

        $token=$user->createToken('bank')->plainTextToken;

        return response()->json([

            'user'=>$user,
            'token'=>$token

        ]);

    }

    public function user(Request $request)
    {
        return $request->user();
    }

    public function logout(Request $request)
    {

        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message'=>'Logged out'
        ]);

    }

}