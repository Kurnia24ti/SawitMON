<?php

namespace App\Http\Controllers\Api;

use App\Models\User;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class GoogleAuthController extends Controller
{
    /**
     * Handle Google OAuth callback - receives the token from frontend
     */
    public function handleGoogleLogin(Request $request)
    {
        $request->validate([
            'credential' => 'required|string',
            'role' => 'required|in:pemilik,petani',
        ]);

        try {
            // Decode the JWT token from Google
            $parts = explode('.', $request->credential);
            if (count($parts) !== 3) {
                return response()->json(['message' => 'Token tidak valid'], 401);
            }

            // Decode the payload (add padding if needed)
            $payload = $parts[1];
            $padding = 4 - (strlen($payload) % 4);
            if ($padding !== 4) {
                $payload .= str_repeat('=', $padding);
            }

            $decoded = json_decode(base64_decode($payload), true);

            if (!$decoded || !isset($decoded['email']) || !isset($decoded['sub'])) {
                return response()->json(['message' => 'Token tidak valid'], 401);
            }

            $googleId = $decoded['sub'];
            $email = $decoded['email'];
            $name = $decoded['name'] ?? $decoded['email'];

            // Find or create user
            $user = User::firstOrCreate(
                ['email' => $email],
                [
                    'name' => $name,
                    'google_id' => $googleId,
                    'role' => $request->role,
                    'email_verified_at' => now(),
                    'password' => bcrypt('google-oauth-' . uniqid()),
                ]
            );

            // Update google_id if not set
            if (!$user->google_id) {
                $user->update(['google_id' => $googleId]);
            }

            // Create API token
            $token = $user->createToken('auth_token')->plainTextToken;

            return response()->json([
                'success' => true,
                'message' => 'Login dengan Google berhasil',
                'data' => [
                    'user' => [
                        'id' => $user->id,
                        'name' => $user->name,
                        'email' => $user->email,
                        'role' => $user->role,
                    ],
                    'token' => $token,
                ],
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal login dengan Google: ' . $e->getMessage(),
            ], 401);
        }
    }
}
