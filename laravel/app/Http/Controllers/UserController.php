<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    /**
     * Store the Firebase Cloud Messaging (FCM) token for the authenticated user.
     *
     * This method handles the storage of the FCM token for push notifications. It assumes
     * the user is authenticated via Sanctum. The method logs various stages of execution 
     * for debugging and monitoring purposes.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\JsonResponse
     *
     * @throws \Illuminate\Validation\ValidationException If the request validation fails.
     **/
    public function storeFcmToken(Request $request)
    {
        Log::info('storeFcmToken method called.');

        // Validate the request
        Log::info('Validating request data.');
        $request->validate([
            'fcm_token' => 'required|string',
        ]);

        // Assuming the user is authenticated
        Log::info('Attempting to retrieve authenticated user.');
        $user = Auth::user(); 

        if ($user) {
            Log::info('User authenticated successfully.', ['user_id' => $user->id]);

            $fcmToken = $request->input('fcm_token');
            Log::info('FCM token retrieved from request.', ['fcm_token' => $fcmToken]);

            $user->fcm_token = $fcmToken;
            $user->save();

            Log::info('FCM token saved successfully for user.', ['user_id' => $user->id]);

            return response()->json(['message' => 'FCM token stored successfully.']);
        }

        Log::warning('User not authenticated.');

        return response()->json(['message' => 'User not authenticated.'], 401);
    }

    /**
     * Change the password for the authenticated user.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function changePassword(Request $request)
    {
        $user = $request->user();

        $validatedData = $request->validate([
            'current_password' => 'required|string',
            'new_password' => 'required|string|min:8|confirmed',
        ]);

        // Verify current password
        if (!Hash::check($validatedData['current_password'], $user->password)) {
            throw ValidationException::withMessages([
                'current_password' => ['The provided password does not match our records.'],
            ]);
        }

        // Update password
        $user->password = Hash::make($validatedData['new_password']);
        $user->save();

        return response()->json(['message' => 'Password changed successfully']);
    }

    /**
     * Update the profile information for the authenticated user.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function updateProfile(Request $request)
    {
        $user = $request->user();

        $validatedData = $request->validate([
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|max:255|unique:users,email,' . $user->id,
            'current_password' => 'required|string',
        ]);

        // Verify current password
        if (!Hash::check($validatedData['current_password'], $user->password)) {
            throw ValidationException::withMessages([
                'current_password' => ['The provided password does not match our records.'],
            ]);
        }

        // Update user profile
        if ($request->has('name')) {
            $user->name = $validatedData['name'];
        }

        if ($request->has('email')) {
            $user->email = $validatedData['email'];
        }

        $user->save();

        return response()->json(['message' => 'Profile updated successfully']);
    }

    /* @param  \Illuminate\Http\Request  $request
    * @return \Illuminate\Http\JsonResponse
    *
    * @throws \Exception If the user deletion fails
    */
    public function deleteAccount(Request $request)
    {
        $user = Auth::user();

        // Logout user from all sessions (optional)
        $user->tokens()->delete();

        // Delete the user account
        $user->delete();

        return response()->json(['message' => 'Account deleted successfully'], 200);
    }
}
