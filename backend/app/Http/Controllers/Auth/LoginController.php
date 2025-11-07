<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class LoginController extends Controller
{
    public function login(Request $request) {
        $auth = Auth::attempt($request->only('email', 'password'));

        if (!$auth) {
            return response()->json([
                'success' => false,
                'error' => 'Connexion échouée',
            ], 401); // <- Code d'erreur HTTP ici
        }

        $user = Auth::user();
        $userResource = new UserResource($user);

        $token = $user->createToken('App')->plainTextToken;

        return response()->json([
            'success' => false,
            'user' => $userResource,
            'token' => $token,
        ]);
    }
}

