<?php

namespace App\Http\Controllers;

use App\Http\Resources\UserResource;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class UserController extends Controller
{
    public function user() {
        $user = Auth::user();

        if (!$user) {
            return response()->json([
                'error' => 'Connécter vous',
            ]);
        }

        $userResource = new UserResource($user);
        $isAuthentificated = true;

        return response()->json([
            'user' => $userResource,
            'isAuthentificated' => $isAuthentificated,
        ]);
    }
}
