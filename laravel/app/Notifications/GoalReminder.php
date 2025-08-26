<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\BroadcastMessage;
use Kreait\Firebase\Factory;
use Kreait\Firebase\Messaging\CloudMessage;
use Illuminate\Support\Facades\Log;

class GoalReminder extends Notification implements ShouldQueue
{
    use Queueable;

    public function via($notifiable)
    {
        Log::info('GoalReminder: Determining channels for notification.');
        //$this->toCustomFirebase($notifiable); // Ensure toCustomFirebase is called
        return [];
    }

    /*public function toArray($notifiable)
    {
        Log::info('GoalReminder: Converting notification to array.');
        return [
            'message' => 'You have not set your goals for today. Please set them before the end of the day.'
        ];
    }*/

    public function toBroadcast($notifiable)
    {
        Log::info('GoalReminder: Creating broadcast message.');
        return new BroadcastMessage([
            'message' => 'You have not set your goals for today. Please set them before the end of the day.'
        ]);
    }

    public function toCustomFirebase($notifiable)
    {
        Log::info('GoalReminder: Creating FCM message.');
        $serviceAccountPath = config('firebase.projects.app.credentials.file');
        $factory = (new Factory)->withServiceAccount($serviceAccountPath);
        $messaging = $factory->createMessaging();

        $fcmToken = $notifiable->fcm_token;
        Log::info('GoalReminder: Using FCM token2', ['fcm_token' => $fcmToken]);

        if (!$fcmToken) {
            Log::warning('GoalReminder: FCM token is null or empty2', ['user_id' => $notifiable->id]);
            //return;
        }

        $message = CloudMessage::withTarget('token', $fcmToken)
            ->withNotification([
                'title' => 'Goal Reminder',
                'body' => 'You have not set your goals for today. Please set your goals before 12 p.m.'
            ]);

        Log::info('GoalReminder: Sending FCM message.');
        try {
            $messaging->send($message);
            Log::info('GoalReminder: FCM message sent successfully.');
        } catch (\Exception $e) {
            Log::error('GoalReminder: Error sending FCM message.', ['error' => $e->getMessage()]);
        }
    }
}
