<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class AuthController extends Controller
{
    public function showLogin()
    {
        return view('auth.login-modern');
    }

    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        // Debug: Check if user exists
        $user = \App\Models\User::where('email', $credentials['email'])->first();
        if (!$user) {
            return back()->withErrors([
                'email' => 'User not found.',
            ])->onlyInput('email');
        }

        // Debug: Check password verification
        if (!\Illuminate\Support\Facades\Hash::check($credentials['password'], $user->password)) {
            return back()->withErrors([
                'email' => 'Password does not match.',
            ])->onlyInput('email');
        }

        if (Auth::attempt($credentials)) {
            $request->session()->regenerate();

            $user = Auth::user();

            if ($user->role === 'admin') {
                return redirect()->intended('/admin');
            } elseif ($user->role === 'manager') {
                return redirect()->intended('/manager');
            } else {
                // For customers and helpers, redirect to home page
                return redirect()->intended('/');
            }
        }

        return back()->withErrors([
            'email' => 'Authentication failed.',
        ])->onlyInput('email');
    }

    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }

    public function showRegister()
    {
        return view('auth.register-modern');
    }

    public function register(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8|confirmed',
            'role' => 'required|in:customer,helper',
            'phone' => 'required|string|max:20',
            'nid_number' => 'required|string|max:20',
            'country' => 'required|string|max:100',
            'division' => 'required|string|max:100'
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => $validated['role'],
            'phone' => $validated['phone'],
            'nid_number' => $validated['nid_number'],
            'country' => $validated['country'],
            'division' => $validated['division']
        ]);

        Auth::login($user);

        // Redirect based on role
        if ($user->role === 'admin') {
            return redirect()->intended('/admin');
        } elseif ($user->role === 'manager') {
            return redirect()->intended('/manager');
        } else {
            // For customers and helpers, redirect to home page
            return redirect()->intended('/');
        }
    }
}
